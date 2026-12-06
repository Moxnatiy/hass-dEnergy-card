// The card's visual editor: every entity is picked with Home Assistant's own
// entity picker (ha-form), and the chart series are lists to add to, reorder
// and remove from.
//
// The editor shows the effective configuration, defaults included, and saves
// it in the current format; an older configuration (`e:`, series as arrays)
// is converted when it is opened.

import { t, setLanguage } from "../i18n.js";
import { esc } from "../format.js";
import { migrate, resolveConfig, ENTITY_KEYS, ENTITY_GROUPS, ENERGY_KEYS, DEFAULT_ENTITIES, DEFAULT_ENERGY, defaultProfile, defaultHistory, PALETTE, entityList } from "../config.js";
import { EDITOR_CSS } from "./editor-styles.js";

/** Which entities fit each field. */
const DOMAINS = {
  grid_connected: ["binary_sensor", "switch", "input_boolean"],
  connection: ["binary_sensor", "switch", "input_boolean"],
  weather: ["weather"],
  // A "grid present" sensor, or a voltage whose history tells the outages.
  outage: ["binary_sensor", "switch", "input_boolean", "sensor"],
};

/** Fields that take several entities, added up. */
const MULTIPLE = new Set(["grid_load"]);

const entitySelector = (key) => ({
  entity: { ...(MULTIPLE.has(key) ? { multiple: true } : {}), filter: { domain: DOMAINS[key] || ["sensor", "input_number", "number"] } },
});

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
  {
    type: "grid",
    name: "",
    schema: [
      { name: "invert_battery", selector: { boolean: {} } },
      { name: "invert_grid", selector: { boolean: {} } },
    ],
  },
];

const OUTAGE_SCHEMA = [
  { name: "outage_entity", selector: entitySelector("outage") },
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

export class DeyeStationCardEditor extends HTMLElement {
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
    // The live values in groups that open and close; the data stays flat.
    this.shadowRoot.querySelector('[data-form="entities"]').schema = ENTITY_GROUPS.map(([group, icon, keys]) => ({
      type: "expandable",
      name: `group_${group}`,
      title: t(`editor.group.${group}`),
      icon,
      flatten: true,
      schema: keys.map((key) => ({ name: key, selector: entitySelector(key) })),
    }));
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
      invert_battery: full.invert_battery,
      invert_grid: full.invert_grid,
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
      // Saved only when on, so the usual sign needs nothing in the configuration.
      for (const key of ["invert_battery", "invert_grid"]) {
        if (value[key]) cfg[key] = true;
        else delete cfg[key];
      }
    } else if (name === "entities") {
      cfg.entities = Object.fromEntries(ENTITY_KEYS.map((key) => [key, key === "grid_load" ? entityList(value[key]) : value[key] || ""]));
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
