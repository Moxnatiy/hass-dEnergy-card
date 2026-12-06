// The card's configuration: defaults, and the older format still accepted.
//
// The defaults are the entity ids of the Solarman integration for a Deye
// inverter (sensor.inverter_*), so `type: custom:deye-station-card` alone
// works there. The power profile and the history chart follow the entities
// unless they are listed explicitly.
//
// The older single-file card was configured with `e:` (short keys such as
// gridOn, totGen) and with series as arrays ([name, entity, colour, unit or
// sign]); such a configuration is converted on load, so dashboards keep
// working, and the editor saves it in the current format.

/** Live values: the energy flow, the status line and the summary tiles. */
export const ENTITY_KEYS = [
  "pv",
  "pv1_voltage",
  "pv1_current",
  "pv2_voltage",
  "pv2_current",
  "grid",
  "grid_voltage",
  "grid_l1",
  "grid_l1_voltage",
  "grid_l2",
  "grid_l2_voltage",
  "grid_l3",
  "grid_l3_voltage",
  "grid_connected",
  "battery",
  "battery_soc",
  "battery_voltage",
  "battery_current",
  "battery_temperature",
  "inverter_temperature",
  "inverter_temperature_2",
  "home",
  "home_voltage",
  "home_current",
  "load",
  "grid_load",
  "today_production",
  "production_forecast",
  "connection",
  "fault",
  "alarm",
  "weather",
];

/** The live values in the editor, in groups: [group, icon, keys]. Every key is in one. */
export const ENTITY_GROUPS = [
  ["solar", "mdi:solar-power", ["pv", "pv1_voltage", "pv1_current", "pv2_voltage", "pv2_current"]],
  [
    "grid",
    "mdi:transmission-tower",
    ["grid", "grid_connected", "grid_voltage", "grid_l1", "grid_l1_voltage", "grid_l2", "grid_l2_voltage", "grid_l3", "grid_l3_voltage"],
  ],
  ["battery", "mdi:battery-high", ["battery", "battery_soc", "battery_voltage", "battery_current", "battery_temperature"]],
  ["home", "mdi:home-lightning-bolt-outline", ["home", "home_voltage", "home_current", "load", "grid_load"]],
  ["inverter", "mdi:flash-triangle-outline", ["inverter_temperature", "inverter_temperature_2", "connection", "fault", "alarm"]],
  ["other", "mdi:weather-partly-cloudy", ["today_production", "production_forecast", "weather"]],
];

/** Energy counters (kWh, ever growing) of the history chart, the rings and the totals. */
export const ENERGY_KEYS = ["production", "battery_discharge", "grid_import", "consumption", "battery_charge", "grid_export"];

// The strings', phases' and battery's details are shown only when their
// entities exist, so a single-phase inverter or one string shows no gaps.
export const DEFAULT_ENTITIES = {
  pv: "sensor.inverter_pv_power",
  pv1_voltage: "sensor.inverter_pv1_voltage",
  pv1_current: "sensor.inverter_pv1_current",
  pv2_voltage: "sensor.inverter_pv2_voltage",
  pv2_current: "sensor.inverter_pv2_current",
  grid: "sensor.inverter_grid_power",
  grid_voltage: "sensor.inverter_grid_voltage",
  grid_l1: "sensor.inverter_grid_l1_power",
  grid_l1_voltage: "sensor.inverter_grid_l1_voltage",
  grid_l2: "sensor.inverter_grid_l2_power",
  grid_l2_voltage: "sensor.inverter_grid_l2_voltage",
  grid_l3: "sensor.inverter_grid_l3_power",
  grid_l3_voltage: "sensor.inverter_grid_l3_voltage",
  grid_connected: "binary_sensor.inverter_grid",
  battery: "sensor.inverter_battery_power",
  battery_soc: "sensor.inverter_battery",
  battery_voltage: "sensor.inverter_battery_voltage",
  battery_current: "sensor.inverter_battery_current",
  battery_temperature: "sensor.inverter_battery_temperature",
  inverter_temperature: "sensor.inverter_temperature",
  // A second one (DC and AC side, say), shown above the inverter.
  inverter_temperature_2: "",
  // The home under the inverter: what the inverter's Load output supplies.
  // Empty or missing: the home shows the whole consumption.
  home: "sensor.inverter_load_ups_power",
  home_voltage: "sensor.inverter_load_voltage",
  home_current: "sensor.inverter_load_current",
  // The whole consumption: the home and the consumers fed from the grid.
  load: "sensor.inverter_load_power",
  // The consumers fed straight from the grid: one sensor or several, added
  // up. Empty: the whole consumption less the home, when both are known;
  // otherwise no tile.
  grid_load: [],
  today_production: "sensor.inverter_today_production",
  // Today's expected production. Empty: Forecast.Solar's or Solcast's, if there is one.
  production_forecast: "",
  connection: "binary_sensor.inverter_connection",
  fault: "sensor.inverter_device_fault",
  alarm: "sensor.inverter_device_alarm",
  // Empty: the first weather entity there is.
  weather: "",
};

export const DEFAULT_ENERGY = {
  production: "sensor.inverter_total_production",
  battery_discharge: "sensor.inverter_total_battery_discharge",
  grid_import: "sensor.inverter_total_energy_import",
  consumption: "sensor.inverter_total_load_consumption",
  battery_charge: "sensor.inverter_total_battery_charge",
  grid_export: "sensor.inverter_total_energy_export",
};

/** The power profile's lines by default: [entity key, colour, unit]. */
const PROFILE = [
  ["pv", "#FFC225", "kW"],
  ["grid", "#EB85FF", "kW"],
  ["battery", "#038FFF", "kW"],
  ["load", "#8874FF", "kW"],
  ["battery_soc", "#2F6CE0", "%"],
];

/** The history chart's bars by default: [energy key, colour, direction]. */
const HISTORY = [
  ["production", "#3BCE76", "up"],
  ["battery_discharge", "#67C2FE", "up"],
  ["grid_import", "#8874FF", "up"],
  ["consumption", "#FFC225", "down"],
  ["battery_charge", "#2F6CE0", "down"],
  ["grid_export", "#FD9588", "down"],
];

export const DEFAULTS = {
  title: "",
  capacity: "",
  // Where a click on the inverter leads, e.g. /energy or a dashboard view.
  settings_path: "",
  outage: { entity: "", min_minutes: 2, button_text: "" },
  // The BMS's cells for the battery block of the summary. Empty: found by
  // their names (…cell_voltage_1 and so on), with the delta and cycles nearby.
  battery_cells: { cells: [], delta: "", cycles: "" },
};

/** The older card's `e:` keys. Its pv1, pv2, gen and inv were never shown. */
const LEGACY_ENTITIES = {
  pv: "pv",
  grid: "grid",
  gridOn: "grid_connected",
  bat: "battery",
  soc: "battery_soc",
  use: "load",
  ups: "home",
  dayGen: "today_production",
  conn: "connection",
  fault: "fault",
  alarm: "alarm",
  weather: "weather",
};
const LEGACY_ENERGY = { totGen: "production", totLoad: "consumption" };

const plain = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const str = (value) => (typeof value === "string" ? value.trim() : "");

/**
 * The configuration in the current format, without defaults filled in: what
 * the editor works on and saves. Unknown keys are kept.
 */
export function migrate(raw) {
  const cfg = plain(raw) ? { ...raw } : {};
  if (plain(cfg.e)) {
    const entities = { ...(plain(cfg.entities) ? cfg.entities : {}) };
    const energy = { ...(plain(cfg.energy) ? cfg.energy : {}) };
    for (const [old, key] of Object.entries(LEGACY_ENTITIES)) if (cfg.e[old] && !entities[key]) entities[key] = cfg.e[old];
    for (const [old, key] of Object.entries(LEGACY_ENERGY)) if (cfg.e[old] && !energy[key]) energy[key] = cfg.e[old];
    cfg.entities = entities;
    if (Object.keys(energy).length) cfg.energy = energy;
    delete cfg.e;
  }
  // `ups` was the Load output's tile under the inverter; it is the home now.
  if (plain(cfg.entities) && "ups" in cfg.entities) {
    const entities = { ...cfg.entities };
    if (!("home" in entities)) entities.home = entities.ups;
    delete entities.ups;
    cfg.entities = entities;
  }
  if (Array.isArray(cfg.profile)) cfg.profile = cfg.profile.map(profileItem).filter(Boolean);
  if (Array.isArray(cfg.history)) {
    const legacy = cfg.history.some(Array.isArray);
    cfg.history = cfg.history.map(historyItem).filter(Boolean);
    // The older card took the rings' counters from the history list by
    // position: production, discharge, import, consumption, charge, export.
    if (legacy && cfg.history.length >= ENERGY_KEYS.length) {
      const energy = { ...(plain(cfg.energy) ? cfg.energy : {}) };
      ENERGY_KEYS.forEach((key, i) => {
        if (!energy[key]) energy[key] = cfg.history[i].entity;
      });
      cfg.energy = energy;
    }
  }
  if (plain(cfg.outage)) {
    const outage = { ...cfg.outage };
    if (outage.minMinutes !== undefined && outage.min_minutes === undefined) outage.min_minutes = outage.minMinutes;
    delete outage.minMinutes;
    delete outage.days;
    cfg.outage = outage;
  }
  delete cfg.tabs;
  // The card uses Home Assistant's fonts; its own figures font is gone.
  delete cfg.font_url;
  return cfg;
}

function profileItem(item) {
  if (Array.isArray(item)) {
    const [name, entity, color, unit] = item;
    return str(entity) ? clean({ name: str(name), entity: str(entity), color: str(color), unit: unit === "%" ? "%" : "kW" }) : null;
  }
  if (!plain(item)) return null;
  return { ...clean({ ...item, unit: item.unit === "%" ? "%" : "kW" }), entity: str(item.entity) };
}

function historyItem(item) {
  if (Array.isArray(item)) {
    const [name, entity, color, sign] = item;
    return str(entity) ? clean({ name: str(name), entity: str(entity), color: str(color), direction: Number(sign) < 0 ? "down" : "up" }) : null;
  }
  // A row still without an entity is kept for the editor; the card skips it.
  if (!plain(item)) return null;
  return { ...clean({ ...item, direction: item.direction === "down" ? "down" : "up" }), entity: str(item.entity) };
}

/** Drop empty strings, so a missing name or colour falls back to the default. */
function clean(item) {
  const out = {};
  for (const [key, value] of Object.entries(item)) if (value !== "" && value !== undefined) out[key] = value;
  return out;
}

/**
 * Everything the card needs, defaults filled in. Series carry `key` when they
 * come from the defaults, so their names can follow the language.
 */
export function resolveConfig(raw) {
  const cfg = migrate(raw);
  const entities = { ...DEFAULT_ENTITIES, ...pick(cfg.entities, ENTITY_KEYS) };
  const energy = { ...DEFAULT_ENERGY, ...pick(cfg.energy, ENERGY_KEYS) };
  const outage = { ...DEFAULTS.outage, ...(plain(cfg.outage) ? cfg.outage : {}) };
  // Empty: the "grid present" sensor, or else the phases' voltage (data/grid.js).
  outage.entity = str(outage.entity);
  outage.min_minutes = Math.max(0, Number(outage.min_minutes) || 0);
  const own = (list) => (Array.isArray(list) ? list.map((s, i) => ({ color: PALETTE[i % PALETTE.length], ...s })).filter((s) => s.entity) : []);
  const profile = own(cfg.profile).length ? own(cfg.profile) : defaultProfile(entities);
  const history = own(cfg.history).length ? own(cfg.history) : defaultHistory(energy);
  return {
    title: str(cfg.title),
    capacity: str(cfg.capacity),
    settings_path: str(cfg.settings_path),
    // Sensors whose sign is the other way round: a battery reporting charging
    // as +, a grid reporting selling as +.
    invert_battery: cfg.invert_battery === true,
    invert_grid: cfg.invert_grid === true,
    entities,
    energy,
    outage,
    battery_cells: batteryCells(cfg.battery_cells),
    profile,
    history,
  };
}

/** The cells' sensors: a list of entities, or one entity id, and the delta and cycles. */
function batteryCells(raw) {
  const own = plain(raw) ? raw : {};
  const cells = Array.isArray(own.cells) ? own.cells.map(str).filter(Boolean) : str(own.cells) ? [str(own.cells)] : [];
  return { cells, delta: str(own.delta), cycles: str(own.cycles) };
}

/** Defaults for the editor's lists, when the configuration has none. */
export function defaultProfile(entities = DEFAULT_ENTITIES) {
  return PROFILE.filter(([key]) => entities[key]).map(([key, color, unit]) => ({ entity: entities[key], color, unit, key }));
}

export function defaultHistory(energy = DEFAULT_ENERGY) {
  return HISTORY.filter(([key]) => energy[key]).map(([key, color, direction]) => ({ entity: energy[key], color, direction, key }));
}

/** Colours for series without one. */
export const PALETTE = ["#FFC225", "#EB85FF", "#038FFF", "#8874FF", "#2F6CE0", "#3BCE76", "#67C2FE", "#FD9588"];

/** Entities that may be several, added up: a list, or one id. */
const MULTIPLE = new Set(["grid_load"]);

/** An entity list from a list or a single id. */
export const entityList = (value) => (Array.isArray(value) ? value.map(str).filter(Boolean) : str(value) ? [str(value)] : []);

function pick(source, keys) {
  const out = {};
  if (!plain(source)) return out;
  for (const key of keys) if (key in source) out[key] = MULTIPLE.has(key) ? entityList(source[key]) : str(source[key]);
  return out;
}
