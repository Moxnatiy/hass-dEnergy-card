// The energy flow, as on DeyeCloud: solar and the grid above, the battery,
// the home and the consumers fed from the grid below, the inverter in the
// middle, joined by dashed S-shaped lines along which dots run the way the
// power flows.
//
// Each tile shows its power; solar its strings' voltage and current, the grid
// its phases' power, the battery its voltage (and current) above it. Those
// details appear only for entities that exist.
//
// The home, under the inverter, is what the inverter's Load output supplies.
// The consumers fed from the grid, bottom right, hang on the grid's line;
// their power is a sensor of their own, or the whole consumption less the
// home; without either there is no tile.

import { t } from "../i18n.js";
import { esc, stateNumber, power, toNumber } from "../format.js";
import { ICON_PV, ICON_GRID, ICON_INVERTER, ICON_HOME_LOAD, ICON_GRID_LOAD } from "../icons.js";

/** The stage's own size; it is scaled to the panel's width. */
const W = 420;
const H = 256;

/**
 * Lines from each tile to the inverter (188…232 × 74…118). The consumers fed
 * from the grid hang on the grid's line, as they do in the house: a branch
 * from it down to their tile, left of the grid's readings.
 */
const PATHS = {
  pv: "M 46,16 L 134,16 Q 150,16 150,32 L 150,70 Q 150,86 166,86 L 188,86",
  grid: "M 374,16 L 286,16 Q 270,16 270,32 L 270,70 Q 270,86 254,86 L 232,86",
  battery: "M 46,216 L 134,216 Q 150,216 150,200 L 150,122 Q 150,106 166,106 L 188,106",
  home: "M 210,118 L 210,198",
  gridLoad: "M 295,16 L 295,200 Q 295,216 311,216 L 374,216",
};

/** Where the consumers' branch leaves the grid's line, and where the grid's state sits. */
const BRANCH = [295, 16];
const GRID_MARK = [270, 46];

/**
 * The arrowhead at the receiving end, short of the tile so it is never under
 * the icon: [x, y, turn]; the caret points down unturned and is 4.4 long.
 */
const ARROWS = {
  pv: [182, 86, -90],
  gridIn: [238, 86, 90],
  gridOut: [368, 16, -90],
  batteryOut: [182, 106, -90],
  batteryIn: [52, 216, 90],
  home: [210, 192, 0],
  gridLoad: [368, 216, -90],
};

/** A small thermometer before a temperature. */
const THERMOMETER =
  '<svg viewBox="0 0 24 24" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0m-3-9a1 1 0 0 1 1 1v3h-2V5a1 1 0 0 1 1-1Z"/></svg>';

/** Whether an entity is set and Home Assistant has it. */
const present = (hass, id) => Boolean(id && hass && hass.states[id]);

export function flowMarkup(card) {
  const lines = Object.entries(PATHS)
    .map(([k, d]) => `<path class="dsc-line" data-line="${k}" id="dsf-${k}-${card.uid}" d="${d}"/>`)
    .join("");
  const tile = (icon, title = "") =>
    `<div class="dsc-tile" style="width:31px;height:31px"${title ? ` title="${esc(title)}"` : ""}><span style="width:29px;height:29px">${icon}</span></div>`;
  const value = (k) => `<div class="dsc-val" data-k="${k}Val"><span data-k="${k}">--</span><i data-k="${k}Unit">W</i></div>`;
  // The power with its readings beside it, smaller: before it on the right-hand side.
  const row = (k, end = false) => {
    const aside = `<div class="dsc-aside" data-k="${k}Aside"></div>`;
    return `<div class="dsc-valrow">${end ? aside + value(k) : value(k) + aside}</div>`;
  };
  const node = (k, place, inner, cls = "") => `<div class="dsc-node${cls}" data-node="${k}" style="${place}">${inner}</div>`;
  const inverterLink = card.config.settings_path ? " link" : "";
  return `<div class="dsc-pt">${t("flow.title")}</div>
  <div class="dsc-flow" data-k="flowWrap"><div class="dsc-stage" style="width:${W}px;height:${H}px">
    <svg class="dsc-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${lines}<g data-k="dots"></g></svg>
    ${node("pv", "left:13px;top:0", tile(ICON_PV) + row("pv"), " start")}
    ${node("grid", "right:12px;top:0", tile(ICON_GRID) + row("grid", true) + `<div class="dsc-sub" data-k="gridSub">—</div><div class="dsc-details" data-k="gridDetails"></div>`, " end")}
    ${node("inverter", "left:188px;top:74px;width:44px", `<div class="dsc-tile" style="width:44px;height:44px;background:transparent">${ICON_INVERTER}</div>`, inverterLink)}
    <div class="dsc-temp" data-k="inverterTemp" style="left:238px;top:94px" title="${esc(t("flow.inverter_temperature"))}"></div>
    <div class="dsc-temp" data-k="batteryTemp" style="left:13px;top:185px" title="${esc(t("flow.battery_temperature"))}"></div>
    ${node("battery", "left:13px;top:200px", `<div class="dsc-tile dsc-battery" data-k="batteryIcon"></div>${row("battery")}`, " start")}
    ${node("home", "left:194px;top:200px;width:32px", tile(ICON_HOME_LOAD, t("flow.home")) + `<div class="dsc-valrow centered"><span></span>${value("home")}<div class="dsc-aside" data-k="homeAside"></div></div>`)}
    ${node("gridLoad", "right:12px;top:200px", tile(ICON_GRID_LOAD, t("flow.grid_load")) + value("gridLoad"), " end")}
  </div></div>`;
}

/** The flow's numbers: watts, signed as Solarman reports them. */
export function flowValues(hass, e) {
  const pv = stateNumber(hass, e.pv) ?? 0;
  const grid = stateNumber(hass, e.grid) ?? 0; // + buying from the grid
  const battery = stateNumber(hass, e.battery) ?? 0; // + discharging, − charging
  const load = present(hass, e.load) ? stateNumber(hass, e.load) : null;
  const ownHome = present(hass, e.home);
  // The home: the inverter's Load output, or the whole consumption without one.
  const home = (ownHome ? stateNumber(hass, e.home) : load) ?? 0;
  // The consumers fed from the grid: their own sensor, or the whole
  // consumption less the home when both are known.
  let gridLoad = null;
  if (present(hass, e.grid_load)) gridLoad = stateNumber(hass, e.grid_load) ?? 0;
  else if (ownHome && load !== null && e.load !== e.home) gridLoad = Math.max(0, load - home);
  const soc = stateNumber(hass, e.battery_soc);
  const gridState = e.grid_connected ? hass.states[e.grid_connected]?.state : undefined;
  return { pv, grid, battery, home, gridLoad: gridLoad ?? 0, hasGridLoad: gridLoad !== null, soc, gridOn: gridState === undefined ? null : gridState === "on" };
}

/** A reading with its unit: "351 V", "8.2 A", "1.25 kW"; null when there is none. */
function reading(hass, id, fallbackUnit) {
  if (!present(hass, id)) return null;
  const s = hass.states[id];
  const v = toNumber(s.state);
  if (v === null) return "--";
  const unit = s.attributes.unit_of_measurement || fallbackUnit;
  if (unit === "W") {
    const p = power(v);
    return `${p.text} ${p.unit}`;
  }
  const digits = unit === "V" ? (Math.abs(v) >= 100 ? 0 : 1) : 1;
  return `${v.toFixed(digits)} ${unit}`;
}

/**
 * The readings of each tile: beside its power (solar's strings, the grid's
 * and the battery's voltage and current), and the grid's phases under it.
 */
export function flowDetails(hass, e) {
  const joined = (...parts) => parts.filter(Boolean).join(" · ");
  const strings = [1, 2]
    .map((n) => ({ n, text: joined(reading(hass, e[`pv${n}_voltage`], "V"), reading(hass, e[`pv${n}_current`], "A")) }))
    .filter((s) => s.text);
  const pv = strings.map((s) => (strings.length > 1 ? `PV${s.n} ` : "") + s.text);
  const phases = [1, 2, 3]
    .map((n) => [n, joined(reading(hass, e[`grid_l${n}`], "W"), reading(hass, e[`grid_l${n}_voltage`], "V"))])
    .filter(([, text]) => text)
    .map(([n, text]) => `L${n}  ${text}`);
  // The grid's own voltage only where the phases do not show theirs: one
  // more voltage beside them would leave unclear which it is.
  const phaseVoltages = [1, 2, 3].some((n) => present(hass, e[`grid_l${n}_voltage`]));
  const gridAside = phaseVoltages ? "" : joined(reading(hass, e.grid_voltage, "V"));
  const battery = joined(reading(hass, e.battery_voltage, "V"), reading(hass, e.battery_current, "A"));
  const home = joined(reading(hass, e.home_voltage, "V"), reading(hass, e.home_current, "A"));
  return {
    pv,
    grid: gridAside ? [gridAside] : [],
    phases,
    battery: battery ? [battery] : [],
    home: home ? [home] : [],
    inverterTemp: temperature(hass, e.inverter_temperature, 5, 60),
    batteryTemp: temperature(hass, e.battery_temperature, 5, 45),
  };
}

/**
 * A temperature to show, and whether it is outside the comfortable range:
 * "hot" above `high`, "cold" below `low` (a battery charges badly in the cold
 * and ages in the heat). Null without a sensor.
 */
export function temperature(hass, id, low, high) {
  if (!present(hass, id)) return null;
  const s = hass.states[id];
  const v = toNumber(s.state);
  if (v === null) return { text: "--", level: "" };
  const unit = s.attributes.unit_of_measurement || "°C";
  const celsius = unit === "°F" ? ((v - 32) * 5) / 9 : v;
  const level = celsius >= high ? "hot" : celsius < low ? "cold" : "";
  return { text: `${Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1)} ${unit}`, level };
}

export function updateFlow(card) {
  const { hass, config } = card;
  const v = flowValues(hass, config.entities);
  const show = (k, watts) => {
    const p = power(watts);
    card.set(k, p.text);
    card.set(`${k}Unit`, p.unit);
    card.$(`${k}Val`)?.classList.toggle("idle", Math.abs(watts) < 1);
  };
  show("pv", v.pv);
  show("grid", Math.abs(v.grid));
  show("battery", v.battery);
  show("home", v.home);
  show("gridLoad", v.gridLoad);
  // No consumers fed from the grid: no tile and no line to it.
  const gridLoadNode = card.root.querySelector('[data-node="gridLoad"]');
  if (gridLoadNode) gridLoadNode.hidden = !v.hasGridLoad;
  const gridLoadLine = card.root.querySelector('[data-line="gridLoad"]');
  if (gridLoadLine) gridLoadLine.style.display = v.hasGridLoad ? "" : "none";
  const details = flowDetails(hass, config.entities);
  const fill = (key, lines) => {
    const box = card.$(key);
    if (!box) return;
    const html = lines.map((line) => `<div>${esc(line)}</div>`).join("");
    if (box.innerHTML !== html) box.innerHTML = html;
  };
  fill("pvAside", details.pv);
  fill("gridAside", details.grid);
  fill("batteryAside", details.battery);
  fill("homeAside", details.home);
  for (const [key, temp] of [["inverterTemp", details.inverterTemp], ["batteryTemp", details.batteryTemp]]) {
    const el = card.$(key);
    if (!el) continue;
    const html = temp ? `${THERMOMETER}<span>${esc(temp.text)}</span>` : "";
    if (el.innerHTML !== html) el.innerHTML = html;
    el.classList.toggle("hot", Boolean(temp && temp.level === "hot"));
    el.classList.toggle("cold", Boolean(temp && temp.level === "cold"));
  }
  fill("gridDetails", details.phases);
  const sub = card.$("gridSub");
  if (sub) {
    sub.hidden = v.gridOn === null;
    sub.textContent = t(v.gridOn ? "flow.on_grid" : "flow.off_grid");
    sub.classList.toggle("off", !v.gridOn);
  }
  const icon = card.$("batteryIcon");
  if (icon) {
    const level = v.soc === null ? null : Math.max(0, Math.min(100, v.soc));
    const key = level === null ? "none" : String(Math.round(level));
    if (icon.dataset.level !== key) {
      icon.dataset.level = key;
      icon.innerHTML = batteryIcon(level);
      icon.title = level === null ? "" : `${Math.round(level)}%`;
    }
  }
  const dots = card.$("dots");
  if (dots) {
    const signature = JSON.stringify([v.pv > 1, Math.sign(Math.round(v.grid)), Math.sign(Math.round(v.battery)), v.home > 1, v.hasGridLoad && v.gridLoad > 1, v.gridOn, speedBand(v)]);
    // Redrawn only when a direction or a speed band changes, so the dots do
    // not jump back to the start of their run on every update.
    if (dots.dataset.sig !== signature) {
      dots.dataset.sig = signature;
      dots.innerHTML = flowDots(card.uid, v);
    }
  }
}

const speedBand = (v) => [v.pv, v.grid, v.battery, v.home, v.gridLoad].map((p) => Math.min(3, Math.floor(Math.abs(p) / 900)));

function flowDots(uid, v) {
  // [line, watts, dots run backwards (towards the tile), arrow]
  const flows = [];
  if (v.pv > 1) flows.push(["pv", v.pv, false, ARROWS.pv]);
  if (v.grid > 1) flows.push(["grid", v.grid, false, ARROWS.gridIn]);
  else if (v.grid < -1) flows.push(["grid", -v.grid, true, ARROWS.gridOut]);
  if (v.battery > 1) flows.push(["battery", v.battery, false, ARROWS.batteryOut]);
  else if (v.battery < -1) flows.push(["battery", -v.battery, true, ARROWS.batteryIn]);
  if (v.home > 1) flows.push(["home", v.home, false, ARROWS.home]);
  // From the grid's line down to the consumers.
  if (v.hasGridLoad && v.gridLoad > 1) flows.push(["gridLoad", v.gridLoad, false, ARROWS.gridLoad]);
  let out = flows.map(([k, p, reverse]) => dot(`dsf-${k}-${uid}`, Math.max(1.4, 4 - Math.min(3, p / 900)), reverse)).join("");
  // Where the consumers' branch leaves the grid's line.
  if (v.hasGridLoad) out += `<circle cx="${BRANCH[0]}" cy="${BRANCH[1]}" r="2.6" fill="var(--line)"/>`;
  // The grid's state on its line.
  if (v.gridOn !== null) {
    out += v.gridOn
      ? `<g transform="translate(${GRID_MARK.join(",")})"><circle r="7" fill="var(--green)"/><path d="M -3,0 L -1,2.4 L 3.2,-2.4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : `<g transform="translate(${GRID_MARK.join(",")})"><circle r="7" fill="var(--red)"/><path d="M -2.6,-2.6 L 2.6,2.6 M 2.6,-2.6 L -2.6,2.6" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>`;
  }
  out += flows.map(([, , , [x, y, turn]]) => caret(x, y, turn)).join("");
  return out;
}

/** A dot running along a path (SMIL works everywhere, unlike offset-path). */
function dot(pathId, seconds, reverse) {
  const back = reverse ? ' keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : "";
  return `<circle r="2" fill="#1877F2" stroke="#fff" stroke-width="0.7" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.88;1" dur="${seconds}s" repeatCount="indefinite"/><animateMotion dur="${seconds}s" repeatCount="indefinite"${back}><mpath href="#${esc(pathId)}"/></animateMotion></circle>`;
}

const caret = (x, y, turn) =>
  `<path d="M -4.8,-3.1 L 4.8,-3.1 L 0,4.4 Z" transform="translate(${x} ${y}) rotate(${turn})" fill="var(--tx)" stroke="rgba(6,32,42,.6)" stroke-width="0.8"/>`;

/** The battery's colour by its charge: green, amber when low, red when nearly empty. */
const levelColor = (level) => (level >= 50 ? "var(--green)" : level >= 20 ? "#F2B518" : "var(--red)");

/** A battery filled to its charge, with the percentage large and outlined so it reads on any fill. */
function batteryIcon(level) {
  const fill = level === null ? 0 : level;
  const w = 20 * (fill / 100);
  // The number with a smaller "%", so even 100% fits inside.
  const text = level === null ? "--" : `${Math.round(level)}<tspan font-size="6.5" dx="0.4">%</tspan>`;
  return `<svg width="29" height="29" viewBox="0 0 29 29" fill="none" aria-hidden="true">
    <rect x="1" y="6.5" width="24" height="16" rx="2.5" stroke="var(--icon)" stroke-width="1.6"/>
    <rect x="25.6" y="11.5" width="2.4" height="6" rx="1" fill="var(--icon)"/>
    <rect x="3" y="8.5" width="${w.toFixed(1)}" height="12" rx="1.2" fill="${level === null ? "none" : levelColor(fill)}"/>
    <text x="13" y="17.7" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" stroke="rgba(4,22,30,.85)" stroke-width="2.4" paint-order="stroke">${text}</text>
  </svg>`;
}

/** Scale the stage to the panel's width, keeping its proportions. */
export function fitFlow(card) {
  const wrap = card.$("flowWrap");
  const stage = wrap && wrap.querySelector(".dsc-stage");
  if (!stage || !wrap.clientWidth) return;
  const s = Math.max(0.5, Math.min(1.4, wrap.clientWidth / (W + 4)));
  stage.style.transform = `scale(${s.toFixed(3)})`;
  wrap.style.height = `${Math.round(H * s + 4)}px`;
}

export function bindFlow(card) {
  const inverter = card.root.querySelector('[data-node="inverter"]');
  if (!inverter || !card.config.settings_path) return;
  inverter.title = t("flow.settings");
  inverter.addEventListener("click", () => card.navigate(card.config.settings_path));
}
