/*! deye-station-card 1.0.0 | built from src/ by tools/build.mjs, do not edit */
(() => {
"use strict";
const __m = {};
// ---- src/translations/en.js
__m["src/translations/en.js"] = (() => {
// English texts, and the fallback for any missing one.

const EN = {
  unit: { hours: "{n} h", minutes: "{n} min" },
  header: {
    off_grid: "Off grid:",
    connected: "Connected",
    disconnected: "No connection",
    now: "now",
    outages: { one: "{n} outage", other: "{n} outages" },
    no_outages: "the grid stayed up",
    held_today: "the grid has held today",
    held_that_day: "the grid stayed up that day",
    outage_rule: "An outage is a break of {n} min or more; days start at midnight.",
  },
  flow: {
    title: "Energy flow",
    on_grid: "On grid",
    off_grid: "Off grid",
    settings: "Settings",
    home: "Home",
    grid_load: "Consumers fed from the grid",
    inverter_temperature: "Inverter temperature",
    battery_temperature: "Battery temperature",
  },
  summary: {
    title: "Summary",
    forecast: "Forecast",
    battery: "Battery",
    cycles: "Cycles",
    cell: "Cell {n}",
    today_production: "Production today",
    weather: "Weather",
  },
  rings: {
    title: "Self-consumption",
    hint: "Where the load's energy came from, and where the station's production went, in the chosen period",
    from_production: "From production",
    from_battery: "From the battery",
    from_grid: "Bought from the grid",
    consumed: "Consumed",
    to_battery: "Charged the battery",
    to_grid: "Sent to the grid",
    load: "Load",
    production: "Production",
  },
  period: {
    month: "M",
    year: "Y",
    lifetime: "Lifetime",
    previous: "Previous",
    next: "Next",
    pick_day: "Pick a day",
    until: "To {year}",
    pick_month: "Pick a month",
    pick_year: "Pick a year",
    pick_last_year: "Pick the last year",
  },
  profile: {
    title: "Power profile",
    series: {
      pv: "Solar power",
      grid: "Grid power",
      battery: "Battery power",
      load: "Load power",
      battery_soc: "Battery charge",
    },
  },
  history: {
    title: "Production and consumption history",
    series: {
      production: "Production",
      battery_discharge: "Battery discharge",
      grid_import: "Bought from the grid",
      consumption: "Consumption",
      battery_charge: "Battery charge",
      grid_export: "Sent to the grid",
    },
  },
  chart: {
    no_data: "No data",
  },
  warnings: {
    title: "Inverter warnings",
    fault: "Device fault",
    alarm: "Device alarm",
    no_data: "no data",
    since: "since {time}",
    footer: "Read live from the inverter through the data logger. The cloud's warning history is in DeyeCloud.",
  },
  // The inverter's own texts, shown as they are in English.
  warning_text: {
    "Fan failure": "Fan failure",
    "Grid phase failure": "Grid phase failure",
    "Meter communication failure": "Meter communication failure",
    "Battery loss": "Battery loss",
    "Parallel communication quality": "Parallel communication quality",
    "DC/DC Soft Start failure": "DC/DC Soft Start failure",
    "Auxiliary power supply failure": "Auxiliary power supply failure",
    "Working mode changed": "Working mode changed",
    "AC Over-current failure": "AC Over-current failure",
    "Tz_Integ_Fault failure": "Tz_Integ_Fault failure",
    "DC Over-current failure": "DC Over-current failure",
    "AC current leakage failure": "AC current leakage failure",
    "Temperature is too high": "Temperature is too high",
    Problem: "Problem",
  },
  stats: {
    title: "Grid outages",
    week: "Week",
    month: "Month",
    loading: "Loading…",
    no_history: "no history yet",
    grid_all_day: "the grid was up all day",
    no_data: "No data yet",
    total: "In all: {count} · {time} off grid",
    worst: "worst day {day} ({time})",
    history_since: "History in Home Assistant starts {day}; nothing before.",
    rule: "Breaks of {n} min or more count.",
  },
  dialog: { close: "Close" },
  editor: {
    loading: "Loading the editor…",
    section: {
      general: "Station",
      entities: "Live values",
      energy: "Energy counters",
      outage: "Grid outages",
      cells: "Battery cells",
      profile: "Power profile",
      history: "Production and consumption history",
    },
    hint: {
      entities: "Power in watts, signed as Solarman reports it: grid + is buying, battery + is discharging, − charging. The strings' voltage and current, the grid's phases and the battery's voltage show when those entities exist. An empty field turns a value off.",
      energy: "Ever-growing kWh counters (state_class total_increasing). The history chart and the rings come from them.",
      outage: "A sensor that is on while the grid is there. Empty: the grid sensor of the live values.",
      cells: "The BMS's cell voltages, in order. Empty: the card finds them itself (…cell_voltage_1 and so on), and the delta and cycles beside them. Without a delta sensor it is worked out from the cells. Without cells there is no block.",
      profile: "The day chart's lines. Without a list, the live values' powers are drawn.",
      history: "The history chart's bars: sources grow up, consumers down. Without a list, the energy counters are drawn.",
    },
    add: "Add",
    reset: "Back to the default",
    default_name: "Empty: “{name}”",
    up: "Up",
    down: "Down",
    remove: "Remove",
    unit_power: "Power, kW",
    unit_percent: "Percent, %",
    direction_up: "Source, up",
    direction_down: "Consumer, down",
    field: {
      title: "Station name",
      capacity: "Station capacity",
      settings_path: "A click on the inverter opens",
      pv: "Solar power",
      pv1_voltage: "PV1 voltage",
      pv1_current: "PV1 current",
      pv2_voltage: "PV2 voltage",
      pv2_current: "PV2 current",
      grid: "Grid power",
      grid_voltage: "Grid voltage",
      grid_l1: "Grid phase L1",
      grid_l1_voltage: "Grid voltage L1",
      grid_l2: "Grid phase L2",
      grid_l2_voltage: "Grid voltage L2",
      grid_l3: "Grid phase L3",
      grid_l3_voltage: "Grid voltage L3",
      grid_connected: "Grid present",
      battery: "Battery power",
      battery_soc: "Battery charge, %",
      battery_voltage: "Battery voltage",
      battery_current: "Battery current",
      battery_temperature: "Battery temperature",
      inverter_temperature: "Inverter temperature",
      home: "Home (the inverter's Load output)",
      home_voltage: "Home voltage",
      home_current: "Home current",
      load: "Whole consumption",
      grid_load: "Consumers fed from the grid",
      today_production: "Production today, kWh",
      production_forecast: "Today's production forecast",
      connection: "Inverter connection",
      fault: "Device fault",
      alarm: "Device alarm",
      weather: "Weather",
      energy_production: "Production, total",
      energy_battery_discharge: "Battery discharge, total",
      energy_grid_import: "Bought from the grid, total",
      energy_consumption: "Consumption, total",
      energy_battery_charge: "Battery charge, total",
      energy_grid_export: "Sent to the grid, total",
      outage_entity: "Grid sensor",
      min_minutes: "Ignore breaks shorter than",
      button_text: "Statistics button text on the dashboard",
      entity: "Entity",
      name: "Name",
      unit: "Axis",
      direction: "Direction",
      color: "Colour",
      cells: "Cells",
      cells_delta: "Cell delta",
      cells_cycles: "Cycles",
    },
    help: {
      capacity: "For instance 6kWp; shown beside the status.",
      settings_path: "Empty: the inverter is not a link.",
      weather: "Empty: the first weather entity there is.",
      production_forecast: "Empty: Forecast.Solar's or Solcast's forecast, if there is one. Without a forecast only the production shows.",
      home: "The tile under the inverter. Empty: the home shows the whole consumption.",
      load: "The home and the consumers fed from the grid together.",
      grid_load: "The tile at the bottom right. Empty: the whole consumption less the home; without either, no tile.",
      button_text: "Optional: a <span> with this text in a Markdown card opens the statistics.",
    },
  },
};
return { EN };
})();

// ---- src/translations/uk.js
__m["src/translations/uk.js"] = (() => {
// Українські тексти. Ключі ті самі, що в en.js (tests/translations.test.mjs).

const UK = {
  unit: { hours: "{n} год", minutes: "{n} хв" },
  header: {
    off_grid: "Без мережі:",
    connected: "Зв'язок успішний",
    disconnected: "Зв'язку немає",
    now: "зараз",
    outages: { one: "{n} відключення", few: "{n} відключення", many: "{n} відключень", other: "{n} відключення" },
    no_outages: "мережа не зникала",
    held_today: "сьогодні мережа тримається",
    held_that_day: "тоді мережа не зникала",
    outage_rule: "Відключенням рахуємо перерву від {n} хв; доба рахується з півночі.",
  },
  flow: {
    title: "Потік енергії",
    on_grid: "В мережі",
    off_grid: "Поза мережею",
    settings: "Налаштування",
    home: "Дім",
    grid_load: "Споживачі від мережі",
    inverter_temperature: "Температура інвертора",
    battery_temperature: "Температура батареї",
  },
  summary: {
    title: "Підсумок",
    forecast: "Прогноз",
    battery: "Батарея",
    cycles: "Цикли",
    cell: "Комірка {n}",
    today_production: "Виробництво сьогодні",
    weather: "Погода",
  },
  rings: {
    title: "Коефіцієнт самостійного використання",
    hint: "Звідки взято енергію для навантаження та куди пішла генерація станції за вибраний період",
    from_production: "Від енергогенерації",
    from_battery: "Від розрядки",
    from_grid: "Від придбання енергії",
    consumed: "Споживання",
    to_battery: "Для зарядки",
    to_grid: "Використовується для мережі",
    load: "Навантаження",
    production: "Енергогенерація",
  },
  period: {
    month: "М",
    year: "Р",
    lifetime: "Термін служби",
    previous: "Назад",
    next: "Вперед",
    pick_day: "Обрати день",
    until: "До {year}",
    pick_month: "Обрати місяць",
    pick_year: "Обрати рік",
    pick_last_year: "Обрати останній рік",
  },
  profile: {
    title: "Профіль потужності",
    series: {
      pv: "Сонячна генерація",
      grid: "Потужність мережі",
      battery: "Потужність батареї",
      load: "Потужність навантаження",
      battery_soc: "Залишок заряду",
    },
  },
  history: {
    title: "Історія генерування та використання",
    series: {
      production: "Щоденне виробництво",
      battery_discharge: "Щоденна розрядка",
      grid_import: "Щоденна купівля",
      consumption: "Щоденне навантаження",
      battery_charge: "Щоденна зарядка",
      grid_export: "Щоденне підключення до мережі",
    },
  },
  chart: {
    no_data: "Немає даних",
  },
  warnings: {
    title: "Попередження інвертора",
    fault: "Несправність пристрою",
    alarm: "Тривога пристрою",
    no_data: "немає даних",
    since: "стан із {time}",
    footer: "Стан зчитується напряму з інвертора через даталогер і оновлюється наживо. Історію попереджень з хмари можна переглянути в DeyeCloud.",
  },
  warning_text: {
    "Fan failure": "несправність вентилятора",
    "Grid phase failure": "несправність фази мережі",
    "Meter communication failure": "порушення звʼязку з лічильником",
    "Battery loss": "втрата батареї",
    "Parallel communication quality": "проблема паралельного звʼязку",
    "DC/DC Soft Start failure": "порушення мʼякого запуску DC/DC",
    "Auxiliary power supply failure": "несправність допоміжного живлення",
    "Working mode changed": "зміна режиму роботи",
    "AC Over-current failure": "надмірний змінний струм",
    "Tz_Integ_Fault failure": "накопичений захист від перевантаження (Tz)",
    "DC Over-current failure": "надмірний постійний струм",
    "AC current leakage failure": "витік змінного струму",
    "Temperature is too high": "зависока температура",
    Problem: "інша проблема",
  },
  stats: {
    title: "Статистика відключень",
    week: "Тиждень",
    month: "Місяць",
    loading: "Завантаження…",
    no_history: "історії ще немає",
    grid_all_day: "мережа була весь час",
    no_data: "Даних ще немає",
    total: "Разом: {count} · {time} поза мережею",
    worst: "найгірша доба {day} ({time})",
    history_since: "Історія в HA з {day}, раніше даних немає.",
    rule: "Рахуємо перерви від {n} хв.",
  },
  dialog: { close: "Закрити" },
  editor: {
    loading: "Завантаження редактора…",
    section: {
      general: "Станція",
      entities: "Живі значення",
      energy: "Лічильники енергії",
      outage: "Відключення мережі",
      cells: "Комірки батареї",
      profile: "Профіль потужності",
      history: "Історія генерування та використання",
    },
    hint: {
      entities: "Потужність у ватах, як її дає Solarman: мережа «+» купівля, батарея «+» розряд, «−» заряд. Напруга й струм рядків PV, фази мережі та напруга батареї показуються, якщо такі сутності є. Порожнє поле вимикає значення.",
      energy: "Лічильники кВт·год, що лише ростуть (state_class total_increasing). З них рахуються графік історії і кільця.",
      outage: "Сенсор «мережа є» (увімкнений, коли мережа є). Порожнє поле бере сенсор мережі з живих значень.",
      cells: "Напруги комірок з BMS по порядку. Порожньо: картка шукає їх сама (…cell_voltage_1 тощо), а також дельту й цикли поруч. Без дельти вона рахується з комірок. Без комірок блоку немає.",
      profile: "Лінії графіка за добу. Без списку беруться потужності з живих значень.",
      history: "Стовпчики графіка історії: джерела ростуть угору, споживачі вниз. Без списку беруться лічильники енергії.",
    },
    add: "Додати",
    reset: "Як за замовчуванням",
    default_name: "Порожньо: «{name}»",
    up: "Вище",
    down: "Нижче",
    remove: "Прибрати",
    unit_power: "Потужність, kW",
    unit_percent: "Відсотки, %",
    direction_up: "Джерело, вгору",
    direction_down: "Споживач, вниз",
    field: {
      title: "Назва станції",
      capacity: "Потужність станції",
      settings_path: "Клік по інвертору відкриває",
      pv: "Сонячна потужність",
      pv1_voltage: "PV1, напруга",
      pv1_current: "PV1, струм",
      pv2_voltage: "PV2, напруга",
      pv2_current: "PV2, струм",
      grid: "Потужність мережі",
      grid_voltage: "Напруга мережі",
      grid_l1: "Мережа, фаза L1",
      grid_l1_voltage: "Мережа, напруга L1",
      grid_l2: "Мережа, фаза L2",
      grid_l2_voltage: "Мережа, напруга L2",
      grid_l3: "Мережа, фаза L3",
      grid_l3_voltage: "Мережа, напруга L3",
      grid_connected: "Мережа є",
      battery: "Потужність батареї",
      battery_soc: "Заряд батареї, %",
      battery_voltage: "Напруга батареї",
      battery_current: "Струм батареї",
      battery_temperature: "Температура батареї",
      inverter_temperature: "Температура інвертора",
      home: "Дім (вихід Load інвертора)",
      home_voltage: "Дім, напруга",
      home_current: "Дім, струм",
      load: "Споживання всього",
      grid_load: "Споживачі від мережі",
      today_production: "Виробництво сьогодні, кВт·год",
      production_forecast: "Прогноз виробництва на сьогодні",
      connection: "Зв'язок з інвертором",
      fault: "Несправність пристрою",
      alarm: "Тривога пристрою",
      weather: "Погода",
      energy_production: "Виробництво, усього",
      energy_battery_discharge: "Розряд батареї, усього",
      energy_grid_import: "Купівля з мережі, усього",
      energy_consumption: "Споживання, усього",
      energy_battery_charge: "Заряд батареї, усього",
      energy_grid_export: "Віддача в мережу, усього",
      outage_entity: "Сенсор мережі",
      min_minutes: "Не рахувати перерви коротші за",
      button_text: "Текст кнопки статистики на дашборді",
      entity: "Сутність",
      name: "Назва",
      unit: "Вісь",
      direction: "Напрям",
      color: "Колір",
      cells: "Комірки",
      cells_delta: "Дельта комірок",
      cells_cycles: "Цикли",
    },
    help: {
      capacity: "Наприклад, 6kWp; показується біля статусу.",
      settings_path: "Порожньо: інвертор не клікається.",
      weather: "Порожньо: перша погода, що є в HA.",
      production_forecast: "Порожньо: прогноз Forecast.Solar або Solcast, якщо є. Без прогнозу показується лише виробництво.",
      home: "Плитка під інвертором. Порожньо: дім показує все споживання.",
      load: "Дім разом зі споживачами від мережі.",
      grid_load: "Плитка справа внизу. Порожньо: усе споживання мінус дім; якщо дому чи споживання немає, плитки немає.",
      button_text: "Необовʼязково: <span> з цим текстом у Markdown-картці відкриває статистику.",
    },
  },
};
return { UK };
})();

// ---- src/i18n.js
__m["src/i18n.js"] = (() => {
// Texts in the user's language: Ukrainian or English, from Home Assistant's
// language setting. A missing text falls back to English, then to the key.

const { EN } = __m["src/translations/en.js"];
const { UK } = __m["src/translations/uk.js"];

const LANGUAGES = { en: EN, uk: UK };
let current = "en";

/** Follow Home Assistant's language ("uk", "uk-UA", "en-GB", …). */
function setLanguage(code) {
  const base = String(code || "en").toLowerCase().split(/[-_]/)[0];
  current = LANGUAGES[base] ? base : "en";
}

const language = () => current;

function lookup(table, key) {
  let node = table;
  for (const part of key.split(".")) {
    if (node === null || typeof node !== "object" || !(part in node)) return undefined;
    node = node[part];
  }
  return typeof node === "string" ? node : undefined;
}

/** A text with {name} placeholders filled in; `fallback` when there is none. */
function t(key, vars = {}, fallback) {
  const text = lookup(LANGUAGES[current], key) ?? lookup(EN, key) ?? fallback ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Whether a text exists, in the current language or in English. */
const has = (key) => lookup(LANGUAGES[current], key) !== undefined || lookup(EN, key) !== undefined;
return { setLanguage, language, t, has };
})();

// ---- src/config.js
__m["src/config.js"] = (() => {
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
const ENTITY_KEYS = [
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

/** Energy counters (kWh, ever growing) of the history chart, the rings and the totals. */
const ENERGY_KEYS = ["production", "battery_discharge", "grid_import", "consumption", "battery_charge", "grid_export"];

// The strings', phases' and battery's details are shown only when their
// entities exist, so a single-phase inverter or one string shows no gaps.
const DEFAULT_ENTITIES = {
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
  // The home under the inverter: what the inverter's Load output supplies.
  // Empty or missing: the home shows the whole consumption.
  home: "sensor.inverter_load_ups_power",
  home_voltage: "sensor.inverter_load_voltage",
  home_current: "sensor.inverter_load_current",
  // The whole consumption: the home and the consumers fed from the grid.
  load: "sensor.inverter_load_power",
  // The consumers fed straight from the grid. Empty: the whole consumption
  // less the home, when both are known; otherwise no tile.
  grid_load: "",
  today_production: "sensor.inverter_today_production",
  // Today's expected production. Empty: Forecast.Solar's or Solcast's, if there is one.
  production_forecast: "",
  connection: "binary_sensor.inverter_connection",
  fault: "sensor.inverter_device_fault",
  alarm: "sensor.inverter_device_alarm",
  // Empty: the first weather entity there is.
  weather: "",
};

const DEFAULT_ENERGY = {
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

const DEFAULTS = {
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
function migrate(raw) {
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
function resolveConfig(raw) {
  const cfg = migrate(raw);
  const entities = { ...DEFAULT_ENTITIES, ...pick(cfg.entities, ENTITY_KEYS) };
  const energy = { ...DEFAULT_ENERGY, ...pick(cfg.energy, ENERGY_KEYS) };
  const outage = { ...DEFAULTS.outage, ...(plain(cfg.outage) ? cfg.outage : {}) };
  outage.entity = str(outage.entity) || entities.grid_connected;
  outage.min_minutes = Math.max(0, Number(outage.min_minutes) || 0);
  const own = (list) => (Array.isArray(list) ? list.map((s, i) => ({ color: PALETTE[i % PALETTE.length], ...s })).filter((s) => s.entity) : []);
  const profile = own(cfg.profile).length ? own(cfg.profile) : defaultProfile(entities);
  const history = own(cfg.history).length ? own(cfg.history) : defaultHistory(energy);
  return {
    title: str(cfg.title),
    capacity: str(cfg.capacity),
    settings_path: str(cfg.settings_path),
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
function defaultProfile(entities = DEFAULT_ENTITIES) {
  return PROFILE.filter(([key]) => entities[key]).map(([key, color, unit]) => ({ entity: entities[key], color, unit, key }));
}

function defaultHistory(energy = DEFAULT_ENERGY) {
  return HISTORY.filter(([key]) => energy[key]).map(([key, color, direction]) => ({ entity: energy[key], color, direction, key }));
}

/** Colours for series without one. */
const PALETTE = ["#FFC225", "#EB85FF", "#038FFF", "#8874FF", "#2F6CE0", "#3BCE76", "#67C2FE", "#FD9588"];

function pick(source, keys) {
  const out = {};
  if (!plain(source)) return out;
  for (const key of keys) if (key in source) out[key] = str(source[key]);
  return out;
}
return { ENTITY_KEYS, ENERGY_KEYS, DEFAULT_ENTITIES, DEFAULT_ENERGY, DEFAULTS, migrate, resolveConfig, defaultProfile, defaultHistory, PALETTE };
})();

// ---- src/styles.js
__m["src/styles.js"] = (() => {
// The card's look: a dark rendition of DeyeCloud's station page. The card
// draws in its own shadow root, so these rules reach nothing else.

const CARD_CSS = `
:host {
  display: block;
  --bg: rgba(11, 42, 55, 0.72); --bg2: rgba(255, 255, 255, 0.045); --bd: rgba(255, 255, 255, 0.09);
  --tx: #EAF6FA; --tx2: rgba(234, 246, 250, 0.62); --tx3: rgba(234, 246, 250, 0.42);
  --accent: #2F6CE0; --accent-b: #5B9BFF; --green: #3DCE76; --red: #FF5D5D; --red-dot: #F2564D;
  --blue: #1877F2; --line: rgba(234, 246, 250, 0.55); --icon: #DCEEF6; --chip: rgba(255, 255, 255, 0.09);
  --tile-bg: #0F3A49; --cloud: #B9D6E6; --sun: #F6C445;
  --ds-tile: rgba(91, 155, 255, 0.16); --ds-accent: #5B9BFF; --ds-tile-deep: #2F6CE0;
}
/* Home Assistant's own font, as its other cards have. */
.dsc { font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif)); color: var(--tx); padding: 2px 0 8px; }
.dsc *, dialog * { box-sizing: border-box; }
[hidden] { display: none !important; }
/* Figures in the same font, bold, with digits of one width so they do not jump. */
.dsc-num, .dsc-val, .dsc-rpct { font-weight: 600; font-variant-numeric: tabular-nums; }
button { font: inherit; }

/* header */
.dsc-hw { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 2px 6px 12px; }
.dsc-hl { min-width: 260px; }
.dsc-title { font-size: 18px; font-weight: 600; margin-bottom: 2px; }
.dsc-st { display: flex; align-items: center; gap: 14px; margin-top: 7px; font-size: 12.5px; color: var(--tx2); flex-wrap: wrap; }
.dsc-st b { color: var(--tx); font-weight: 700; }
.dsc-link { display: flex; align-items: center; gap: 6px; color: var(--green); font-weight: 600; }
.dsc-link.off { color: #FF7A7A; }
.dsc-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); box-shadow: 0 0 8px rgba(61, 206, 118, 0.9); flex: none; }
.dsc-dot.off { background: var(--red-dot); box-shadow: 0 0 8px rgba(242, 86, 77, 0.9); }
.dsc-up { margin-top: 5px; font-size: 11.5px; color: var(--tx3); }
.dsc-hc { padding: 7px 8px 4px; margin: -7px 0 0; min-width: 0; border-radius: 10px; cursor: pointer; background: none; border: 0; color: inherit; text-align: left; }
.dsc-hc:hover, .dsc-hc:focus-visible { background: var(--bg2); outline: none; }
.dsc-hc .dsc-st { margin-top: 0; }
.dsc-hc.off .dsc-dot { background: var(--red-dot); box-shadow: 0 0 8px rgba(242, 86, 77, 0.9); animation: dsc-blink 1.4s ease-in-out infinite; }
.dsc-hc.off .dsc-st b { color: #FF7A7A; }
@keyframes dsc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

/* layout */
.dsc-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; }
.dsc-c4 { grid-column: span 4; }
.dsc-c6 { grid-column: span 6; }
.dsc-p { background: var(--bg); border: 1px solid var(--bd); border-radius: 16px; padding: 14px 16px 16px; backdrop-filter: blur(6px); min-width: 0; }
.dsc-pt { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--tx); margin-bottom: 6px; min-width: 0; flex-wrap: wrap; row-gap: 8px; }
.dsc-pt .q { width: 14px; height: 14px; border-radius: 50%; border: 1px solid var(--tx3); color: var(--tx3); font-size: 9.5px; display: flex; align-items: center; justify-content: center; }
.dsc-pt .sp { flex: 1; }
/* The container, not the window: a card in a narrow column stacks its panels. */
.dsc { container-type: inline-size; }
@container (max-width: 1100px) { .dsc-c4, .dsc-c6 { grid-column: span 12; } }

/* controls */
.dsc-nav { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 4px; border-radius: 12px; background: var(--chip); font-size: 12px; color: var(--tx); }
.dsc-seg { display: inline-flex; align-items: center; gap: 2px; height: 30px; padding: 2px; border-radius: 9px; background: var(--bg2); border: 1px solid var(--bd); }
.dsc-seg button { height: 24px; padding: 0 11px; border-radius: 7px; border: 0; background: none; font-size: 12.5px; color: var(--tx2); cursor: pointer; white-space: nowrap; }
.dsc-seg button.on { background: #EDF2FA; color: #0B2233; font-weight: 600; }
.dsc-dnav { display: inline-flex; align-items: center; gap: 6px; }
.dsc-chev { width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: var(--tx); cursor: pointer; font-size: 18px; line-height: 1; border: 0; background: none; padding: 0 0 2px; flex: none; }
.dsc-chev:hover { background: var(--bg2); color: var(--tx); }
.dsc-chev:disabled { opacity: 0.3; cursor: default; background: none; }
/* Buttons in the card's style that open Home Assistant's menu and calendar. */
.dsc-pick { display: inline-flex; align-items: center; }
.dsc-trigger { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 0 8px 0 12px; white-space: nowrap; }
.dsc-trigger:hover, .dsc-trigger:focus-visible { border-color: var(--accent-b); outline: none; }
.dsc-trigger svg { flex: none; color: var(--tx2); }
.dsc-pick ha-dropdown-item { font-size: 14px; }
.dsc-dinp { height: 26px; border: 1px solid var(--bd); background: var(--bg2); color: var(--tx); border-radius: 13px; padding: 0 10px; font-size: 12.5px; font-family: inherit; min-width: 88px; cursor: pointer; text-align: center; color-scheme: dark; }

/* energy flow */
.dsc-flow { display: flex; justify-content: center; align-items: flex-start; overflow: hidden; }
.dsc-stage { position: relative; flex: 0 0 auto; transform-origin: top center; }
.dsc-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.dsc-line { fill: none; stroke: var(--line); stroke-width: 1; stroke-dasharray: 6; stroke-linecap: round; }
.dsc-node { position: absolute; display: flex; flex-direction: column; align-items: center; }
.dsc-node.start { align-items: flex-start; text-align: left; }
.dsc-node.end { align-items: flex-end; text-align: right; }
.dsc-details { font-size: 10.5px; line-height: 13px; color: var(--tx2); white-space: pre; font-variant-numeric: tabular-nums; margin-top: 2px; }
/* The power and, beside it in smaller type, its voltage and current. */
.dsc-valrow { display: flex; align-items: baseline; gap: 6px; margin-top: 6px; }
.dsc-valrow .dsc-val { margin-top: 0; }
.dsc-aside { font-size: 8.5px; line-height: 10px; color: var(--tx3); white-space: pre; font-variant-numeric: tabular-nums; letter-spacing: 0.1px; }
.dsc-aside:empty { display: none; }
/* Under a centred tile the power stays centred and its readings sit to its
   right, on the same baseline: an empty column on the left as wide as them. */
.dsc-valrow.centered { display: grid; grid-template-columns: 1fr auto 1fr; column-gap: 6px; width: max-content; align-items: baseline; }
.dsc-valrow.centered .dsc-aside { justify-self: start; }
/* The inverter's and the battery's temperatures. */
.dsc-temp { position: absolute; display: flex; align-items: center; gap: 3px; font-size: 9.5px; line-height: 12px; color: var(--tx2); white-space: nowrap; font-variant-numeric: tabular-nums; }
.dsc-temp:empty { display: none; }
.dsc-temp svg { flex: none; opacity: 0.8; }
.dsc-temp.hot { color: #FF9A5C; }
.dsc-temp.cold { color: var(--cyan, #67C2FE); }
/* The grid's phases under it, in the same small type. */
.dsc-node[data-node="grid"] .dsc-details { font-size: 8.5px; line-height: 11px; color: var(--tx3); letter-spacing: 0.1px; }
.dsc-battery { width: 31px; height: 31px; }
.dsc-node.link { cursor: pointer; }
.dsc-tile { background: var(--tile-bg); border: 1px solid var(--bd); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--icon); }
.dsc-tile > span { display: flex; align-items: center; justify-content: center; }
.dsc-tile svg { width: 100%; height: 100%; }
.dsc-val { margin-top: 6px; font-size: 12px; color: var(--tx); white-space: nowrap; }
.dsc-val i { font-style: normal; font-size: 10px; margin-left: 2px; }
.dsc-val.idle { color: var(--tx3); }
.dsc-sub { font-size: 12px; line-height: 1.1; margin-top: 2px; color: var(--green); white-space: nowrap; }
.dsc-sub.off { color: var(--tx3); }

/* summary */
.dsc-sum { display: flex; flex-direction: column; gap: 12px; }
.dsc-stile { display: flex; align-items: center; gap: 14px; background: var(--bg2); border-radius: 16px; padding: 14px 16px; min-width: 0; }
.dsc-stile > svg { width: 48px; height: 48px; flex: 0 0 48px; }
.dsc-stx { min-width: 0; }
.dsc-stx.grow { flex: 1; }
.dsc-stl { font-size: 13.5px; color: var(--tx2); line-height: 1.25; }
.dsc-stv { margin-top: 3px; font-size: 26px; line-height: 1; }
/* today's production against its forecast */
.dsc-fc { display: flex; align-items: baseline; gap: 5px; font-size: 12px; color: var(--tx2); }
.dsc-fc b { font-size: 15px; color: var(--tx); }
.dsc-fc small { font-size: 10.5px; color: var(--tx3); }
.dsc-fc .sp { flex: 1; }
.dsc-today { margin-top: 4px; flex-wrap: wrap; row-gap: 2px; }
.dsc-fc b.dsc-today-v { font-size: 26px; line-height: 1; }
.dsc-fc-part { display: inline-flex; align-items: baseline; gap: 5px; }
.dsc-fc-sep { color: var(--tx3); margin: 0 3px 0 4px; }
/* the battery's cells */
.dsc-stile.column { flex-direction: column; align-items: stretch; gap: 12px; }
.dsc-cells-head { display: flex; align-items: center; gap: 14px; }
.dsc-cells-head > svg { width: 48px; height: 48px; flex: 0 0 48px; }
.dsc-cells-count { color: var(--tx); font-weight: 600; margin-left: 2px; }
.dsc-cstats { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 5px; }
.dsc-cstat { display: inline-flex; align-items: baseline; gap: 4px; font-size: 11px; color: var(--tx3); }
.dsc-cstat b { font-size: 16px; color: var(--tx); }
.dsc-cstat[data-level="ok"] b { color: var(--green); }
.dsc-cstat[data-level="warn"] b { color: #F2B518; }
.dsc-cstat[data-level="bad"] b { color: #FF7A7A; }
/* The cells in one row: slim bars filled to their level, the voltage on them. */
.dsc-cells { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px; }
.dsc-cell { position: relative; height: 24px; border-radius: 6px; background: rgba(255, 255, 255, 0.05); overflow: hidden; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 0 1px var(--bd); }
.dsc-cell i { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(61, 206, 118, 0.22); transition: height 0.6s ease; }
.dsc-cell b { position: relative; font-size: 10.5px; font-weight: 500; color: var(--tx2); letter-spacing: -0.1px; }
.dsc-cell.max { box-shadow: inset 0 0 0 1px rgba(255, 154, 92, 0.75); }
.dsc-cell.max b { color: #FF9A5C; }
.dsc-cell.min { box-shadow: inset 0 0 0 1px rgba(91, 155, 255, 0.75); }
.dsc-cell.min b { color: var(--accent-b); }
.dsc-cell.none { opacity: 0.5; }
.dsc-fc-bar { margin-top: 8px; height: 6px; border-radius: 3px; background: rgba(255, 255, 255, 0.08); overflow: hidden; }
.dsc-fc-bar i { display: block; height: 100%; width: 0; border-radius: 3px; background: linear-gradient(90deg, #3BCE76, #F2B518); transition: width 0.6s ease; }
.dsc-stv small { font-size: 11px; color: var(--tx3); margin-left: 5px; font-weight: 400; }

/* rings */
.dsc-rings { display: flex; flex-direction: column; gap: 18px; align-items: center; padding-top: 4px; }
.dsc-ring { display: flex; align-items: center; justify-content: center; gap: 18px; width: 100%; }
.dsc-ring > svg { flex: none; }
.dsc-rside { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsc-rside.r { text-align: right; align-items: flex-end; }
.dsc-rpct { font-size: 19px; }
.dsc-rkv { font-size: 10.5px; color: var(--tx3); }
.dsc-rlbl { font-size: 12px; color: var(--tx2); margin-top: 2px; margin-bottom: 6px; }

/* charts */
.dsc-lg { display: grid; grid-template-columns: 1fr 1fr; gap: 7px 18px; margin: 8px 0 4px; }
.dsc-lgi { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--tx2); cursor: pointer; min-width: 0; border: 0; background: none; padding: 0; text-align: left; }
.dsc-lgi.off { opacity: 0.38; }
.dsc-lgd { width: 8px; height: 8px; border-radius: 50%; flex: 0 0 8px; }
.dsc-lgd.sq { width: 10px; height: 10px; border-radius: 3px; flex: 0 0 10px; }
.dsc-chart { width: 100%; position: relative; }
.dsc-chart svg { display: block; width: 100%; }
.dsc-chart text { font-family: inherit; }
.dsc-tip { position: absolute; pointer-events: none; background: rgba(4, 22, 30, 0.95); border: 1px solid var(--bd); border-radius: 10px; padding: 8px 10px; font-size: 11.5px; color: var(--tx); opacity: 0; transition: opacity 0.12s; white-space: nowrap; z-index: 5; }
.dsc-tip.on { opacity: 1; }
.dsc-tip i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; margin-right: 6px; }

/* dialogs: warnings, outage statistics */
dialog.dsc-dlg {
  width: min(560px, calc(100vw - 32px)); max-height: 82vh; padding: 0; overflow: auto;
  background: #0F323F; color: var(--tx); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 16px;
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.55); font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif));
}
dialog.dsc-dlg::backdrop { background: rgba(1, 10, 16, 0.62); backdrop-filter: blur(3px); }
.dlg-h { display: flex; align-items: center; gap: 8px; padding: 12px 16px; font-size: 15px; font-weight: 600; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.dlg-h .sp { flex: 1; }
.dlg-x { background: none; border: 0; color: var(--tx2); font-size: 15px; cursor: pointer; padding: 3px 8px; border-radius: 8px; line-height: 1; }
.dlg-x:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
.dlg-tab { font-size: 12px; font-weight: 400; color: var(--tx2); padding: 3px 11px; border-radius: 12px; cursor: pointer; background: rgba(255, 255, 255, 0.07); border: 0; }
.dlg-tab.on { font-weight: 600; color: #fff; background: var(--accent); }
.dlg-body { padding: 4px 18px 6px; }
.dlg-f { padding: 10px 18px 15px; font-size: 11.5px; color: var(--tx3); border-top: 1px solid rgba(255, 255, 255, 0.08); }
.dlg-note { padding: 16px; color: var(--tx2); }
.wm-row { display: flex; justify-content: space-between; align-items: baseline; gap: 18px; padding: 11px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.07); }
.wm-row:last-child { border-bottom: 0; }
.wm-l { color: var(--tx2); font-size: 13.5px; flex: none; }
.wm-sub { margin-top: 3px; font-size: 11px; color: var(--tx3); }
.wm-v { font-size: 13.5px; text-align: right; line-height: 1.5; }
.wm-v .ok { color: var(--green); font-weight: 600; }
.wm-v .err { color: #FF7A7A; font-weight: 600; }
.wm-v.dim { color: var(--tx3); }
.os-chart { display: flex; align-items: flex-end; gap: 6px; padding: 14px 14px 0; }
.os-chart.month { gap: 2px; }
.os-col { display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 0; flex: 1; }
.os-bar { width: 100%; border-radius: 5px 5px 0 0; background: linear-gradient(180deg, #FF9A8D, #E5493C); }
.os-bar.zero { border-radius: 2px 2px 0 0; background: rgba(255, 255, 255, 0.14); }
.os-bar.unknown { border-radius: 2px 2px 0 0; background: rgba(255, 255, 255, 0.06); }
.os-num { font-weight: 700; font-size: 11px; color: #FFB3A9; line-height: 1; white-space: nowrap; }
.os-num.zero { color: transparent; }
.os-lbl { font-size: 10.5px; color: rgba(234, 246, 250, 0.5); white-space: nowrap; min-height: 12px; }
`;
return { CARD_CSS };
})();

// ---- src/format.js
__m["src/format.js"] = (() => {
// Numbers, dates and text for the card. Pure functions, no DOM.

const { t, language } = __m["src/i18n.js"];

/** A finite number, or null. */
function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** An entity's state as a number; null while it is missing, unknown or unavailable. */
function stateNumber(hass, entityId) {
  const s = entityId && hass && hass.states[entityId];
  if (!s || s.state === "unknown" || s.state === "unavailable") return null;
  return toNumber(s.state);
}

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const pad = (n) => String(n).padStart(2, "0");

/** 2026-11-30 in local time. */
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** 30.11 in local time. */
const dayMonth = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;

/** 14:05 in local time. */
function hm(time) {
  const d = new Date(time);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Minutes as "6 h 32 min" / "45 min". */
function duration(minutes) {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (!h) return t("unit.minutes", { n: r });
  return r ? `${t("unit.hours", { n: h })} ${t("unit.minutes", { n: r })}` : t("unit.hours", { n: h });
}

/** The word for a count: plural("outage", 3) reads the forms outage.one / few / many / other. */
function plural(key, n) {
  let form = "other";
  try {
    form = new Intl.PluralRules(language()).select(n);
  } catch {
    form = n === 1 ? "one" : "other";
  }
  return t(`${key}.${form}`, { n }, t(`${key}.other`, { n }));
}

/** Power for the flow: from 1000 W on in kW, since "12540 W" does not fit and reads badly. */
function power(watts, decimals = 2) {
  return Math.abs(watts) >= 1000 ? { text: (watts / 1000).toFixed(decimals), unit: "kW" } : { text: watts.toFixed(0), unit: "W" };
}

/** A round axis step, as chart libraries pick them: 1, 2, 2.5, 5 or 10 × 10ⁿ. */
function niceStep(raw) {
  if (!Number.isFinite(raw) || raw <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(raw));
  const f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}
return { toNumber, stateNumber, esc, pad, ymd, dayMonth, hm, duration, plural, power, niceStep };
})();

// ---- src/data/history.js
__m["src/data/history.js"] = (() => {
// The power profile's data: Home Assistant's state history over the
// websocket, resampled the way DeyeCloud draws it.

const { toNumber } = __m["src/format.js"];

/**
 * States of entities between two times: { entity_id: [{ t, v }] } with t in
 * ms. Only numeric states are kept.
 */
async function fetchHistory(hass, entityIds, start, end) {
  const ids = [...new Set(entityIds.filter(Boolean))];
  if (!hass || !hass.connection || !ids.length) return {};
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "history/history_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: ids,
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    });
    return parseHistory(result || {});
  } catch (err) {
    console.warn("[deye-station-card] history", err && err.message);
    return {};
  }
}

/** The websocket's compressed rows ({ s, lu } with lu in seconds) as points. */
function parseHistory(result) {
  const out = {};
  for (const [id, rows] of Object.entries(result)) {
    const points = [];
    for (const row of rows || []) {
      const v = toNumber(row.s ?? row.state);
      const when = row.lu ?? row.lc ?? row.last_updated ?? row.last_changed;
      const t = typeof when === "number" ? when * 1000 : Date.parse(when);
      if (v === null || !Number.isFinite(t)) continue;
      points.push({ t, v });
    }
    out[id] = points;
  }
  return out;
}

/**
 * Five-minute buckets, as on DeyeCloud: the mean for a power, the last value
 * for a charge level. A pause without new states is not missing data, since
 * the sensor keeps its state, so the last value is carried on up to `until`
 * and the line does not break.
 */
function resample(points, average, until) {
  if (!points.length) return [];
  const B = 300000;
  const buckets = new Map();
  let first = Infinity;
  let last = -Infinity;
  for (const p of points) {
    if (!Number.isFinite(p.v)) continue;
    const k = Math.floor(p.t / B);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(p.v);
    first = Math.min(first, p.t);
    last = Math.max(last, p.t);
  }
  if (last === -Infinity) return [];
  if (until && until > last) last = until;
  const out = [];
  let value = null;
  for (let k = Math.floor(first / B); k <= Math.floor(last / B); k += 1) {
    const values = buckets.get(k);
    if (values && values.length) value = average ? values.reduce((a, b) => a + b, 0) / values.length : values[values.length - 1];
    if (value !== null) out.push({ t: k * B + B / 2, v: value });
  }
  return out;
}

/**
 * Drop impossible values a data logger sometimes reports (a single 148 MW on
 * the grid, solar power at midnight): they stretch the axis and flatten the
 * chart. Cut at a hard limit, and drop single spikes that neither neighbour
 * confirms.
 */
function cleanSeries(points, percent) {
  if (!Array.isArray(points) || points.length < 3) return points || [];
  const sorted = points.map((p) => Math.abs(p.v)).sort((a, b) => a - b);
  const quantile = (q) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * q))] || 0;
  const hard = percent ? 120 : Math.max(40000, quantile(0.995) * 8);
  const spike = percent ? 15 : Math.max(500, quantile(0.5) * 5);
  return points.filter((p, i) => {
    if (Math.abs(p.v) > hard) return false;
    const prev = points[i - 1];
    const next = points[i + 1];
    return !(prev && next && Math.abs(p.v - prev.v) > spike && Math.abs(p.v - next.v) > spike);
  });
}
return { fetchHistory, parseHistory, resample, cleanSeries };
})();

// ---- src/data/statistics.js
__m["src/data/statistics.js"] = (() => {
// The history chart and the rings: Home Assistant's long-term statistics of
// the energy counters, over a month (by day), a year (by month) or the whole
// lifetime (by year), as DeyeCloud shows them.

/** The three views: a month by day, a year by month, every year. */
const MODES = ["month", "year", "lifetime"];

const DAY = 864e5;

/** Changes of counters: { id: [{ start (ms), change }] }. */
async function fetchStatistics(hass, period, start, end, ids) {
  const list = [...new Set(ids.filter(Boolean))];
  if (!hass || !hass.connection || !list.length) return {};
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "recorder/statistics_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      statistic_ids: list,
      period,
      types: ["change"],
    });
    return result || {};
  } catch (err) {
    console.warn("[deye-station-card] statistics", err && err.message);
    return {};
  }
}

const startOf = (row) => (typeof row.start === "number" ? row.start : Date.parse(row.start));

/**
 * The period a view covers, and how the statistics are asked for.
 * `date` picks the month or the year; for the lifetime, `year` is the last one.
 * A two-day margin on each side catches statistics stored in UTC.
 */
function statisticsRange(mode, date, year, now = Date.now()) {
  if (mode === "lifetime") {
    return { period: "year", start: new Date(2000, 0, 1), end: new Date(Math.min(now, new Date(year + 1, 0, 1).getTime())) };
  }
  if (mode === "year") {
    const y = date.getFullYear();
    return { period: "month", start: new Date(new Date(y, 0, 1).getTime() - 2 * DAY), end: new Date(new Date(y + 1, 0, 1).getTime() + 2 * DAY) };
  }
  const y = date.getFullYear();
  const m = date.getMonth();
  const monthEnd = new Date(y, m + 1, 1).getTime();
  return { period: "day", start: new Date(new Date(y, m, 1).getTime() - 2 * DAY), end: new Date(Math.min(now, monthEnd) + 2 * DAY) };
}

/**
 * The chart's columns and each counter's value per column.
 * Returns { mode, labels, unit, divisor, values: { id: [kWh per column] } }.
 */
function bucketStatistics(stats, ids, mode, date, year) {
  const out = { mode, labels: [], unit: "kWh", divisor: 1, values: {} };
  let indexOf;
  if (mode === "lifetime") {
    out.unit = "MWh";
    out.divisor = 1000;
    const years = new Set();
    for (const id of ids) {
      for (const row of stats[id] || []) {
        const y = new Date(startOf(row)).getFullYear();
        if (y >= 2000 && y <= year) years.add(y);
      }
    }
    const sorted = [...years].sort((a, b) => a - b);
    out.labels = sorted.map(String);
    indexOf = (d) => sorted.indexOf(d.getFullYear());
  } else if (mode === "year") {
    const y = date.getFullYear();
    out.labels = Array.from({ length: 12 }, (_, i) => String(i + 1));
    indexOf = (d) => (d.getFullYear() === y ? d.getMonth() : -1);
  } else {
    const y = date.getFullYear();
    const m = date.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    out.labels = Array.from({ length: days }, (_, i) => String(i + 1));
    indexOf = (d) => (d.getFullYear() === y && d.getMonth() === m ? d.getDate() - 1 : -1);
  }
  for (const id of ids) {
    const column = out.labels.map(() => 0);
    for (const row of stats[id] || []) {
      const k = indexOf(new Date(startOf(row)));
      if (k >= 0 && k < column.length) column[k] += Math.max(0, row.change || 0);
    }
    out.values[id] = column.map((v) => Math.round(v * 100) / 100);
  }
  return out;
}

/** The period a view covers, in ms: [from, to). */
function periodBounds(mode, date, year, now = Date.now()) {
  if (mode === "month") {
    return { from: new Date(date.getFullYear(), date.getMonth(), 1).getTime(), to: Math.min(now, new Date(date.getFullYear(), date.getMonth() + 1, 1).getTime()) };
  }
  if (mode === "year") {
    return { from: new Date(date.getFullYear(), 0, 1).getTime(), to: Math.min(now, new Date(date.getFullYear() + 1, 0, 1).getTime()) };
  }
  return { from: new Date(2000, 0, 1).getTime(), to: Math.min(now, new Date(year + 1, 0, 1).getTime()) };
}

/** Each counter's total between two times, in kWh. */
function sumStatistics(stats, energy, from, to) {
  const sums = {};
  for (const [key, id] of Object.entries(energy)) {
    sums[key] = 0;
    for (const row of stats[id] || []) {
      const t = startOf(row);
      // An hour of slack: a statistic's start is in UTC.
      if (t < from - 36e5 || t >= to + 36e5) continue;
      sums[key] += Math.max(0, row.change || 0);
    }
  }
  return sums;
}

/**
 * Where the load's energy came from and where the production went, by
 * DeyeCloud's rule: the load takes the battery's discharge first, then the
 * production, and the grid covers the rest; the production is consumed, sent
 * to the grid or charges the battery.
 */
function energySplit(s) {
  const fromDischarge = Math.min(s.battery_discharge, s.consumption);
  const fromProduction = Math.min(s.production, Math.max(0, s.consumption - fromDischarge));
  const fromGrid = Math.max(0, s.consumption - fromDischarge - s.production);
  return {
    load: s.consumption,
    production: s.production,
    fromProduction,
    fromDischarge,
    fromGrid,
    toBattery: Math.max(0, s.production - fromProduction - s.grid_export),
    toGrid: s.grid_export,
  };
}
return { MODES, fetchStatistics, statisticsRange, bucketStatistics, periodBounds, sumStatistics, energySplit };
})();

// ---- src/data/outages.js
__m["src/data/outages.js"] = (() => {
// Grid outages, counted from Home Assistant's history of the grid sensor, so
// the count survives an outage of the card or of the browser.

const DAY = 864e5;

/** History rows as a list of state changes; repeated states are merged. */
function stateChanges(raw) {
  const rows = [];
  for (const x of raw || []) {
    const s = x.s !== undefined ? x.s : x.state;
    const when = x.lu !== undefined ? x.lu : x.last_updated !== undefined ? x.last_updated : x.last_changed;
    const t = typeof when === "number" ? when * 1000 : Date.parse(when);
    if (s === undefined || s === null || !Number.isFinite(t)) continue;
    const state = String(s);
    const last = rows[rows.length - 1];
    if (!last || last.s !== state) rows.push({ s: state, t });
    else if (t < last.t) last.t = t;
  }
  return rows;
}

/**
 * Off-grid episodes within a window: from "off" to the next "on". A lost
 * connection ("unavailable") does not end an outage. Closed episodes shorter
 * than `minMinutes` are not counted; an open one always is.
 */
function outageEpisodes(rows, minMinutes, windowStart, windowEnd, now = Date.now()) {
  const threshold = Math.max(0, minMinutes || 0) * 6e4;
  const episodes = [];
  let i = 0;
  while (i < rows.length) {
    if (rows[i].s !== "off") {
      i += 1;
      continue;
    }
    const from = rows[i].t;
    let to = now;
    let closed = false;
    let j = i + 1;
    for (; j < rows.length; j += 1) {
      if (rows[j].s === "on") {
        to = rows[j].t;
        closed = true;
        break;
      }
    }
    const a = Math.max(from, windowStart);
    const b = Math.min(closed ? to : now, windowEnd);
    if (b > a && (!closed || b - a >= threshold)) episodes.push({ from: a, to: b, open: !closed });
    i = closed ? j : rows.length;
  }
  return episodes;
}

/**
 * Episodes spread over `count` days from `firstDay`. Days before the oldest
 * history row (`firstRecord`) are marked unknown, so they do not read as days
 * without outages.
 */
function outageDays(episodes, firstDay, count, firstRecord) {
  const days = [];
  for (let i = 0; i < count; i += 1) {
    const day = new Date(firstDay);
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() + i);
    const start = day.getTime();
    const end = start + DAY;
    const known = firstRecord === null || firstRecord === undefined ? true : end > firstRecord;
    const entry = { start, count: 0, minutes: 0, episodes: [], known };
    for (const ep of episodes) {
      const a = Math.max(ep.from, start);
      const b = Math.min(ep.to, end);
      if (b <= a) continue;
      entry.minutes += (b - a) / 6e4;
      if (ep.from >= start && ep.from < end) entry.count += 1;
      entry.episodes.push(ep);
    }
    days.push(entry);
  }
  return days;
}

/**
 * Outages of the grid sensor between two times, and when its history begins.
 * Eight hours before the window are read too, to see an outage that began
 * before it.
 */
async function fetchOutages(hass, entityId, from, to, minMinutes) {
  if (!hass || !hass.connection || !entityId) return { episodes: [], firstRecord: null };
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "history/history_during_period",
      start_time: new Date(from - 8 * 36e5).toISOString(),
      end_time: new Date(Math.min(to, Date.now())).toISOString(),
      entity_ids: [entityId],
      no_attributes: true,
      minimal_response: true,
    });
    const rows = stateChanges((result && result[entityId]) || []);
    return { episodes: outageEpisodes(rows, minMinutes, from, to), firstRecord: rows.length ? rows[0].t : null };
  } catch (err) {
    console.warn("[deye-station-card] outages", err && err.message);
    return { episodes: [], firstRecord: null };
  }
}
return { stateChanges, outageEpisodes, outageDays, fetchOutages };
})();

// ---- src/panels/header.js
__m["src/panels/header.js"] = (() => {
// The station's header: connection and capacity, and the grid outages of
// the selected day. A click on the outages opens their statistics.

const { t } = __m["src/i18n.js"];
const { esc, hm, duration, plural, dayMonth, ymd } = __m["src/format.js"];

function headerMarkup(card) {
  const { title, capacity } = card.config;
  return `<div class="dsc-hw">
    <div class="dsc-hl">
      ${title ? `<div class="dsc-title">${esc(title)}</div>` : ""}
      <div class="dsc-st">
        <span class="dsc-link" data-k="link"><i class="dsc-dot" data-k="linkDot"></i><span data-k="linkText">—</span></span>
        ${capacity ? `<b>${esc(capacity)}</b>` : ""}
      </div>
    </div>
    <button type="button" class="dsc-hc" data-k="outages" title="${esc(t("stats.title"))}">
      <div class="dsc-st"><i class="dsc-dot" data-k="outDot"></i><span>${t("header.off_grid")}</span><b data-k="outTime">—</b><span data-k="outCount"></span></div>
      <div class="dsc-up" data-k="outList">—</div>
    </button>
  </div>`;
}

function updateHeader(card) {
  const { hass, config } = card;
  const e = config.entities;
  const state = (id) => (id ? hass.states[id] : undefined);
  const online = state(e.connection)?.state === "on" || state(e.grid_connected)?.state === "on";
  card.$("linkDot")?.classList.toggle("off", !online);
  card.$("link")?.classList.toggle("off", !online);
  card.set("linkText", t(online ? "header.connected" : "header.disconnected"));
  drawOutages(card);
}

/** The selected day's outages: their total time, count and the latest few. */
function drawOutages(card) {
  const box = card.$("outages");
  const data = card.data.outages;
  if (!box) return;
  box.hidden = !card.config.outage.entity;
  if (!data) return;
  const now = Date.now();
  const dayEnd = data.day + 864e5;
  const grid = card.hass.states[card.config.outage.entity];
  const off = grid?.state === "off" && now < dayEnd;
  const episodes = data.episodes.filter((ep) => ep.from < dayEnd && Math.min(ep.to, now) > data.day);
  // An outage that has just begun may not be in the recorder's history yet.
  if (off && now >= data.day && !episodes.some((ep) => ep.open)) {
    episodes.push({ from: Math.max(data.day, Date.parse(grid.last_changed) || now), to: now, open: true });
  }
  let minutes = 0;
  const parts = [];
  const tips = [];
  for (const ep of episodes) {
    // A running outage grows until now, or the day's end.
    const end = ep.open ? Math.min(now, dayEnd) : ep.to;
    const live = ep.open && now < dayEnd;
    minutes += (end - ep.from) / 6e4;
    parts.push(`${hm(ep.from)}–${live ? t("header.now") : hm(end)}`);
    tips.push(`${hm(ep.from)} → ${live ? t("header.now") : hm(end)} (${duration((end - ep.from) / 6e4)})`);
  }
  box.classList.toggle("off", off);
  card.set("outTime", minutes >= 0.5 ? duration(minutes) : "—");
  card.set("outCount", episodes.length ? `· ${plural("header.outages", episodes.length)}` : `· ${t("header.no_outages")}`);
  const today = ymd(new Date()) === ymd(new Date(data.day));
  const prefix = today ? "" : `${dayMonth(new Date(data.day))} · `;
  card.set(
    "outList",
    parts.length ? prefix + parts.slice(-4).reverse().join("  ·  ") : t(today ? "header.held_today" : "header.held_that_day")
  );
  const rule = t("header.outage_rule", { n: card.config.outage.min_minutes });
  box.title = `${tips.length ? `${tips.join("\n")}\n${rule}` : t("header.held_that_day")}\n${t("stats.title")} →`;
}
return { headerMarkup, updateHeader, drawOutages };
})();

// ---- src/icons.js
__m["src/icons.js"] = (() => {
// Icons of DeyeCloud's station page (copies of deyecloud.com/static/icons),
// drawn in currentColor or the card's variables, so they follow its colours.

/** The battery block of the summary, in the style of its production tile. */
const ICON_BATTERY_TILE =
  '<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="8" fill="var(--ds-tile)"/><rect x="11" y="15" width="23" height="18" rx="3" stroke="var(--ds-accent)" stroke-width="2.2"/><rect x="35" y="20.5" width="3" height="7" rx="1.2" fill="var(--ds-accent)"/><rect x="14" y="18" width="5" height="12" rx="1" fill="var(--ds-tile-deep)"/><rect x="20" y="18" width="5" height="12" rx="1" fill="var(--ds-accent)"/><rect x="26" y="18" width="5" height="12" rx="1" fill="var(--ds-accent)"/></svg>';

/** Consumers fed straight from the grid: a plug, drawn in the same line style. */
const ICON_GRID_LOAD =
  '<svg viewBox="0 0 36 36" fill="none"><path d="M14.5 8v5.5M21.5 8v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M11 13.5h14v3.5a7 7 0 0 1-14 0v-3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M18 24v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M16.6 17.2l-1.2 2.4h3.2l-1.2 2.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ICON_PV = '<svg viewBox="0 0 36 36" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.6175 13.8755H10.764L10.6299 14.7183L8.80425 26.1911L8.62012 27.3482H9.79183H26.831H28.0027L27.8186 26.1911L25.993 14.7183L25.8589 13.8755H25.0054H11.6175ZM11.9338 19.2507L12.4709 15.8755H14.9623L14.7116 19.2507H11.9338ZM16.7171 19.2507L16.9678 15.8755H19.6556L19.9062 19.2507H16.7171ZM20.0548 21.2507H16.5686L16.2643 25.3482H20.359L20.0548 21.2507ZM22.3645 25.3482L22.0603 21.2507H25.0073L25.6593 25.3482H22.3645ZM21.9117 19.2507L21.6611 15.8755H24.152L24.689 19.2507H21.9117ZM11.6156 21.2507H14.5631L14.2588 25.3482H10.9635L11.6156 21.2507Z" fill="currentColor"/><path d="M20.7327 7.16602L20.7327 8.67558" stroke="currentColor" stroke-width="2"/><path d="M24.4688 8.71338L23.4013 9.78081" stroke="currentColor" stroke-width="2"/><path d="M26.0162 12.4497L24.5066 12.4497M15.4492 12.4497L16.9588 12.4497" stroke="currentColor" stroke-width="2"/><path d="M16.9968 8.71338L18.0643 9.78081" stroke="currentColor" stroke-width="2"/><path fill-rule="evenodd" clip-rule="evenodd" d="M19.4678 12.4494C19.4678 11.7511 20.0338 11.1851 20.7321 11.1851C21.4304 11.1851 21.9965 11.7511 21.9965 12.4494C21.9965 12.7321 21.9037 12.9931 21.747 13.2037H23.9089C23.9662 12.9616 23.9965 12.709 23.9965 12.4494C23.9965 10.6466 22.535 9.18506 20.7321 9.18506C18.9293 9.18506 17.4678 10.6466 17.4678 12.4494C17.4678 12.709 17.4981 12.9616 17.5553 13.2037H19.7173C19.5605 12.9931 19.4678 12.7321 19.4678 12.4494Z" fill="currentColor"/></svg>';
const ICON_GRID = '<svg viewBox="0 0 36 36" fill="none"><path d="M27.4443 12.0962H8.55542L12.9628 15.6379H23.0369L27.4443 12.0962Z" stroke="currentColor" stroke-width="2" stroke-linejoin="bevel"/><path d="M25.0817 24.2959L12.419 19.1794M10.915 24.2959L23.5806 19.1794" stroke="currentColor" stroke-width="2" stroke-linejoin="bevel"/><path fill-rule="evenodd" clip-rule="evenodd" d="M14.0393 7.55664H14.8175H21.1744H21.9526L22.1437 8.31101L27.2292 28.3805L25.2905 28.8717L20.3962 9.55664H15.5957L10.7014 28.8717L8.7627 28.3805L13.8482 8.31101L14.0393 7.55664Z" fill="currentColor"/></svg>';
const ICON_INVERTER = '<svg viewBox="0 0 40 40" fill="none"><rect x="10.6667" y="7.3335" width="18.6667" height="25.3333" stroke="currentColor" stroke-width="2"/><path d="M10.6667 25.3335H29.3334" stroke="currentColor" stroke-width="2"/><path d="M23.9799 20.6667V21.6667H24.4063L24.7015 21.359L23.9799 20.6667ZM16.0201 20.6667L15.2986 21.359L15.5938 21.6667H16.0201V20.6667ZM24.5152 16.8486C24.5152 18.0622 24.0377 19.1621 23.2584 19.9743L24.7015 21.359C25.8238 20.1894 26.5152 18.5987 26.5152 16.8486H24.5152ZM20 12.3335C22.4937 12.3335 24.5152 14.355 24.5152 16.8486H26.5152C26.5152 13.2504 23.5982 10.3335 20 10.3335V12.3335ZM15.4849 16.8486C15.4849 14.355 17.5064 12.3335 20 12.3335V10.3335C16.4018 10.3335 13.4849 13.2504 13.4849 16.8486H15.4849ZM16.7416 19.9743C15.9623 19.1621 15.4849 18.0622 15.4849 16.8486H13.4849C13.4849 18.5987 14.1762 20.1894 15.2986 21.359L16.7416 19.9743ZM16.0201 21.6667H23.9799V19.6667H16.0201V21.6667Z" fill="currentColor"/><rect x="18" y="14.6665" width="4" height="2.66667" fill="currentColor" fill-opacity="0.4"/></svg>';
const ICON_HOME_LOAD = '<svg viewBox="0 0 36 36" fill="none"><path d="M10.9175 13.3486V27.2322H20.48M25.0842 13.3486V15.4312" stroke="currentColor" stroke-width="2"/><path d="M28.625 16.1249L18 7.10059L7.375 16.1249" stroke="currentColor" stroke-width="2"/><rect x="17.4397" y="13.8779" width="1.11842" height="1.11842" stroke="currentColor" stroke-width="2"/><path d="M25.717 22.6178C26.3321 22.012 26.9472 21.0531 26.9472 20.0671C26.9472 18.4646 25.5702 17.1655 23.8716 17.1655C22.1729 17.1655 20.7959 18.4646 20.7959 20.0671C20.7959 21.0531 21.411 22.012 22.0262 22.6178C22.6413 23.2237 22.6413 24.4353 22.6413 24.4353H25.1018C25.1018 24.4353 25.1018 23.2237 25.717 22.6178Z" stroke="currentColor" stroke-width="2"/><path d="M21.9141 27.231H25.8285" stroke="currentColor" stroke-width="2"/></svg>';
const ICON_PRODUCTION = '<svg viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="8" fill="var(--ds-tile)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M20.6204 28.5835H11.7174C11.3311 28.5835 11 28.2357 11 27.7855C11 27.6013 11.0552 27.4172 11.1656 27.2739L22.092 12.2957C22.3495 11.9478 22.791 11.9069 23.1037 12.1729C23.2692 12.3161 23.3612 12.5412 23.3612 12.7868V19.4165H32.2826C32.6689 19.4165 33 19.7643 33 20.2145C33 20.3987 32.9448 20.5828 32.8345 20.7261L21.8896 35.7043C21.6321 36.0522 21.1906 36.0931 20.8779 35.8271C20.7124 35.6839 20.6204 35.4588 20.6204 35.2132V28.5835Z" fill="var(--ds-tile-deep)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M17.7174 26.5835H26.6204V28.4931L30.8345 22.7261C30.9448 22.5828 31 22.3987 31 22.2145C31 21.7643 30.6689 21.4165 30.2826 21.4165H21.3612V19.5224L17.1656 25.2739C17.0552 25.4172 17 25.6013 17 25.7855C17 26.2357 17.3311 26.5835 17.7174 26.5835ZM23.3612 16.7808V19.4165H30.2826C31.937 19.4165 33 20.8307 33 22.2145C33 22.77 32.8391 23.3876 32.4389 23.9202L26.6204 31.883V33.2132C26.6204 33.4588 26.7124 33.6839 26.8779 33.8271C27.1906 34.0931 27.6321 34.0522 27.8896 33.7043L38.8345 18.7261C38.9448 18.5828 39 18.3987 39 18.2145C39 17.7643 38.6689 17.4165 38.2826 17.4165H29.3612V10.7868C29.3612 10.5412 29.2692 10.3161 29.1037 10.1729C28.791 9.9069 28.3495 9.94782 28.092 10.2957L23.3612 16.7808Z" fill="var(--ds-accent)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M18.6204 30.5835H9.71739C9.3311 30.5835 9 30.2357 9 29.7855C9 29.6013 9.05518 29.4172 9.16555 29.2739L20.092 14.2957C20.3495 13.9478 20.791 13.9069 21.1037 14.1729C21.2692 14.3161 21.3612 14.5412 21.3612 14.7868V21.4165H30.2826C30.6689 21.4165 31 21.7643 31 22.2145C31 22.3987 30.9448 22.5828 30.8345 22.7261L19.8896 37.7043C19.6321 38.0522 19.1906 38.0931 18.8779 37.8271C18.7124 37.6839 18.6204 37.4588 18.6204 37.2132V30.5835Z" fill="var(--ds-accent)"/></svg>';
const ICON_WEATHER = '<svg viewBox="0 0 32 32" width="34" height="34" fill="none"><circle cx="22" cy="10" r="5.2" fill="var(--sun)"/><path d="M9.5 25.5a5 5 0 0 1 .6-9.98A7 7 0 0 1 23.4 17a4.5 4.5 0 0 1-.4 8.5H9.5Z" fill="var(--cloud)"/></svg>';
return { ICON_BATTERY_TILE, ICON_GRID_LOAD, ICON_PV, ICON_GRID, ICON_INVERTER, ICON_HOME_LOAD, ICON_PRODUCTION, ICON_WEATHER };
})();

// ---- src/panels/flow.js
__m["src/panels/flow.js"] = (() => {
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

const { t } = __m["src/i18n.js"];
const { esc, stateNumber, power, toNumber } = __m["src/format.js"];
const { ICON_PV, ICON_GRID, ICON_INVERTER, ICON_HOME_LOAD, ICON_GRID_LOAD } = __m["src/icons.js"];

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

function flowMarkup(card) {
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
function flowValues(hass, e) {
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
function flowDetails(hass, e) {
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
function temperature(hass, id, low, high) {
  if (!present(hass, id)) return null;
  const s = hass.states[id];
  const v = toNumber(s.state);
  if (v === null) return { text: "--", level: "" };
  const unit = s.attributes.unit_of_measurement || "°C";
  const celsius = unit === "°F" ? ((v - 32) * 5) / 9 : v;
  const level = celsius >= high ? "hot" : celsius < low ? "cold" : "";
  return { text: `${Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1)} ${unit}`, level };
}

function updateFlow(card) {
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
function fitFlow(card) {
  const wrap = card.$("flowWrap");
  const stage = wrap && wrap.querySelector(".dsc-stage");
  if (!stage || !wrap.clientWidth) return;
  const s = Math.max(0.5, Math.min(1.4, wrap.clientWidth / (W + 4)));
  stage.style.transform = `scale(${s.toFixed(3)})`;
  wrap.style.height = `${Math.round(H * s + 4)}px`;
}

function bindFlow(card) {
  const inverter = card.root.querySelector('[data-node="inverter"]');
  if (!inverter || !card.config.settings_path) return;
  inverter.title = t("flow.settings");
  inverter.addEventListener("click", () => card.navigate(card.config.settings_path));
}
return { flowMarkup, flowValues, flowDetails, temperature, updateFlow, fitFlow, bindFlow };
})();

// ---- src/data/cells.js
__m["src/data/cells.js"] = (() => {
// The battery's cells, from the BMS: each cell's voltage, the spread between
// the highest and the lowest (delta), and the charge cycles.
//
// The cell sensors are the ones configured, or else found by their names:
// BMS integrations (JK, Daly, Seplos and others) call them …cell_voltage_1,
// …cell_1_voltage and the like. The delta and the cycles are looked for next
// to them, and the delta is worked out from the cells when there is no sensor.

const { toNumber } = __m["src/format.js"];

const CELL = /^(sensor\.[a-z0-9_]*?)_?cell_?(?:voltage_?)?(\d{1,2})(?:_voltage)?$/;
const DELTA = /(delta|diff|difference).*(voltage|cell)|cell.*(delta|diff)/;
// "charging_cycles", "cycle_count"; not "cycle_capacity".
const CYCLES = /cycles?(_count|_number)?$/;

/** Each cell group's sensors: { prefix: [[index, entity_id]] }. */
function cellGroups(hass) {
  const groups = {};
  for (const [id, s] of Object.entries(hass.states)) {
    const m = CELL.exec(id);
    if (!m) continue;
    // Only voltages: "cell" alone could be a phone's signal or anything else.
    const unit = s.attributes.unit_of_measurement;
    if (unit !== "V" && unit !== "mV") continue;
    (groups[m[1]] = groups[m[1]] || []).push([Number(m[2]), id]);
  }
  return groups;
}

/** The cells, delta and cycles sensors: configured ones first, else found ones. */
function cellEntities(hass, configured = {}) {
  const own = (configured.cells || []).filter(Boolean);
  let cells = own;
  let prefix = "";
  if (!cells.length) {
    const groups = Object.entries(cellGroups(hass)).sort((a, b) => b[1].length - a[1].length);
    if (groups.length && groups[0][1].length >= 2) {
      prefix = groups[0][0];
      cells = groups[0][1].sort((a, b) => a[0] - b[0]).map(([, id]) => id);
    }
  }
  const near = (pattern) => {
    if (!prefix) return "";
    const base = prefix.replace(/_$/, "");
    return Object.keys(hass.states).find((id) => id.startsWith(base) && pattern.test(id.slice(base.length)) && !CELL.test(id)) || "";
  };
  return {
    cells,
    delta: configured.delta || near(DELTA),
    cycles: configured.cycles || near(CYCLES),
  };
}

/** A voltage in volts, whether the sensor reports V or mV. */
function volts(hass, id) {
  const s = hass.states[id];
  const v = s ? toNumber(s.state) : null;
  if (v === null) return null;
  return s.attributes.unit_of_measurement === "mV" ? v / 1000 : v;
}

/**
 * The cells' readings: [{ n, v }] in volts, which are the highest and the
 * lowest, the delta in mV, and the cycles. Null without cell sensors.
 */
function readCells(hass, configured) {
  const entities = cellEntities(hass, configured);
  if (!entities.cells.length) return null;
  const cells = entities.cells.map((id, i) => ({ n: i + 1, id, v: volts(hass, id) }));
  const known = cells.filter((c) => c.v !== null);
  const max = known.length ? Math.max(...known.map((c) => c.v)) : null;
  const min = known.length ? Math.min(...known.map((c) => c.v)) : null;
  let delta = null;
  if (entities.delta && hass.states[entities.delta]) {
    const s = hass.states[entities.delta];
    const v = toNumber(s.state);
    if (v !== null) delta = s.attributes.unit_of_measurement === "mV" ? v : v * 1000;
  }
  if (delta === null && known.length >= 2) delta = (max - min) * 1000;
  const cycles = entities.cycles && hass.states[entities.cycles] ? toNumber(hass.states[entities.cycles].state) : null;
  return {
    cells,
    max,
    min,
    // The highest and the lowest are marked only when they differ.
    maxN: known.length >= 2 && max !== min ? known.find((c) => c.v === max).n : null,
    minN: known.length >= 2 && max !== min ? known.find((c) => c.v === min).n : null,
    delta,
    cycles,
  };
}

/** How the spread reads: fine under 20 mV, watch under 50, too wide above. */
const deltaLevel = (mv) => (mv === null ? "" : mv < 20 ? "ok" : mv < 50 ? "warn" : "bad");
return { cellEntities, readCells, deltaLevel };
})();

// ---- src/panels/summary.js
__m["src/panels/summary.js"] = (() => {
// The summary tiles: production today against its forecast, the battery's
// cells, and the weather.
//
// The forecast is a sensor of today's expected production: the one set in
// the configuration, or else Forecast.Solar's or Solcast's if Home Assistant
// has one. Without a forecast the tile shows production alone. The battery
// block shows when there are cell sensors (data/cells.js).

const { t } = __m["src/i18n.js"];
const { esc, stateNumber } = __m["src/format.js"];
const { ICON_PRODUCTION, ICON_WEATHER, ICON_BATTERY_TILE } = __m["src/icons.js"];
const { readCells, deltaLevel } = __m["src/data/cells.js"];

/** Forecast sensors of the common integrations, tried in turn. */
const FORECASTS = [
  "sensor.energy_production_today", // Forecast.Solar
  "sensor.solcast_pv_forecast_forecast_today", // Solcast
];

function summaryMarkup() {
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
function weatherEntity(hass, configured) {
  if (configured) return configured;
  return Object.keys(hass.states).find((id) => id.startsWith("weather.")) || "";
}

/** The configured forecast sensor, or else a known one that Home Assistant has. */
function forecastEntity(hass, configured) {
  if (configured) return configured;
  return FORECASTS.find((id) => hass.states[id]) || "";
}

/** An energy sensor in kWh, whatever unit it reports in. */
function kilowattHours(hass, id) {
  const v = stateNumber(hass, id);
  if (v === null) return null;
  const unit = hass.states[id].attributes.unit_of_measurement;
  return unit === "Wh" ? v / 1000 : unit === "MWh" ? v * 1000 : v;
}

function updateSummary(card) {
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
  if (deltaBox) deltaBox.dataset.level = deltaLevel(data.delta);
  const cyclesBox = card.$("cellsCyclesBox");
  if (cyclesBox) cyclesBox.hidden = data.cycles === null;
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
      return `<div class="dsc-cell${mark}${c.v === null ? " none" : ""}" title="${esc(title)}"><i style="height:${fill.toFixed(0)}%"></i><b class="dsc-num">${c.v === null ? "--" : c.v.toFixed(digits)}</b></div>`;
    })
    .join("");
  const box = card.$("cells");
  if (!box) return;
  box.style.gridTemplateColumns = `repeat(${n}, minmax(0, 1fr))`;
  if (box.innerHTML !== html) box.innerHTML = html;
}
return { summaryMarkup, weatherEntity, forecastEntity, kilowattHours, updateSummary };
})();

// ---- src/panels/ha-pickers.js
__m["src/panels/ha-pickers.js"] = (() => {
// Home Assistant's own pickers for the card's dates, behind buttons in the
// card's style: Home Assistant's dropdown menu (ha-dropdown) for a month or a
// year, its calendar dialog (ha-date-input's) for a day. Their own fields are
// tall grey form fields that do not suit the card, so only the menu and the
// dialog are used.
//
// Home Assistant loads these on demand; until they are there, and on a
// version without them, plain browser controls stand in.

const { esc } = __m["src/format.js"];
const { language } = __m["src/i18n.js"];

const CARET = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>';
const CALENDAR =
  '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M19 19H5V8h14m-3-7v2H8V1H6v2H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1m-1 11h-5v5h5v-5z"/></svg>';

let datePicker = null;

/**
 * Load ha-date-input. A dashboard has it only after something used it, so an
 * input_datetime entity row is made, which imports it (no entity is needed).
 */
function loadDatePicker() {
  if (customElements.get("ha-date-input")) return Promise.resolve(true);
  if (!datePicker) {
    datePicker = (async () => {
      try {
        const helpers = await (window.loadCardHelpers && window.loadCardHelpers());
        if (helpers && helpers.createRowElement) helpers.createRowElement({ entity: "input_datetime.deye_station_card" });
        await Promise.race([customElements.whenDefined("ha-date-input"), new Promise((r) => setTimeout(r, 10000))]);
      } catch (err) {
        console.warn("[deye-station-card] date picker", err);
      }
      return Boolean(customElements.get("ha-date-input"));
    })();
  }
  return datePicker;
}

/** Whether Home Assistant's dropdown menu is there. */
const haDropdownReady = () => Boolean(customElements.get("ha-dropdown") && customElements.get("ha-dropdown-item"));

/**
 * A dropdown of choices [{ value, label }] in `box`, behind a button in the
 * card's style. `chosen(value)` is called with the picked value.
 */
function mountSelect(box, options, value, chosen, label) {
  if (!box) return;
  const current = options.find((o) => o.value === value);
  const values = JSON.stringify(options) + value;
  if (haDropdownReady()) {
    let menu = box.querySelector("ha-dropdown");
    if (!menu) {
      box.innerHTML = "";
      menu = document.createElement("ha-dropdown");
      menu.placement = "bottom-start";
      menu.innerHTML = `<button type="button" slot="trigger" class="dsc-dinp dsc-trigger"><span></span>${CARET}</button>`;
      menu.addEventListener("wa-select", (ev) => {
        ev.stopPropagation();
        const item = ev.detail && ev.detail.item;
        if (item) menu._chosen(String(item.value));
      });
      box.append(menu);
    }
    menu._chosen = chosen;
    const trigger = menu.querySelector("[slot=trigger]");
    trigger.querySelector("span").textContent = current ? current.label : value;
    trigger.title = label;
    trigger.setAttribute("aria-label", label);
    if (menu._values !== values) {
      menu._values = values;
      for (const old of menu.querySelectorAll("ha-dropdown-item")) old.remove();
      for (const o of options) {
        const item = document.createElement("ha-dropdown-item");
        item.value = o.value;
        item.selected = o.value === value;
        item.textContent = o.label;
        menu.append(item);
      }
    }
    return;
  }
  let select = box.querySelector("select");
  if (!select) {
    box.innerHTML = "";
    select = document.createElement("select");
    select.className = "dsc-dinp";
    select.addEventListener("change", () => select._chosen(select.value));
    box.append(select);
  }
  select._chosen = chosen;
  if (select._values !== values) {
    select._values = values;
    select.innerHTML = options.map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("");
  }
  select.value = value;
  select.title = label;
}

/** "30 лист. 2026 р." in the user's language. */
function dayLabel(value) {
  const [y, m, d] = value.split("-").map(Number);
  try {
    return new Intl.DateTimeFormat(language(), { day: "numeric", month: "short", year: "numeric" }).format(new Date(y, m - 1, d));
  } catch {
    return value;
  }
}

/**
 * A day picker in `box`: a button in the card's style that opens Home
 * Assistant's calendar dialog, or a plain date field. Dates are "YYYY-MM-DD".
 */
function mountDate(box, hass, value, max, chosen, label) {
  if (!box) return;
  if (customElements.get("ha-date-input") && hass) {
    let input = box.querySelector("ha-date-input");
    let trigger = box.querySelector(".dsc-trigger");
    if (!input) {
      box.innerHTML = `<button type="button" class="dsc-dinp dsc-trigger">${CALENDAR}<span></span></button>`;
      trigger = box.querySelector(".dsc-trigger");
      // The calendar belongs to ha-date-input; its own field stays hidden
      // and a click on the card's button is passed on to it.
      input = document.createElement("ha-date-input");
      input.hidden = true;
      input.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        if (ev.detail.value) input._chosen(String(ev.detail.value).split("T")[0]);
      });
      box.append(input);
      trigger.addEventListener("click", () => {
        const field = input.shadowRoot && input.shadowRoot.querySelector("ha-input");
        if (field) field.click();
      });
    }
    input._chosen = chosen;
    input.locale = hass.locale;
    input.max = max;
    input.min = "2000-01-01";
    if (input.value !== value) input.value = value;
    trigger.querySelector("span").textContent = dayLabel(value);
    trigger.title = label;
    trigger.setAttribute("aria-label", label);
    return;
  }
  let input = box.querySelector("input");
  if (!input) {
    box.innerHTML = "";
    input = document.createElement("input");
    input.type = "date";
    input.className = "dsc-dinp";
    input.addEventListener("change", () => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(input.value)) input._chosen(input.value);
    });
    box.append(input);
  }
  input._chosen = chosen;
  input.max = max;
  input.title = label;
  if (input.getRootNode().activeElement !== input) input.value = value;
}
return { loadDatePicker, haDropdownReady, mountSelect, mountDate };
})();

// ---- src/panels/period.js
__m["src/panels/period.js"] = (() => {
// The period control shared by the rings and the history chart: a month by
// day, a year by month or the whole lifetime, with arrows and Home
// Assistant's dropdown (ha-select) to pick the month or the year.

const { t, language } = __m["src/i18n.js"];
const { pad } = __m["src/format.js"];
const { mountSelect } = __m["src/panels/ha-pickers.js"];

const PERIOD_MODES = ["month", "year", "lifetime"];

/** How far back the dropdown goes; the arrows go further. */
const MONTHS_BACK = 60;
const FIRST_YEAR = 2000;

/** A fresh period: this month. */
function newPeriod() {
  return { mode: "month", date: new Date(), year: new Date().getFullYear() };
}

/** The segmented switch, the arrows and the picker's place; `name` keys their elements. */
function periodMarkup(name, period) {
  const seg = PERIOD_MODES.map(
    (mode) => `<button type="button" data-mode="${mode}"${mode === period.mode ? ' class="on"' : ""}>${t(`period.${mode}`)}</button>`
  ).join("");
  return `<span class="dsc-seg" data-k="${name}Seg">${seg}</span>
    <span class="dsc-dnav">
      <button type="button" class="dsc-chev" data-k="${name}Prev" aria-label="${t("period.previous")}">‹</button>
      <span class="dsc-pick" data-k="${name}Pick"></span>
      <button type="button" class="dsc-chev" data-k="${name}Next" aria-label="${t("period.next")}">›</button>
    </span>`;
}

/** Whether the period shows the present, so the next arrow has nowhere to go. */
function isCurrent(period, now = new Date()) {
  if (period.mode === "lifetime") return period.year >= now.getFullYear();
  if (period.mode === "year") return period.date.getFullYear() >= now.getFullYear();
  return period.date.getFullYear() * 12 + period.date.getMonth() >= now.getFullYear() * 12 + now.getMonth();
}

/** Move by n months, years or (for the lifetime) last years; never past now. */
function shiftPeriod(period, n, now = new Date()) {
  if (period.mode === "lifetime") {
    period.year = Math.max(FIRST_YEAR, Math.min(now.getFullYear(), period.year + n));
    return;
  }
  const d = new Date(period.date.getFullYear(), period.date.getMonth(), 1);
  if (period.mode === "month") d.setMonth(d.getMonth() + n);
  else d.setFullYear(d.getFullYear() + n);
  period.date = d.getTime() > now.getTime() ? new Date(now) : d;
}

/** The period's value in the dropdown: "2026-11" for a month, "2026" for a year. */
function periodValue(period) {
  if (period.mode === "month") return `${period.date.getFullYear()}-${pad(period.date.getMonth() + 1)}`;
  return String(period.mode === "lifetime" ? period.year : period.date.getFullYear());
}

/** Take a value from the dropdown; false when it is not one. */
function pickPeriod(period, value, now = new Date()) {
  const v = String(value || "").trim();
  if (period.mode === "month") {
    const m = /^(\d{4})-(\d{2})$/.exec(v);
    if (!m) return false;
    period.date = new Date(Number(m[1]), Number(m[2]) - 1, 1);
    return true;
  }
  if (!/^\d{4}$/.test(v)) return false;
  const year = Math.max(FIRST_YEAR, Math.min(now.getFullYear(), Number(v)));
  if (period.mode === "lifetime") period.year = year;
  else period.date = new Date(year, 0, 1);
  return true;
}

const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** The dropdown's choices for the mode, newest first; the chosen one is always there. */
function periodOptions(period, now = new Date()) {
  const options = [];
  if (period.mode === "month") {
    let format;
    try {
      format = new Intl.DateTimeFormat(language(), { month: "long", year: "numeric" });
    } catch {
      format = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });
    }
    const chosen = periodValue(period);
    for (let i = 0; i < MONTHS_BACK; i += 1) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      options.push({ value: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, label: capital(format.format(d)) });
    }
    if (!options.some((o) => o.value === chosen)) options.push({ value: chosen, label: capital(format.format(period.date)) });
    return options;
  }
  for (let y = now.getFullYear(); y >= FIRST_YEAR; y -= 1) {
    options.push({ value: String(y), label: period.mode === "lifetime" ? t("period.until", { year: y }) : String(y) });
  }
  return options;
}

/** What to call when a period changes, set by bindPeriod. */
const handlers = new WeakMap();

/** Show the period: the switch, the arrows and the dropdown. */
function syncPeriod(root, name, period) {
  const changed = handlers.get(period) || (() => {});
  const next = root.querySelector(`[data-k="${name}Next"]`);
  if (next) next.disabled = isCurrent(period);
  for (const b of root.querySelectorAll(`[data-k="${name}Seg"] button`)) b.classList.toggle("on", b.dataset.mode === period.mode);
  const label = t(period.mode === "month" ? "period.pick_month" : period.mode === "year" ? "period.pick_year" : "period.pick_last_year");
  mountSelect(
    root.querySelector(`[data-k="${name}Pick"]`),
    periodOptions(period),
    periodValue(period),
    (value) => {
      if (pickPeriod(period, value)) changed();
    },
    label
  );
}

/** Wire the switch and the arrows; `changed` is called after every change. */
function bindPeriod(root, name, period, changed) {
  handlers.set(period, changed);
  for (const b of root.querySelectorAll(`[data-k="${name}Seg"] button`)) {
    b.addEventListener("click", () => {
      period.mode = b.dataset.mode;
      changed();
    });
  }
  root.querySelector(`[data-k="${name}Prev"]`)?.addEventListener("click", () => {
    shiftPeriod(period, -1);
    changed();
  });
  root.querySelector(`[data-k="${name}Next"]`)?.addEventListener("click", () => {
    shiftPeriod(period, 1);
    changed();
  });
  syncPeriod(root, name, period);
}
return { PERIOD_MODES, newPeriod, periodMarkup, isCurrent, shiftPeriod, periodValue, pickPeriod, periodOptions, syncPeriod, bindPeriod };
})();

// ---- src/panels/rings.js
__m["src/panels/rings.js"] = (() => {
// The self-consumption rings: where the load's energy came from, and where
// the production went, over a month, a year or the station's life.

const { t } = __m["src/i18n.js"];
const { esc } = __m["src/format.js"];
const { periodMarkup, bindPeriod, syncPeriod } = __m["src/panels/period.js"];

function ringsMarkup(card) {
  const ring = (k) => `<svg width="108" height="108" viewBox="0 0 108 108" data-k="${k}"></svg>`;
  return `<div class="dsc-pt">${t("rings.title")}<span class="q" title="${esc(t("rings.hint"))}">?</span><span class="sp"></span>
    ${periodMarkup("rings", card.view.rings)}</div>
  <div class="dsc-rings">
    <div class="dsc-ring"><div class="dsc-rside" data-k="ring1Left"></div>${ring("ring1")}<div class="dsc-rside r" data-k="ring1Right"></div></div>
    <div class="dsc-ring"><div class="dsc-rside" data-k="ring2Left"></div>${ring("ring2")}<div class="dsc-rside r" data-k="ring2Right"></div></div>
  </div>`;
}

function bindRings(card) {
  bindPeriod(card.root, "rings", card.view.rings, () => {
    syncPeriod(card.root, "rings", card.view.rings);
    card.reload("rings");
  });
}

function drawRings(card) {
  syncPeriod(card.root, "rings", card.view.rings);
  const a = card.data.rings;
  if (!a) return;
  const sources = [
    { name: t("rings.from_production"), value: a.fromProduction, color: "#2FC269" },
    { name: t("rings.from_battery"), value: a.fromDischarge, color: "#67C2FE" },
    { name: t("rings.from_grid"), value: a.fromGrid, color: "#8874FF" },
  ];
  const uses = [
    { name: t("rings.consumed"), value: a.fromProduction, color: "#F2B518" },
    { name: t("rings.to_battery"), value: a.toBattery, color: "#2F6CE0" },
    { name: t("rings.to_grid"), value: a.toGrid, color: "#FD9588" },
  ];
  ring(card.$("ring1"), sources, t("rings.load"), a.load);
  sides(card.$("ring1Left"), card.$("ring1Right"), sources, a.load);
  ring(card.$("ring2"), uses, t("rings.production"), a.production);
  sides(card.$("ring2Left"), card.$("ring2Right"), uses, a.production);
}

function ring(el, segments, label, total) {
  if (!el) return;
  const R = 42;
  const C = 2 * Math.PI * R;
  const sum = segments.reduce((acc, s) => acc + s.value, 0);
  let offset = 0;
  let out = sum <= 0 ? `<circle r="${R}" cx="54" cy="54" fill="none" stroke="var(--bd)" stroke-width="15"/>` : "";
  for (const s of segments) {
    if (s.value <= 0) continue;
    const len = (s.value / sum) * C;
    out += `<circle r="${R}" cx="54" cy="54" fill="none" stroke="${s.color}" stroke-width="15" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 54 54)"><title>${esc(s.name)}: ${s.value.toFixed(2)} kWh</title></circle>`;
    offset += len;
  }
  // A long label is squeezed to fit inside the ring.
  const fit = label.length > 12 ? ' textLength="60" lengthAdjust="spacingAndGlyphs"' : "";
  el.innerHTML = `${out}<text x="54" y="47" text-anchor="middle" fill="var(--tx2)" font-size="9"${fit}>${esc(label)}</text><text x="54" y="61" text-anchor="middle" fill="var(--tx)" font-size="13" font-weight="700">${total.toFixed(1)}</text><text x="54" y="72" text-anchor="middle" fill="var(--tx3)" font-size="8.5">kWh</text>`;
}

/** Each segment's share beside the ring, on the side where its arc's middle is. */
function sides(left, right, segments, total) {
  const L = [];
  const R = [];
  let acc = 0;
  for (const s of segments) {
    if (s.value <= 0) continue;
    const middle = (acc + s.value / 2) / (total || 1);
    acc += s.value;
    const pct = Math.round((s.value / (total || 1)) * 100);
    if (!pct) continue; // shares that round to 0 % are not labelled, as on DeyeCloud
    (Math.cos(middle * 2 * Math.PI - Math.PI / 2) > 0 ? R : L).push({ ...s, pct });
  }
  const html = (list) =>
    list
      .map((s) => `<div class="dsc-rpct" style="color:${s.color}">${s.pct}%</div><div class="dsc-rkv">${s.value.toFixed(2)}</div><div class="dsc-rlbl">${esc(s.name)}</div>`)
      .join("");
  if (left) left.innerHTML = html(L);
  if (right) right.innerHTML = html(R);
}
return { ringsMarkup, bindRings, drawRings };
})();

// ---- src/panels/profile.js
__m["src/panels/profile.js"] = (() => {
// The power profile of a day: power lines in kW on the left axis, the
// battery's charge in % on the right one.

const { t } = __m["src/i18n.js"];
const { esc, pad, ymd } = __m["src/format.js"];
const { resample } = __m["src/data/history.js"];
const { mountDate } = __m["src/panels/ha-pickers.js"];

const HEIGHT = 246;
const MARGIN = { left: 44, right: 40, top: 8, bottom: 26 };
const DAY = 864e5;

function profileMarkup(card) {
  const legend = card.config.profile
    .map(
      (s, i) =>
        `<button type="button" class="dsc-lgi${card.hiddenSeries.profile.has(i) ? " off" : ""}" data-series="${i}"><i class="dsc-lgd" style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "profile"))}</button>`
    )
    .join("");
  return `<div class="dsc-pt">${t("profile.title")}<span class="sp"></span>
    <span class="dsc-dnav">
      <button type="button" class="dsc-chev" data-k="dayPrev" aria-label="${t("period.previous")}">‹</button>
      <span class="dsc-pick" data-k="dayPick"></span>
      <button type="button" class="dsc-chev" data-k="dayNext" aria-label="${t("period.next")}">›</button>
    </span></div>
  <div class="dsc-lg">${legend}</div>
  <div class="dsc-chart" data-k="profileChart"><div class="dsc-tip" data-k="profileTip"></div></div>`;
}

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** The lines to draw: hidden ones left out, power in kW, resampled. */
function lines(card) {
  const day = dayStart(card.view.day);
  const now = Date.now();
  const until = now >= day && now < day + DAY ? now : day + DAY;
  return card.config.profile
    .map((s, i) => ({ s, i }))
    .filter(({ i }) => !card.hiddenSeries.profile.has(i))
    .map(({ s, i }) => {
      const percent = s.unit === "%";
      const raw = (card.data.profile[s.entity] || []).map((p) => ({ t: p.t, v: percent ? p.v : p.v / 1000 }));
      return { i, color: s.color, percent, points: resample(raw, !percent, until).filter((p) => p.t >= day && p.t <= day + DAY) };
    })
    .filter((line) => line.points.length);
}

function drawProfile(card) {
  const box = card.$("profileChart");
  syncDay(card);
  const next = card.$("dayNext");
  if (next) next.disabled = ymd(card.view.day) >= ymd(new Date());
  if (!box) return;
  const W = box.clientWidth || 620;
  const H = HEIGHT;
  const { left: ml, right: mr, top: mt, bottom: mb } = MARGIN;
  const d0 = dayStart(card.view.day);
  const series = lines(card);
  const X = (time) => ml + ((time - d0) / DAY) * (W - ml - mr);
  const kw = series.filter((l) => !l.percent).flatMap((l) => l.points.map((p) => Math.abs(p.v)));
  const kmax = Math.max(0.6, ...kw) * 1.15;
  const Y = (v) => mt + (1 - (v + kmax) / (2 * kmax)) * (H - mt - mb);
  // The % axis runs to 110, so a full battery does not lie on the top edge.
  const YP = (v) => mt + (1 - v / 110) * (H - mt - mb);
  const hasPercent = series.some((l) => l.percent);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for (let h = 0; h <= 24; h += 3) {
    const x = ml + (h / 24) * (W - ml - mr);
    svg += `<line x1="${x}" y1="${mt}" x2="${x}" y2="${H - mb}" stroke="var(--bd)"/>`;
    svg += `<text x="${x}" y="${H - mb + 15}" fill="var(--tx3)" font-size="10.5" text-anchor="middle">${pad(h % 24)}:00</text>`;
  }
  for (let i = 0; i <= 4; i += 1) {
    const v = -kmax + (2 * kmax * i) / 4;
    const y = Y(v);
    svg += `<line x1="${ml}" y1="${y}" x2="${W - mr}" y2="${y}" stroke="var(--bd)"/>`;
    svg += `<text x="${ml - 6}" y="${y + 3.5}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1)}</text>`;
  }
  svg += `<text x="${ml - 6}" y="${mt}" fill="var(--tx3)" font-size="10" text-anchor="end">kW</text>`;
  if (hasPercent) {
    for (let p = 0; p <= 100; p += 25) svg += `<text x="${W - mr + 6}" y="${(YP(p) + 3.5).toFixed(1)}" fill="var(--tx3)" font-size="10.5">${p}</text>`;
    svg += `<text x="${W - mr + 6}" y="${mt}" fill="var(--tx3)" font-size="10">%</text>`;
  }
  for (const line of series) {
    const y = (v) => (line.percent ? YP(v) : Y(v));
    let d = "";
    let last = null;
    for (const p of line.points) {
      // A gap in the data over half an hour starts a new line.
      d += `${last !== null && p.t - last <= 30 * 6e4 ? " L " : " M "}${X(p.t).toFixed(1)},${y(p.v).toFixed(1)}`;
      last = p.t;
    }
    svg += `<path d="${d}" fill="none" stroke="${esc(line.color)}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const end = line.points[line.points.length - 1];
    svg += `<circle cx="${X(end.t)}" cy="${y(end.v)}" r="2.6" fill="${esc(line.color)}"/>`;
  }
  if (!series.length) {
    svg += `<text x="${W / 2}" y="${H / 2}" fill="var(--tx3)" font-size="12" text-anchor="middle">${t("chart.no_data")}</text>`;
  }
  svg += "</svg>";
  box.querySelector("svg")?.remove();
  box.insertAdjacentHTML("afterbegin", svg);
}

function bindProfile(card) {
  for (const el of card.root.querySelectorAll(".dsc-lgi[data-series]")) {
    el.addEventListener("click", () => {
      const i = Number(el.dataset.series);
      if (card.hiddenSeries.profile.has(i)) card.hiddenSeries.profile.delete(i);
      else card.hiddenSeries.profile.add(i);
      el.classList.toggle("off", card.hiddenSeries.profile.has(i));
      drawProfile(card);
    });
  }
  const shift = (n) => {
    const d = new Date(card.view.day);
    d.setDate(d.getDate() + n);
    if (dayStart(d) > Date.now()) return;
    card.pickDay(d);
  };
  card.$("dayPrev")?.addEventListener("click", () => shift(-1));
  card.$("dayNext")?.addEventListener("click", () => shift(1));
  syncDay(card);
  bindTooltip(card);
}

/** The day in Home Assistant's date picker (or the browser's). */
function syncDay(card) {
  mountDate(
    card.$("dayPick"),
    card.hass,
    ymd(card.view.day),
    ymd(new Date()),
    (value) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
      if (!m) return;
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      if (dayStart(d) > Date.now() || ymd(d) === ymd(card.view.day)) return;
      card.pickDay(d);
    },
    t("period.pick_day")
  );
}

function bindTooltip(card) {
  const chart = card.$("profileChart");
  const tip = card.$("profileTip");
  if (!chart || !tip) return;
  chart.addEventListener("mousemove", (ev) => {
    const rect = chart.getBoundingClientRect();
    const d0 = dayStart(card.view.day);
    const time = d0 + ((ev.clientX - rect.left - MARGIN.left) / (rect.width - MARGIN.left - MARGIN.right)) * DAY;
    if (time < d0 || time > d0 + DAY) {
      tip.classList.remove("on");
      return;
    }
    const at = new Date(time);
    let html = `<b>${pad(at.getHours())}:${pad(at.getMinutes())}</b>`;
    let any = false;
    card.config.profile.forEach((s, i) => {
      if (card.hiddenSeries.profile.has(i)) return;
      const points = card.data.profile[s.entity] || [];
      let best = null;
      for (const p of points) if (!best || Math.abs(p.t - time) < Math.abs(best.t - time)) best = p;
      if (!best || Math.abs(best.t - time) >= 30 * 6e4) return;
      any = true;
      const value = s.unit === "%" ? `${best.v.toFixed(0)}%` : `${(best.v / 1000).toFixed(2)} kW`;
      html += `<br><i style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "profile"))}: <b>${value}</b>`;
    });
    if (!any) {
      tip.classList.remove("on");
      return;
    }
    tip.innerHTML = html;
    tip.classList.add("on");
    tip.style.left = `${Math.min(rect.width - tip.offsetWidth - 6, Math.max(4, ev.clientX - rect.left + 14))}px`;
    tip.style.top = "10px";
  });
  chart.addEventListener("mouseleave", () => tip.classList.remove("on"));
}
return { profileMarkup, drawProfile, bindProfile, syncDay };
})();

// ---- src/panels/history-chart.js
__m["src/panels/history-chart.js"] = (() => {
// "Production and consumption history": stacked bars per day, month or year,
// as on DeyeCloud. Sources (production, discharge, import) grow up from zero,
// consumers (load, charge, export) down; each group is stacked in the reverse
// of the legend's order, as Highcharts does on DeyeCloud.

const { t } = __m["src/i18n.js"];
const { esc, niceStep, pad, ymd } = __m["src/format.js"];
const { periodMarkup, bindPeriod, syncPeriod } = __m["src/panels/period.js"];

const HEIGHT = 300;
const TOP = 22;
const BOTTOM = 24;
const RIGHT = 6;

function historyMarkup(card) {
  const legend = card.config.history
    .map(
      (s, i) =>
        `<button type="button" class="dsc-lgi${card.hiddenSeries.history.has(i) ? " off" : ""}" data-bar="${i}"><i class="dsc-lgd sq" style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "history"))}</button>`
    )
    .join("");
  return `<div class="dsc-pt">${t("history.title")}<span class="sp"></span>
    ${periodMarkup("history", card.view.history)}</div>
  <div class="dsc-lg">${legend}</div>
  <div class="dsc-chart" data-k="historyChart"><div class="dsc-tip" data-k="historyTip"></div></div>`;
}

/** The bars to stack, each group in drawing order. */
function groups(card) {
  const up = [];
  const down = [];
  card.config.history.forEach((s, i) => {
    if (card.hiddenSeries.history.has(i)) return;
    const bar = { i, color: s.color, values: card.data.history.values[s.entity] || [] };
    (s.direction === "down" ? down : up).push(bar);
  });
  return { up: up.reverse(), down: down.reverse() };
}

function drawHistory(card) {
  syncPeriod(card.root, "history", card.view.history);
  const box = card.$("historyChart");
  const st = card.data.history;
  if (!box || !st) return;
  card.$("historyTip")?.classList.remove("on");
  const W = box.clientWidth || 520;
  const H = HEIGHT;
  const n = st.labels.length;
  const divisor = st.divisor || 1;
  if (!n) {
    card.historyGeometry = null;
    box.querySelector("svg")?.remove();
    box.insertAdjacentHTML(
      "afterbegin",
      `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><text x="${W / 2}" y="${H / 2}" fill="var(--tx3)" font-size="12" text-anchor="middle">${t("chart.no_data")}</text></svg>`
    );
    return;
  }
  const { up, down } = groups(card);
  let upMax = 0;
  let downMax = 0;
  for (let k = 0; k < n; k += 1) {
    upMax = Math.max(upMax, up.reduce((a, s) => a + (s.values[k] || 0), 0) / divisor);
    downMax = Math.max(downMax, down.reduce((a, s) => a + (s.values[k] || 0), 0) / divisor);
  }
  const step = niceStep((upMax + downMax) / 4 || 1);
  const top = Math.max(step, Math.ceil(upMax / step) * step);
  const bottom = -Math.max(step, Math.ceil(downMax / step) * step);
  const ticks = [];
  for (let v = bottom; v <= top + step / 2; v += step) ticks.push(Math.round(v * 1000) / 1000);
  const ml = 18 + Math.max(5, ...ticks.map((v) => v.toFixed(2).length)) * 6.1;
  const plotW = Math.max(40, W - ml - RIGHT);
  const plotH = H - TOP - BOTTOM;
  const Y = (v) => TOP + ((top - v) / (top - bottom)) * plotH;
  const column = plotW / n;
  const bw = Math.max(2, Math.min(column * 0.5, 15));
  card.historyGeometry = { left: ml, column, n };
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for (const v of ticks) {
    const y = Y(v).toFixed(1);
    svg += `<line x1="${ml}" y1="${y}" x2="${W - RIGHT}" y2="${y}" stroke="var(--bd)"/>`;
    svg += `<text x="${(ml - 7).toFixed(1)}" y="${(Number(y) + 3.5).toFixed(1)}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${v.toFixed(2)}</text>`;
  }
  svg += `<text x="${(ml - 7).toFixed(1)}" y="${TOP - 9}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${st.unit}</text>`;
  for (let k = 0; k < n; k += 1) {
    // DeyeCloud labels every other day of a month: 1, 3, 5…
    if (st.mode === "month" && n > 16 && k % 2) continue;
    svg += `<text x="${(ml + column * (k + 0.5)).toFixed(1)}" y="${H - BOTTOM + 15}" fill="var(--tx3)" font-size="10.5" text-anchor="middle">${st.labels[k]}</text>`;
  }
  for (let k = 0; k < n; k += 1) {
    const x = (ml + column * (k + 0.5) - bw / 2).toFixed(1);
    let acc = 0;
    for (const s of up) {
      const v = (s.values[k] || 0) / divisor;
      if (v <= 0) continue;
      const y1 = Y(acc);
      const y2 = Y(acc + v);
      svg += `<rect x="${x}" y="${y2.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.6, y1 - y2).toFixed(1)}" fill="${esc(s.color)}"/>`;
      acc += v;
    }
    acc = 0;
    for (const s of down) {
      const v = (s.values[k] || 0) / divisor;
      if (v <= 0) continue;
      const y1 = Y(-acc);
      const y2 = Y(-(acc + v));
      svg += `<rect x="${x}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.6, y2 - y1).toFixed(1)}" fill="${esc(s.color)}"/>`;
      acc += v;
    }
  }
  svg += `<line x1="${ml}" y1="${Y(0).toFixed(1)}" x2="${W - RIGHT}" y2="${Y(0).toFixed(1)}" stroke="var(--tx3)"/>`;
  svg += "</svg>";
  box.querySelector("svg")?.remove();
  box.insertAdjacentHTML("afterbegin", svg);
}

/** The column's heading in the tooltip. */
function columnTitle(card, k) {
  const st = card.data.history;
  const date = card.view.history.date;
  if (st.mode === "month") return ymd(new Date(date.getFullYear(), date.getMonth(), k + 1));
  if (st.mode === "year") return `${date.getFullYear()}-${pad(Number(st.labels[k]))}`;
  return st.labels[k];
}

function bindHistory(card) {
  for (const el of card.root.querySelectorAll(".dsc-lgi[data-bar]")) {
    el.addEventListener("click", () => {
      const i = Number(el.dataset.bar);
      if (card.hiddenSeries.history.has(i)) card.hiddenSeries.history.delete(i);
      else card.hiddenSeries.history.add(i);
      el.classList.toggle("off", card.hiddenSeries.history.has(i));
      drawHistory(card);
    });
  }
  bindPeriod(card.root, "history", card.view.history, () => {
    syncPeriod(card.root, "history", card.view.history);
    card.reload("history");
  });
  const chart = card.$("historyChart");
  const tip = card.$("historyTip");
  if (!chart || !tip) return;
  chart.addEventListener("mousemove", (ev) => {
    const g = card.historyGeometry;
    const st = card.data.history;
    if (!g || !st) return;
    const rect = chart.getBoundingClientRect();
    const k = Math.floor((ev.clientX - rect.left - g.left) / g.column);
    if (k < 0 || k >= g.n) {
      tip.classList.remove("on");
      return;
    }
    let html = `<b>${columnTitle(card, k)}</b>`;
    let any = false;
    card.config.history.forEach((s, i) => {
      if (card.hiddenSeries.history.has(i)) return;
      const v = (st.values[s.entity] || [])[k] || 0;
      if (v <= 0) return;
      any = true;
      html += `<br><i style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "history"))}: <b>${(v / (st.divisor || 1)).toFixed(2)} ${st.unit}</b>`;
    });
    if (!any) {
      tip.classList.remove("on");
      return;
    }
    tip.innerHTML = html;
    tip.classList.add("on");
    tip.style.left = `${Math.min(rect.width - tip.offsetWidth - 6, Math.max(4, ev.clientX - rect.left + 14))}px`;
    tip.style.top = "10px";
  });
  chart.addEventListener("mouseleave", () => tip.classList.remove("on"));
}
return { historyMarkup, drawHistory, bindHistory };
})();

// ---- src/dialogs/warnings.js
__m["src/dialogs/warnings.js"] = (() => {
// The inverter's warnings: the fault and alarm sensors of the Solarman
// integration, read live. The card tells the page about them too, for a
// warnings button elsewhere on a dashboard:
//   • the element's data-warn ("1" or "0") and data-warn-count attributes;
//   • a "deye-warn-state" event on window, detail { bad, count };
//   • the element's openWarnings() method opens this dialog.

const { t, has } = __m["src/i18n.js"];
const { esc } = __m["src/format.js"];

const healthy = (s) => !s || s.state === "OK" || s.state === "unknown" || s.state === "unavailable";
const listOf = (s) => (s && Array.isArray(s.attributes && s.attributes.value) ? s.attributes.value : []);

/** Whether anything is wrong, and how many warnings there are. */
function warningState(hass, entities) {
  const fault = entities.fault ? hass.states[entities.fault] : undefined;
  const alarm = entities.alarm ? hass.states[entities.alarm] : undefined;
  const count = listOf(fault).length + listOf(alarm).length;
  return { bad: !healthy(fault) || !healthy(alarm) || count > 0, count };
}

/** Publish the warning state when it changes. */
function publishWarnings(card) {
  const { bad, count } = warningState(card.hass, card.config.entities);
  const key = `${bad ? 1 : 0}:${count}`;
  if (card.warnKey === key) return;
  card.warnKey = key;
  card.dataset.warn = bad ? "1" : "0";
  card.dataset.warnCount = String(count);
  window.dispatchEvent(new CustomEvent("deye-warn-state", { detail: { bad, count } }));
}

/** A known warning in the user's language; others as the inverter reports them. */
const warningText = (text) => (has(`warning_text.${text}`) ? t(`warning_text.${text}`) : text);

function row(card, entityId, label) {
  const s = entityId ? card.hass.states[entityId] : undefined;
  if (!s || s.state === "unavailable" || s.state === "unknown") {
    return `<div class="wm-row"><div class="wm-l">${label}</div><div class="wm-v dim">${t("warnings.no_data")}</div></div>`;
  }
  const list = listOf(s);
  const text =
    s.state === "OK" && !list.length
      ? '<span class="ok">OK</span>'
      : (list.length ? list : [s.state]).map((x) => `<span class="err">${esc(warningText(x))}</span>`).join(", ");
  let since = "";
  if (s.last_changed) {
    const when = new Date(s.last_changed).toLocaleString(card.hass.locale?.language || undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    since = `<div class="wm-sub">${t("warnings.since", { time: esc(when) })}</div>`;
  }
  return `<div class="wm-row"><div class="wm-l">${label}${since}</div><div class="wm-v">${text}</div></div>`;
}

const body = (card) => row(card, card.config.entities.fault, t("warnings.fault")) + row(card, card.config.entities.alarm, t("warnings.alarm"));

function openWarnings(card) {
  if (card.warningsDialog) return;
  const dialog = document.createElement("dialog");
  dialog.className = "dsc-dlg";
  dialog.innerHTML = `<div class="dlg-h"><span>${t("warnings.title")}</span><span class="sp"></span><button type="button" class="dlg-x" title="${t("dialog.close")}">✕</button></div>
    <div class="dlg-body" data-k="warningsBody">${body(card)}</div><div class="dlg-f">${t("warnings.footer")}</div>`;
  card.root.append(dialog);
  card.warningsDialog = dialog;
  dialog.addEventListener("close", () => {
    dialog.remove();
    card.warningsDialog = null;
  });
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest(".dlg-x")) dialog.close();
  });
  dialog.showModal();
}

/** Keep an open dialog live. */
function updateWarnings(card) {
  publishWarnings(card);
  const target = card.warningsDialog && card.warningsDialog.querySelector('[data-k="warningsBody"]');
  if (target) target.innerHTML = body(card);
}
return { warningState, publishWarnings, openWarnings, updateWarnings };
})();

// ---- src/dialogs/outage-stats.js
__m["src/dialogs/outage-stats.js"] = (() => {
// Grid outage statistics for the last week or month: a bar per day with the
// hours off grid, and the totals. Opened by a click on the header's outages,
// by the element's openOutageStats() method, or by a text button elsewhere on
// the dashboard (outage.button_text).

const { t } = __m["src/i18n.js"];
const { esc, duration, plural, dayMonth } = __m["src/format.js"];
const { fetchOutages, outageDays } = __m["src/data/outages.js"];

/** The window shown: the last 7 or 31 days, today included. */
function range(mode) {
  const count = mode === "month" ? 31 : 7;
  const now = new Date();
  return { count, first: new Date(now.getFullYear(), now.getMonth(), now.getDate() - (count - 1)).getTime() };
}

function openOutageStats(card) {
  if (card.statsDialog) return;
  const dialog = document.createElement("dialog");
  dialog.className = "dsc-dlg";
  card.root.append(dialog);
  const state = { dialog, mode: card.statsMode || "week", days: null, loadedAt: 0 };
  card.statsDialog = state;
  dialog.addEventListener("close", () => {
    dialog.remove();
    card.statsDialog = null;
  });
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest(".dlg-x")) {
      dialog.close();
      return;
    }
    const tab = ev.target.closest("[data-mode]");
    if (tab && tab.dataset.mode !== state.mode) {
      state.mode = tab.dataset.mode;
      card.statsMode = state.mode;
      state.days = null;
      render(card, state);
      load(card, state);
    }
  });
  render(card, state);
  dialog.showModal();
  load(card, state);
}

/** Reload an open dialog at most once a minute, so a running outage keeps growing. */
function refreshOutageStats(card) {
  const state = card.statsDialog;
  if (state && state.days && Date.now() - state.loadedAt > 6e4) load(card, state);
}

async function load(card, state) {
  const { count, first } = range(state.mode);
  const mode = state.mode;
  state.loadedAt = Date.now();
  const res = await fetchOutages(card.hass, card.config.outage.entity, first, Date.now(), card.config.outage.min_minutes);
  if (card.statsDialog !== state || state.mode !== mode) return;
  state.days = outageDays(res.episodes, first, count, res.firstRecord);
  render(card, state);
}

function render(card, state) {
  const tab = (mode) => `<button type="button" class="dlg-tab${state.mode === mode ? " on" : ""}" data-mode="${mode}">${t(`stats.${mode}`)}</button>`;
  const head = `<div class="dlg-h">${t("stats.title")}${tab("week")}${tab("month")}<span class="sp"></span><button type="button" class="dlg-x" title="${t("dialog.close")}">✕</button></div>`;
  if (!state.days) {
    state.dialog.innerHTML = `${head}<div class="dlg-note">${t("stats.loading")}</div>`;
    return;
  }
  const days = state.days;
  const known = days.filter((d) => d.known);
  const month = state.mode === "month";
  const H = month ? 92 : 108;
  const most = Math.max(30, ...known.map((d) => d.minutes));
  const labelEvery = month ? 5 : 1;
  const columns = days
    .map((d, i) => {
      const date = new Date(d.start);
      const height = d.known && d.minutes > 0 ? Math.max(4, Math.round((d.minutes / most) * H)) : 3;
      const bar = !d.known ? "unknown" : d.minutes > 0 ? "" : "zero";
      const what = !d.known
        ? t("stats.no_history")
        : d.count || d.minutes > 0
          ? `${plural("header.outages", d.count)}, ${duration(d.minutes)}`
          : t("stats.grid_all_day");
      const hours = d.minutes > 0 ? Math.max(0.1, Math.round((d.minutes / 60) * 10) / 10) : 0;
      return `<div class="os-col" title="${esc(`${dayMonth(date)}: ${what}`)}">
        <span class="os-num${hours ? "" : " zero"}">${hours || "0"}</span>
        <div class="os-bar ${bar}" style="height:${height}px"></div>
        <span class="os-lbl">${i % labelEvery === 0 || i === days.length - 1 ? String(date.getDate()).padStart(2, "0") : ""}</span></div>`;
    })
    .join("");
  const total = known.reduce((a, d) => a + d.count, 0);
  const minutes = known.reduce((a, d) => a + d.minutes, 0);
  const worst = known.slice().sort((a, b) => b.minutes - a.minutes)[0];
  let foot = t("stats.no_data");
  if (known.length) {
    foot = t("stats.total", { count: plural("header.outages", total), time: duration(minutes) });
    if (worst && worst.minutes > 0) foot += ` · ${t("stats.worst", { day: dayMonth(new Date(worst.start)), time: duration(worst.minutes) })}`;
  }
  foot += ". ";
  if (known.length < days.length && known.length) foot += `${t("stats.history_since", { day: dayMonth(new Date(known[0].start)) })} `;
  foot += t("stats.rule", { n: card.config.outage.min_minutes });
  state.dialog.innerHTML = `${head}<div class="os-chart${month ? " month" : ""}" style="height:${H + 46}px">${columns}</div><div class="dlg-f" style="margin-top:12px">${foot}</div>`;
}
return { openOutageStats, refreshOutageStats };
})();

// ---- src/dialogs/external-button.js
__m["src/dialogs/external-button.js"] = (() => {
// An optional button elsewhere on the dashboard that opens the outage
// statistics: any <span> or table cell whose whole text is outage.button_text,
// for instance in a Markdown card. Markdown cards drop data- attributes and
// styles, so the button is recognised by its text and given a chip's look.
// Off unless outage.button_text is set.

const CHIP =
  "display:inline-block;padding:3px 11px;border:1px solid rgba(234,246,250,.25);border-radius:12px;font-size:11px;color:#9CC4FF;cursor:pointer;user-select:none;white-space:nowrap";

const isButton = (el, text) => !!el && (el.tagName === "SPAN" || el.tagName === "TD") && (el.textContent || "").trim() === text;

/** Listen for clicks on the button; returns a function that stops listening. */
function listenExternalButton(text, open) {
  const onClick = (ev) => {
    const path = (ev.composedPath && ev.composedPath()) || [ev.target];
    if (path.some((el) => isButton(el, text))) {
      ev.preventDefault();
      open();
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}

/** Give the button its look. The whole page is searched, so at most every few seconds. */
function styleExternalButton(text, memo) {
  if (memo.element && memo.element.isConnected) {
    if (!memo.element.style.cursor) memo.element.setAttribute("style", CHIP);
    return;
  }
  if (Date.now() - (memo.searchedAt || 0) < 4000) return;
  memo.searchedAt = Date.now();
  const walk = (root) => {
    for (const el of root.querySelectorAll("*")) {
      if (el.tagName === "SPAN" && isButton(el, text)) return el;
      if (el.shadowRoot) {
        const found = walk(el.shadowRoot);
        if (found) return found;
      }
    }
    return null;
  };
  memo.element = walk(document);
  if (memo.element) memo.element.setAttribute("style", CHIP);
}
return { listenExternalButton, styleExternalButton };
})();

// ---- src/card.js
__m["src/card.js"] = (() => {
// The card element: configuration, live values and data loading. What each
// panel shows and how it reacts is in panels/; the data in data/.
//
// Live values (power, status) are redrawn on every Home Assistant update; the
// charts load their data when what they show changes, and refresh the present
// on their own: today's profile every minute, the outages every five minutes,
// a current month or year every ten.

const { setLanguage, t } = __m["src/i18n.js"];
const { resolveConfig } = __m["src/config.js"];
const { CARD_CSS } = __m["src/styles.js"];
const { ymd } = __m["src/format.js"];
const { fetchHistory, cleanSeries } = __m["src/data/history.js"];
const { fetchStatistics, statisticsRange, bucketStatistics, periodBounds, sumStatistics, energySplit } = __m["src/data/statistics.js"];
const { fetchOutages } = __m["src/data/outages.js"];
const { headerMarkup, updateHeader, drawOutages } = __m["src/panels/header.js"];
const { flowMarkup, updateFlow, fitFlow, bindFlow } = __m["src/panels/flow.js"];
const { summaryMarkup, updateSummary } = __m["src/panels/summary.js"];
const { ringsMarkup, bindRings, drawRings } = __m["src/panels/rings.js"];
const { profileMarkup, drawProfile, bindProfile, syncDay } = __m["src/panels/profile.js"];
const { historyMarkup, drawHistory, bindHistory } = __m["src/panels/history-chart.js"];
const { newPeriod, isCurrent, syncPeriod } = __m["src/panels/period.js"];
const { loadDatePicker, haDropdownReady } = __m["src/panels/ha-pickers.js"];
const { openWarnings, updateWarnings } = __m["src/dialogs/warnings.js"];
const { openOutageStats, refreshOutageStats } = __m["src/dialogs/outage-stats.js"];
const { listenExternalButton, styleExternalButton } = __m["src/dialogs/external-button.js"];

let cards = 0;

const periodKey = (p, now) => `${p.mode}|${p.mode === "lifetime" ? p.year : ymd(p.date).slice(0, p.mode === "month" ? 7 : 4)}|${isCurrent(p) ? Math.floor(now / 6e5) : ""}`;

class DeyeStationCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("deye-station-card-editor");
  }

  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.uid = `c${(cards += 1)}`;
    this.view = { day: new Date(), dayPicked: false, rings: newPeriod(), history: newPeriod() };
    // Not "hidden": that is HTMLElement's own property, and setting it adds an attribute.
    this.hiddenSeries = { profile: new Set(), history: new Set() };
    this.data = { profile: {}, history: null, rings: null, outages: null };
    this._keys = {};
    this._externalButton = {};
  }

  // ---- what the panels use -------------------------------------------------

  get root() {
    return this.shadowRoot;
  }

  get hass() {
    return this._hass;
  }

  /** The element marked data-k="key". */
  $(key) {
    return this.shadowRoot.querySelector(`[data-k="${key}"]`);
  }

  /** Set an element's text, touching the page only when it changes. */
  set(key, text) {
    const el = this.$(key);
    const value = String(text);
    if (el && el.textContent !== value) el.textContent = value;
  }

  /** A series' name: its own, the default one in the user's language, or the entity's. */
  seriesName(series, group) {
    if (series.name) return series.name;
    if (series.key) return t(`${group}.series.${series.key}`);
    const s = this._hass && this._hass.states[series.entity];
    return (s && s.attributes.friendly_name) || series.entity;
  }

  /** Show another day in the profile and the header's outages. */
  pickDay(date) {
    this.view.day = date;
    this.view.dayPicked = ymd(date) !== ymd(new Date());
    this.reload("profile");
    this.reload("outages");
  }

  /** Load a part's data again. */
  reload(part) {
    delete this._keys[part];
    this._draw(part);
    this.refresh();
  }

  /** Open a dashboard path the way Home Assistant's own links do. */
  navigate(path) {
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  /** The inverter's warnings; a dashboard button can call this. */
  openWarnings() {
    if (this._hass) openWarnings(this);
  }

  /** The grid outage statistics. */
  openOutageStats() {
    if (this._hass && this.config.outage.entity) openOutageStats(this);
  }

  // ---- Home Assistant's card interface -------------------------------------

  setConfig(raw) {
    const signature = JSON.stringify(raw ?? {});
    // Dashboards call setConfig again with the same configuration; keep the
    // view (dates, hidden series) unless something changed.
    if (this.config && signature === this._signature) return;
    this._signature = signature;
    this.config = resolveConfig(raw);
    this.hiddenSeries = { profile: new Set(), history: new Set() };
    this.data = { profile: {}, history: null, rings: null, outages: null };
    this._keys = {};
    this._listenExternalButton();
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const language = (hass.locale && hass.locale.language) || hass.language;
    if (language !== this._language) {
      this._language = language;
      setLanguage(language);
      this._rendered = false;
    }
    if (!this.config) return;
    if (!this._rendered) this._render();
    else this._live();
    this.refresh();
  }

  getCardSize() {
    return 26;
  }

  getGridOptions() {
    return { columns: "full", min_columns: 6 };
  }

  connectedCallback() {
    if (!this._tick) this._tick = setInterval(() => this.refresh(), 6e4);
    if (!this._resize) {
      this._resize = new ResizeObserver(() => {
        const width = this.clientWidth;
        if (width === this._width) return;
        this._width = width;
        fitFlow(this);
        this._draw("profile");
        this._draw("history");
      });
    }
    this._resize.observe(this);
    this._listenExternalButton();
    if (this._hass && this.config) {
      this._live();
      this.refresh();
    }
  }

  disconnectedCallback() {
    clearInterval(this._tick);
    this._tick = null;
    if (this._resize) this._resize.disconnect();
    if (this._unlisten) this._unlisten();
    this._unlisten = null;
    if (this.warningsDialog) this.warningsDialog.close();
    if (this.statsDialog) this.statsDialog.dialog.close();
  }

  // ---- drawing --------------------------------------------------------------

  _render() {
    if (!this.config) return;
    this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style><div class="dsc">${headerMarkup(this)}
      <div class="dsc-grid">
        <div class="dsc-c4 dsc-p">${flowMarkup(this)}</div>
        <div class="dsc-c4 dsc-p">${summaryMarkup(this)}</div>
        <div class="dsc-c4 dsc-p">${ringsMarkup(this)}</div>
        <div class="dsc-c6 dsc-p">${profileMarkup(this)}</div>
        <div class="dsc-c6 dsc-p">${historyMarkup(this)}</div>
      </div></div>`;
    this.warningsDialog = null;
    this.statsDialog = null;
    this.warnKey = null;
    this._rendered = true;
    this.$("outages")?.addEventListener("click", () => this.openOutageStats());
    bindFlow(this);
    bindRings(this);
    bindProfile(this);
    bindHistory(this);
    this._live();
    for (const part of ["profile", "history", "rings", "outages"]) this._draw(part);
    requestAnimationFrame(() => fitFlow(this));
    // Home Assistant's date pickers load on demand; swap them in once they are there.
    loadDatePicker().then((ready) => {
      if (ready && this._rendered) syncDay(this);
    });
    if (!haDropdownReady()) {
      customElements.whenDefined("ha-dropdown").then(() => {
        if (!this._rendered) return;
        syncPeriod(this.root, "rings", this.view.rings);
        syncPeriod(this.root, "history", this.view.history);
      });
    }
  }

  _live() {
    if (!this._hass || !this._rendered) return;
    const safe = (fn) => {
      try {
        fn(this);
      } catch (err) {
        console.warn("[deye-station-card]", fn.name, err);
      }
    };
    safe(updateHeader);
    safe(updateFlow);
    safe(updateSummary);
    safe(updateWarnings);
    safe(refreshOutageStats);
    if (this.config.outage.button_text) styleExternalButton(this.config.outage.button_text, this._externalButton);
  }

  _draw(part) {
    if (!this._rendered) return;
    const draw = { profile: drawProfile, history: drawHistory, rings: drawRings, outages: drawOutages }[part];
    try {
      draw(this);
    } catch (err) {
      console.warn("[deye-station-card]", part, err);
    }
  }

  _listenExternalButton() {
    const text = this.config && this.config.outage.button_text;
    if (this._unlisten && this._unlistenText === text) return;
    if (this._unlisten) this._unlisten();
    this._unlisten = text && this.isConnected ? listenExternalButton(text, () => this.openOutageStats()) : null;
    this._unlistenText = text;
  }

  // ---- data -----------------------------------------------------------------

  /** Start the loads whose subject changed or whose present needs refreshing. */
  refresh() {
    if (!this._hass || !this.config || !this.isConnected) return;
    const now = Date.now();
    if (!this.view.dayPicked && ymd(this.view.day) !== ymd(new Date(now))) this.view.day = new Date(now);
    const day = ymd(this.view.day);
    const today = day === ymd(new Date(now));
    this._load("profile", `${day}|${today ? Math.floor(now / 6e4) : ""}`, () => this._loadProfile());
    this._load("history", periodKey(this.view.history, now), () => this._loadHistory());
    this._load("rings", periodKey(this.view.rings, now), () => this._loadRings());
    const grid = this._hass.states[this.config.outage.entity];
    this._load("outages", `${day}|${grid ? grid.state : "?"}|${today ? Math.floor(now / 3e5) : ""}`, () => this._loadOutages());
  }

  _load(part, key, load) {
    if (this._keys[part] === key) return;
    this._keys[part] = key;
    load()
      .then((result) => {
        if (this._keys[part] !== key) return; // a newer load has started
        this.data[part] = result;
        this._draw(part);
      })
      .catch((err) => console.warn("[deye-station-card]", part, err));
  }

  async _loadProfile() {
    const d = this.view.day;
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
    const raw = await fetchHistory(this._hass, this.config.profile.map((s) => s.entity), start, end);
    const out = {};
    for (const s of this.config.profile) if (raw[s.entity]) out[s.entity] = cleanSeries(raw[s.entity], s.unit === "%");
    return out;
  }

  async _loadHistory() {
    const p = this.view.history;
    const ids = this.config.history.map((s) => s.entity);
    const range = statisticsRange(p.mode, p.date, p.year);
    const stats = await fetchStatistics(this._hass, range.period, range.start, range.end, ids);
    return bucketStatistics(stats, ids, p.mode, p.date, p.year);
  }

  async _loadRings() {
    const p = this.view.rings;
    const { energy } = this.config;
    const range = statisticsRange(p.mode, p.date, p.year);
    const stats = await fetchStatistics(this._hass, range.period, range.start, range.end, Object.values(energy));
    const { from, to } = periodBounds(p.mode, p.date, p.year);
    return energySplit(sumStatistics(stats, energy, from, to));
  }

  async _loadOutages() {
    const d = this.view.day;
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const res = await fetchOutages(this._hass, this.config.outage.entity, day, day + 864e5, this.config.outage.min_minutes);
    return { day, episodes: res.episodes };
  }
}
return { DeyeStationCard };
})();

// ---- src/editor/editor-styles.js
__m["src/editor/editor-styles.js"] = (() => {
// The editor's look: Home Assistant's own colours, as its card editors have.

const EDITOR_CSS = `
:host { display: block; }
ha-expansion-panel { display: block; margin-bottom: 12px; --expansion-panel-content-padding: 0; border-radius: 12px; }
.head { display: flex; align-items: center; gap: 10px; font-weight: 500; }
.head ha-icon { color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.body { padding: 4px 12px 12px; }
.hint { margin: 4px 0 10px; color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; }
.note { color: var(--secondary-text-color); }
.rows { display: flex; flex-direction: column; gap: 10px; }
.row { display: flex; align-items: flex-start; gap: 8px; padding: 10px 8px 10px 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
.row ha-form { flex: 1; min-width: 0; }
.swatch { width: 6px; align-self: stretch; border-radius: 3px; flex: none; }
.tools { display: flex; flex-direction: column; gap: 2px; }
.tools button, .actions button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 0; background: none;
  color: var(--secondary-text-color); cursor: pointer; border-radius: 8px; font: inherit; font-size: 13px;
}
.tools button { width: 32px; height: 32px; padding: 0; }
.tools button:hover:not(:disabled), .actions button:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); color: var(--primary-text-color); }
.tools button:disabled { opacity: 0.35; cursor: default; }
.tools ha-icon { --mdc-icon-size: 18px; }
.actions { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; }
.actions .add { color: var(--primary-color); padding: 6px 12px; font-weight: 500; }
.actions .reset { padding: 6px 12px; }
.actions ha-icon { --mdc-icon-size: 18px; }
`;
return { EDITOR_CSS };
})();

// ---- src/editor/editor.js
__m["src/editor/editor.js"] = (() => {
// The card's visual editor: every entity is picked with Home Assistant's own
// entity picker (ha-form), and the chart series are lists to add to, reorder
// and remove from.
//
// The editor shows the effective configuration, defaults included, and saves
// it in the current format; an older configuration (`e:`, series as arrays)
// is converted when it is opened.

const { t, setLanguage } = __m["src/i18n.js"];
const { esc } = __m["src/format.js"];
const { migrate, resolveConfig, ENTITY_KEYS, ENERGY_KEYS, DEFAULT_ENTITIES, DEFAULT_ENERGY, defaultProfile, defaultHistory, PALETTE } = __m["src/config.js"];
const { EDITOR_CSS } = __m["src/editor/editor-styles.js"];

/** Which entities fit each field. */
const DOMAINS = {
  grid_connected: ["binary_sensor", "switch", "input_boolean"],
  connection: ["binary_sensor", "switch", "input_boolean"],
  weather: ["weather"],
};

const entitySelector = (key) => ({ entity: { filter: { domain: DOMAINS[key] || ["sensor", "input_number", "number"] } } });

const GENERAL_SCHEMA = [
  {
    type: "grid",
    name: "",
    schema: [
      { name: "title", selector: { text: {} } },
      { name: "capacity", selector: { text: {} } },
    ],
  },
  { name: "settings_path", selector: { navigation: {} } },
];

const OUTAGE_SCHEMA = [
  { name: "outage_entity", selector: entitySelector("grid_connected") },
  {
    type: "grid",
    name: "",
    schema: [
      { name: "min_minutes", selector: { number: { min: 0, max: 120, step: 1, mode: "box", unit_of_measurement: "min" } } },
      { name: "button_text", selector: { text: {} } },
    ],
  },
];

const CELLS_SCHEMA = [
  { name: "cells", selector: { entity: { multiple: true, filter: { domain: ["sensor", "input_number", "number"] } } } },
  {
    type: "grid",
    name: "",
    schema: [
      { name: "cells_delta", selector: { entity: { filter: { domain: ["sensor", "input_number", "number"] } } } },
      { name: "cells_cycles", selector: { entity: { filter: { domain: ["sensor", "input_number", "number"] } } } },
    ],
  },
];

const hexToRgb = (hex) => {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ""));
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [128, 128, 128];
};
const rgbToHex = (rgb) => (Array.isArray(rgb) ? `#${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("")}`.toUpperCase() : undefined);

/** A list of chart series: the power profile's lines or the history's bars. */
const LISTS = {
  profile: {
    option: "unit",
    options: () => [
      { value: "kW", label: t("editor.unit_power") },
      { value: "%", label: t("editor.unit_percent") },
    ],
    fallback: "kW",
    defaults: (cfg) => defaultProfile({ ...DEFAULT_ENTITIES, ...(cfg.entities || {}) }),
  },
  history: {
    option: "direction",
    options: () => [
      { value: "up", label: t("editor.direction_up") },
      { value: "down", label: t("editor.direction_down") },
    ],
    fallback: "up",
    defaults: (cfg) => defaultHistory({ ...DEFAULT_ENERGY, ...(cfg.energy || {}) }),
  },
};

class DeyeStationCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
  }

  set hass(hass) {
    this._hass = hass;
    setLanguage((hass.locale && hass.locale.language) || hass.language);
    for (const form of this.shadowRoot.querySelectorAll("ha-form")) form.hass = hass;
  }

  setConfig(config) {
    this._config = migrate(config);
    if (!this._built) this._build();
    this._update();
  }

  connectedCallback() {
    loadHaComponents().then(() => {
      if (!this._built) this._build();
      this._update();
    });
  }

  // ---- structure ---------------------------------------------------------------

  _build() {
    if (!customElements.get("ha-form")) {
      this.shadowRoot.innerHTML = `<style>${EDITOR_CSS}</style><p class="note">${t("editor.loading")}</p>`;
      return;
    }
    this._built = true;
    const section = (name, icon, body, open = false) =>
      `<ha-expansion-panel outlined ${open ? "expanded" : ""} data-section="${name}">
        <div slot="header" class="head"><ha-icon icon="${icon}"></ha-icon>${t(`editor.section.${name}`)}</div>
        <div class="body">${body}</div></ha-expansion-panel>`;
    const list = (name) =>
      `<p class="hint">${t(`editor.hint.${name}`)}</p><div class="rows" data-list="${name}"></div>
      <div class="actions"><button type="button" class="add" data-add="${name}"><ha-icon icon="mdi:plus"></ha-icon>${t("editor.add")}</button>
      <button type="button" class="reset" data-reset="${name}">${t("editor.reset")}</button></div>`;
    this.shadowRoot.innerHTML = `<style>${EDITOR_CSS}</style>
      ${section("general", "mdi:solar-power-variant", '<ha-form data-form="general"></ha-form>', true)}
      ${section("entities", "mdi:lightning-bolt", `<p class="hint">${t("editor.hint.entities")}</p><ha-form data-form="entities"></ha-form>`, true)}
      ${section("energy", "mdi:counter", `<p class="hint">${t("editor.hint.energy")}</p><ha-form data-form="energy"></ha-form>`)}
      ${section("outage", "mdi:transmission-tower-off", `<p class="hint">${t("editor.hint.outage")}</p><ha-form data-form="outage"></ha-form>`)}
      ${section("cells", "mdi:battery-high", `<p class="hint">${t("editor.hint.cells")}</p><ha-form data-form="cells"></ha-form>`)}
      ${section("profile", "mdi:chart-bell-curve-cumulative", list("profile"))}
      ${section("history", "mdi:chart-bar-stacked", list("history"))}`;
    const label = (s) => t(`editor.field.${s.name}`, {}, s.name);
    const helper = (s) => t(`editor.help.${s.name}`, {}, "");
    for (const form of this.shadowRoot.querySelectorAll("ha-form[data-form]")) {
      form.computeLabel = label;
      form.computeHelper = (s) => helper(s) || undefined;
      form.hass = this._hass;
      form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        this._formChanged(form.dataset.form, ev.detail.value);
      });
    }
    this.shadowRoot.querySelector('[data-form="general"]').schema = GENERAL_SCHEMA;
    this.shadowRoot.querySelector('[data-form="entities"]').schema = ENTITY_KEYS.map((key) => ({ name: key, selector: entitySelector(key) }));
    this.shadowRoot.querySelector('[data-form="energy"]').schema = ENERGY_KEYS.map((key) => ({ name: `energy_${key}`, selector: entitySelector(key) }));
    this.shadowRoot.querySelector('[data-form="outage"]').schema = OUTAGE_SCHEMA;
    this.shadowRoot.querySelector('[data-form="cells"]').schema = CELLS_SCHEMA;
    this.shadowRoot.addEventListener("click", (ev) => this._click(ev));
  }

  /** Put the configuration into the forms; rebuild a list only when its length changes. */
  _update() {
    if (!this._built) return;
    const cfg = this._config;
    const full = resolveConfig(cfg);
    const form = (name) => this.shadowRoot.querySelector(`[data-form="${name}"]`);
    form("general").data = {
      title: cfg.title || "",
      capacity: cfg.capacity || "",
      settings_path: cfg.settings_path || "",
    };
    form("entities").data = { ...full.entities };
    form("energy").data = Object.fromEntries(ENERGY_KEYS.map((key) => [`energy_${key}`, full.energy[key]]));
    const outage = { ...(cfg.outage || {}) };
    form("outage").data = { outage_entity: outage.entity || "", min_minutes: full.outage.min_minutes, button_text: outage.button_text || "" };
    form("cells").data = { cells: full.battery_cells.cells, cells_delta: full.battery_cells.delta, cells_cycles: full.battery_cells.cycles };
    for (const name of Object.keys(LISTS)) this._updateList(name);
  }

  _items(name) {
    const own = this._config[name];
    return Array.isArray(own) && own.length ? own : LISTS[name].defaults(this._config);
  }

  _updateList(name) {
    const spec = LISTS[name];
    const items = this._items(name);
    const box = this.shadowRoot.querySelector(`[data-list="${name}"]`);
    const reset = this.shadowRoot.querySelector(`[data-reset="${name}"]`);
    if (reset) reset.hidden = !(Array.isArray(this._config[name]) && this._config[name].length);
    if (box.children.length !== items.length) {
      box.innerHTML = items
        .map(
          (_, i) => `<div class="row" data-row="${i}">
            <span class="swatch" data-swatch></span>
            <ha-form data-item="${name}" data-index="${i}"></ha-form>
            <div class="tools">
              <button type="button" data-move="-1" title="${esc(t("editor.up"))}" ${i === 0 ? "disabled" : ""}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
              <button type="button" data-move="1" title="${esc(t("editor.down"))}" ${i === items.length - 1 ? "disabled" : ""}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
              <button type="button" data-remove title="${esc(t("editor.remove"))}"><ha-icon icon="mdi:delete-outline"></ha-icon></button>
            </div></div>`
        )
        .join("");
      for (const f of box.querySelectorAll("ha-form")) {
        f.hass = this._hass;
        f.computeLabel = (s) => t(`editor.field.${s.name}`, {}, s.name);
        f.addEventListener("value-changed", (ev) => {
          ev.stopPropagation();
          this._itemChanged(name, Number(f.dataset.index), ev.detail.value);
        });
      }
    }
    const schema = [
      { name: "entity", selector: { entity: { filter: { domain: ["sensor", "input_number", "number"] } } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "name", selector: { text: {} } },
          { name: spec.option, selector: { select: { mode: "dropdown", options: spec.options() } } },
          { name: "color", selector: { color_rgb: {} } },
        ],
      },
    ];
    box.querySelectorAll(".row").forEach((row, i) => {
      const item = items[i];
      const f = row.querySelector("ha-form");
      f.schema = schema;
      f.data = {
        entity: item.entity || "",
        // A default line is named in the user's language until it is given a name.
        name: item.name || "",
        [spec.option]: item[spec.option] || spec.fallback,
        color: hexToRgb(item.color || PALETTE[i % PALETTE.length]),
      };
      // What an empty name shows on the card.
      const state = item.entity && this._hass && this._hass.states[item.entity];
      const fallback = item.key ? t(`${name}.series.${item.key}`) : (state && state.attributes.friendly_name) || item.entity;
      f.computeHelper = (s) => (s.name === "name" && !item.name && fallback ? t("editor.default_name", { name: fallback }) : undefined);
      row.querySelector("[data-swatch]").style.background = item.color || PALETTE[i % PALETTE.length];
      row.querySelector('[data-move="-1"]').disabled = i === 0;
      row.querySelector('[data-move="1"]').disabled = i === items.length - 1;
    });
  }

  // ---- changes -------------------------------------------------------------------

  _formChanged(name, value) {
    const cfg = { ...this._config };
    if (name === "general") {
      for (const key of ["title", "capacity", "settings_path"]) {
        const v = value[key];
        if (v === undefined || v === "") delete cfg[key];
        else cfg[key] = v;
      }
    } else if (name === "entities") {
      cfg.entities = Object.fromEntries(ENTITY_KEYS.map((key) => [key, value[key] || ""]));
    } else if (name === "energy") {
      cfg.energy = Object.fromEntries(ENERGY_KEYS.map((key) => [key, value[`energy_${key}`] || ""]));
    } else if (name === "outage") {
      const outage = {};
      if (value.outage_entity) outage.entity = value.outage_entity;
      if (value.min_minutes !== undefined && value.min_minutes !== null) outage.min_minutes = Number(value.min_minutes);
      if (value.button_text) outage.button_text = value.button_text;
      if (Object.keys(outage).length) cfg.outage = outage;
      else delete cfg.outage;
    } else if (name === "cells") {
      const cells = {};
      const list = (Array.isArray(value.cells) ? value.cells : []).filter(Boolean);
      if (list.length) cells.cells = list;
      if (value.cells_delta) cells.delta = value.cells_delta;
      if (value.cells_cycles) cells.cycles = value.cells_cycles;
      if (Object.keys(cells).length) cfg.battery_cells = cells;
      else delete cfg.battery_cells;
    }
    this._save(cfg);
  }

  _itemChanged(name, index, value) {
    const spec = LISTS[name];
    const items = this._items(name).map((item) => ({ ...item }));
    const item = items[index];
    if (!item) return;
    if (value.entity !== item.entity) delete item.key; // another entity: its default name no longer fits
    item.entity = value.entity || "";
    if (value.name) item.name = value.name;
    else delete item.name;
    item[spec.option] = value[spec.option] || spec.fallback;
    item.color = rgbToHex(value.color) || item.color;
    this._saveList(name, items);
  }

  _click(ev) {
    const add = ev.target.closest("[data-add]");
    const reset = ev.target.closest("[data-reset]");
    const row = ev.target.closest("[data-row]");
    if (add) {
      const name = add.dataset.add;
      const items = this._items(name).map((item) => ({ ...item }));
      items.push({ entity: "", color: PALETTE[items.length % PALETTE.length], [LISTS[name].option]: LISTS[name].fallback });
      this._saveList(name, items);
    } else if (reset) {
      const cfg = { ...this._config };
      delete cfg[reset.dataset.reset];
      this._save(cfg);
    } else if (row) {
      const name = row.parentElement.dataset.list;
      const index = Number(row.dataset.row);
      const items = this._items(name).map((item) => ({ ...item }));
      const move = ev.target.closest("[data-move]");
      if (move) {
        const to = index + Number(move.dataset.move);
        if (to < 0 || to >= items.length) return;
        [items[index], items[to]] = [items[to], items[index]];
      } else if (ev.target.closest("[data-remove]")) {
        items.splice(index, 1);
      } else {
        return;
      }
      this._saveList(name, items);
    }
  }

  _saveList(name, items) {
    const cfg = { ...this._config };
    // Rows without an entity yet are kept while editing; the card skips them.
    cfg[name] = items.map((item) => Object.fromEntries(Object.entries(item).filter(([, v]) => v !== undefined)));
    this._save(cfg);
  }

  _save(cfg) {
    this._config = cfg;
    this._update();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
  }
}

/**
 * Home Assistant loads its form components on demand; opening the editor of a
 * built-in card loads them, as custom card editors commonly do.
 */
async function loadHaComponents() {
  if (customElements.get("ha-form") && customElements.get("ha-expansion-panel")) return;
  try {
    const helpers = await (window.loadCardHelpers && window.loadCardHelpers());
    if (!helpers) return;
    const card = await helpers.createCardElement({ type: "entities", entities: [] });
    if (card && card.constructor.getConfigElement) await card.constructor.getConfigElement();
    await customElements.whenDefined("ha-form");
  } catch (err) {
    console.warn("[deye-station-card] editor", err);
  }
}
return { DeyeStationCardEditor };
})();

// ---- src/version.js
__m["src/version.js"] = (() => {
// Kept equal to package.json's version (tests/version.test.mjs checks it).
const VERSION = "1.0.0";
return { VERSION };
})();

// ---- src/deye-station-card.js
__m["src/deye-station-card.js"] = (() => {
// custom:deye-station-card: a Deye inverter's station page for Home
// Assistant, after DeyeCloud's: the energy flow, the summary, the
// self-consumption rings, the power profile and the production history.
// The entry point: it registers the card and its editor.

const { DeyeStationCard } = __m["src/card.js"];
const { DeyeStationCardEditor } = __m["src/editor/editor.js"];
const { VERSION } = __m["src/version.js"];

if (!customElements.get("deye-station-card")) customElements.define("deye-station-card", DeyeStationCard);
if (!customElements.get("deye-station-card-editor")) customElements.define("deye-station-card-editor", DeyeStationCardEditor);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "deye-station-card")) {
  window.customCards.push({
    type: "deye-station-card",
    name: "Deye Station Card",
    description: "A Deye inverter's station page, after DeyeCloud: energy flow, summary, self-consumption, power profile and history.",
    preview: false,
    documentationURL: "https://github.com/Moxnatiy/hass-dEnergy-card",
  });
}

console.info(`%c deye-station-card %c ${VERSION} `, "background:#2F6CE0;color:#fff;border-radius:3px 0 0 3px", "background:#0F323F;color:#fff;border-radius:0 3px 3px 0");
return {  };
})();
})();
