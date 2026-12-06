// The card element: configuration, live values and data loading. What each
// panel shows and how it reacts is in panels/; the data in data/.
//
// Live values (power, status) are redrawn on every Home Assistant update; the
// charts load their data when what they show changes, and refresh the present
// on their own: today's profile every minute, the outages every five minutes,
// a current month or year every ten.

import { setLanguage, t } from "./i18n.js";
import { resolveConfig } from "./config.js";
import { CARD_CSS } from "./styles.js";
import { ymd } from "./format.js";
import { fetchHistory, cleanSeries } from "./data/history.js";
import { fetchStatistics, statisticsRange, bucketStatistics, periodBounds, sumStatistics, energySplit } from "./data/statistics.js";
import { fetchOutages } from "./data/outages.js";
import { outageSource, sourceOff } from "./data/grid.js";
import { headerMarkup, updateHeader, drawOutages } from "./panels/header.js";
import { flowMarkup, updateFlow, fitFlow, bindFlow } from "./panels/flow.js";
import { summaryMarkup, updateSummary } from "./panels/summary.js";
import { ringsMarkup, bindRings, drawRings } from "./panels/rings.js";
import { profileMarkup, drawProfile, bindProfile, syncDay } from "./panels/profile.js";
import { historyMarkup, drawHistory, bindHistory } from "./panels/history-chart.js";
import { newPeriod, isCurrent, syncPeriod } from "./panels/period.js";
import { loadDatePicker, haDropdownReady } from "./panels/ha-pickers.js";
import { openWarnings, updateWarnings } from "./dialogs/warnings.js";
import { openOutageStats, refreshOutageStats } from "./dialogs/outage-stats.js";
import { listenExternalButton, styleExternalButton } from "./dialogs/external-button.js";

let cards = 0;

const periodKey = (p, now) => `${p.mode}|${p.mode === "lifetime" ? p.year : ymd(p.date).slice(0, p.mode === "month" ? 7 : 4)}|${isCurrent(p) ? Math.floor(now / 6e5) : ""}`;

export class DeyeStationCard extends HTMLElement {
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
    // A click on any figure marked with its entity opens Home Assistant's
    // dialog of it. Bound once here: the shadow root outlives every redraw,
    // and a listener added per redraw would open the dialog once per redraw.
    this.shadowRoot.addEventListener("click", (ev) => {
      const el = ev.target.closest && ev.target.closest("[data-entity]");
      if (el && el.dataset.entity) this.moreInfo(el.dataset.entity);
    });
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

  /** The sensor whose history tells the grid's outages (data/grid.js). */
  outageEntity() {
    return this._hass ? outageSource(this._hass, this.config.entities, this.config.outage.entity) : "";
  }

  /** Home Assistant's dialog of an entity, as its own cards open it. */
  moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  /** The grid outage statistics. */
  openOutageStats() {
    if (this._hass && this.outageEntity()) openOutageStats(this);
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
        <div class="dsc-c7 dsc-p">${flowMarkup(this)}</div>
        <div class="dsc-c5 dsc-p">${summaryMarkup(this)}</div>
        <div class="dsc-c12 dsc-p">${historyMarkup(this)}</div>
        <div class="dsc-c8 dsc-p">${profileMarkup(this)}</div>
        <div class="dsc-c4 dsc-p">${ringsMarkup(this)}</div>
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
    const source = this.outageEntity();
    const grid = this._hass.states[source] ? { state: sourceOff(this._hass, source) ? "off" : "on" } : null;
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
    const res = await fetchOutages(this._hass, this.outageEntity(), day, day + 864e5, this.config.outage.min_minutes);
    return { day, episodes: res.episodes };
  }
}
