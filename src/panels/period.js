// The period control shared by the rings and the history chart: a month by
// day, a year by month or the whole lifetime, with arrows and Home
// Assistant's dropdown (ha-select) to pick the month or the year.

import { t, language } from "../i18n.js";
import { pad } from "../format.js";
import { mountSelect } from "./ha-pickers.js";

export const PERIOD_MODES = ["month", "year", "lifetime"];

/** How far back the dropdown goes; the arrows go further. */
const MONTHS_BACK = 60;
const FIRST_YEAR = 2000;

/** A fresh period: this month. */
export function newPeriod() {
  return { mode: "month", date: new Date(), year: new Date().getFullYear() };
}

/** The segmented switch, the arrows and the picker's place; `name` keys their elements. */
export function periodMarkup(name, period) {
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
export function isCurrent(period, now = new Date()) {
  if (period.mode === "lifetime") return period.year >= now.getFullYear();
  if (period.mode === "year") return period.date.getFullYear() >= now.getFullYear();
  return period.date.getFullYear() * 12 + period.date.getMonth() >= now.getFullYear() * 12 + now.getMonth();
}

/** Move by n months, years or (for the lifetime) last years; never past now. */
export function shiftPeriod(period, n, now = new Date()) {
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
export function periodValue(period) {
  if (period.mode === "month") return `${period.date.getFullYear()}-${pad(period.date.getMonth() + 1)}`;
  return String(period.mode === "lifetime" ? period.year : period.date.getFullYear());
}

/** Take a value from the dropdown; false when it is not one. */
export function pickPeriod(period, value, now = new Date()) {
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
export function periodOptions(period, now = new Date()) {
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
export function syncPeriod(root, name, period) {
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
export function bindPeriod(root, name, period, changed) {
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
