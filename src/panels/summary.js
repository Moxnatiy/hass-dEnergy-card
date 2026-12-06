// The summary tiles: production today against its forecast, the battery's
// cells, and the weather.
//
// The forecast is a sensor of today's expected production: the one set in
// the configuration, or else Forecast.Solar's or Solcast's if Home Assistant
// has one. Without a forecast the tile shows production alone. The battery
// block shows when there are cell sensors (data/cells.js).

import { t } from "../i18n.js";
import { esc, stateNumber } from "../format.js";
import { ICON_PRODUCTION, ICON_WEATHER, ICON_BATTERY_TILE } from "../icons.js";
import { readCells, deltaLevel } from "../data/cells.js";

/** Forecast sensors of the common integrations, tried in turn. */
const FORECASTS = [
  "sensor.energy_production_today", // Forecast.Solar
  "sensor.solcast_pv_forecast_forecast_today", // Solcast
];

export function summaryMarkup() {
  return `<div class="dsc-pt">${t("summary.title")}</div><div class="dsc-sum">
    <div class="dsc-stile">${ICON_PRODUCTION}<div class="dsc-stx grow">
      <div class="dsc-stl">${t("summary.today_production")}</div>
      <div class="dsc-fc dsc-today">
        <b class="dsc-num dsc-today-v" data-k="today">--</b><small>kWh</small>
        <span class="dsc-fc-part" data-k="forecastRow" hidden><span class="dsc-fc-sep">/</span>${t("summary.forecast")}<b class="dsc-num" data-k="forecast">--</b><small>kWh</small></span>
        <span class="sp"></span><span data-k="forecastShare"></span>
      </div>
      <div class="dsc-fc-bar" data-k="forecastBarBox" hidden><i data-k="forecastBar"></i></div>
    </div></div>
    <div class="dsc-stile column" data-k="cellsTile" hidden>
      <div class="dsc-cells-head">${ICON_BATTERY_TILE}<div class="dsc-stx grow">
        <div class="dsc-stl">${t("summary.battery")} <b class="dsc-cells-count" data-k="cellsCount"></b></div>
        <div class="dsc-cstats">
          <span class="dsc-cstat" data-k="cellsDeltaBox"><small>Δ</small><b class="dsc-num" data-k="cellsDelta">--</b><small>mV</small></span>
          <span class="dsc-cstat" data-k="cellsCyclesBox"><small>${t("summary.cycles")}</small><b class="dsc-num" data-k="cellsCycles">--</b></span>
          <span class="dsc-cstat"><small>min</small><b class="dsc-num" data-k="cellsMin">--</b><small>max</small><b class="dsc-num" data-k="cellsMax">--</b><small>V</small></span>
        </div>
      </div></div>
      <div class="dsc-cells" data-k="cells"></div>
    </div>
    <div class="dsc-stile" data-k="weatherTile">${ICON_WEATHER}<div class="dsc-stx"><div class="dsc-stl">${t("summary.weather")}</div>
      <div class="dsc-stv dsc-num"><span data-k="temperature">--</span><small data-k="temperatureUnit">°C</small></div></div></div>
  </div>`;
}

/** The configured weather entity, or else the first one there is. */
export function weatherEntity(hass, configured) {
  if (configured) return configured;
  return Object.keys(hass.states).find((id) => id.startsWith("weather.")) || "";
}

/** The configured forecast sensor, or else a known one that Home Assistant has. */
export function forecastEntity(hass, configured) {
  if (configured) return configured;
  return FORECASTS.find((id) => hass.states[id]) || "";
}

/** An energy sensor in kWh, whatever unit it reports in. */
export function kilowattHours(hass, id) {
  const v = stateNumber(hass, id);
  if (v === null) return null;
  const unit = hass.states[id].attributes.unit_of_measurement;
  return unit === "Wh" ? v / 1000 : unit === "MWh" ? v * 1000 : v;
}

export function updateSummary(card) {
  const { hass, config } = card;
  const today = kilowattHours(hass, config.entities.today_production);
  card.set("today", today === null ? "--" : today.toFixed(1));
  const forecastId = forecastEntity(hass, config.entities.production_forecast);
  const forecast = forecastId ? kilowattHours(hass, forecastId) : null;
  const hasForecast = Boolean(forecastId && hass.states[forecastId]);
  for (const key of ["forecastRow", "forecastBarBox"]) {
    const el = card.$(key);
    if (el) el.hidden = !hasForecast;
  }
  card.set("forecast", forecast === null ? "--" : forecast.toFixed(1));
  const share = hasForecast && forecast && today !== null ? Math.round((today / forecast) * 100) : null;
  card.set("forecastShare", share === null ? "" : `${share}%`);
  const bar = card.$("forecastBar");
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, share ?? 0))}%`;
  updateCells(card);
  const weather = hass.states[weatherEntity(hass, config.entities.weather)];
  const temp = weather && Number(weather.attributes.temperature);
  card.set("temperature", Number.isFinite(temp) ? String(Math.round(temp)) : "--");
  card.set("temperatureUnit", (weather && weather.attributes.temperature_unit) || "°C");
  const tile = card.$("weatherTile");
  if (tile) tile.title = weather ? weather.attributes.friendly_name || weather.entity_id : "";
  // A click on a figure opens its entity.
  const entity = (key, id) => {
    const el = card.$(key);
    if (el && (el.dataset.entity || "") !== (id || "")) el.dataset.entity = id || "";
  };
  entity("today", hass.states[config.entities.today_production] ? config.entities.today_production : "");
  entity("forecast", hasForecast ? forecastId : "");
  entity("weatherTile", weather ? weather.entity_id : "");
}

/**
 * The cells' fill: LiFePO4 from 2.8 to 3.65 V; a pack whose cells go above
 * 3.75 V is lithium-ion, from 3.0 to 4.2 V.
 */
function cellRange(cells) {
  return cells.some((c) => c.v !== null && c.v > 3.75) ? [3.0, 4.2] : [2.8, 3.65];
}

/** The battery block: each cell's voltage, the highest and lowest marked, the delta and cycles. */
function updateCells(card) {
  const tile = card.$("cellsTile");
  if (!tile) return;
  const data = readCells(card.hass, card.config.battery_cells);
  tile.hidden = !data;
  if (!data) return;
  card.set("cellsCount", `${data.cells.length}S`);
  card.set("cellsDelta", data.delta === null ? "--" : data.delta.toFixed(0));
  const deltaBox = card.$("cellsDeltaBox");
  if (deltaBox) {
    deltaBox.dataset.level = deltaLevel(data.delta);
    deltaBox.dataset.entity = data.deltaId || "";
  }
  const cyclesBox = card.$("cellsCyclesBox");
  if (cyclesBox) {
    cyclesBox.hidden = data.cycles === null;
    cyclesBox.dataset.entity = data.cyclesId || "";
  }
  card.set("cellsCycles", data.cycles === null ? "--" : String(Math.round(data.cycles)));
  card.set("cellsMin", data.min === null ? "--" : data.min.toFixed(3));
  card.set("cellsMax", data.max === null ? "--" : data.max.toFixed(3));
  const [low, high] = cellRange(data.cells);
  const n = data.cells.length;
  // All cells in one row; a long pack's cells are too narrow for three decimals.
  const digits = n > 10 ? 2 : 3;
  const html = data.cells
    .map((c) => {
      const fill = c.v === null ? 0 : Math.max(4, Math.min(100, ((c.v - low) / (high - low)) * 100));
      const mark = c.n === data.maxN ? " max" : c.n === data.minN ? " min" : "";
      const name = t("summary.cell", { n: c.n });
      const title = c.v === null ? name : `${name}: ${c.v.toFixed(3)} V`;
      return `<div class="dsc-cell${mark}${c.v === null ? " none" : ""}" title="${esc(title)}" data-entity="${esc(c.id)}"><i style="height:${fill.toFixed(0)}%"></i><b class="dsc-num">${c.v === null ? "--" : c.v.toFixed(digits)}</b></div>`;
    })
    .join("");
  const box = card.$("cells");
  if (!box) return;
  box.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
  if (box.innerHTML !== html) box.innerHTML = html;
}
