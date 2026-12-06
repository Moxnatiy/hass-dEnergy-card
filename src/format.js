// Numbers, dates and text for the card. Pure functions, no DOM.

import { t, language } from "./i18n.js";

/** A finite number, or null. */
export function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/** An entity's state as a number; null while it is missing, unknown or unavailable. */
export function stateNumber(hass, entityId) {
  const s = entityId && hass && hass.states[entityId];
  if (!s || s.state === "unknown" || s.state === "unavailable") return null;
  return toNumber(s.state);
}

export const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const pad = (n) => String(n).padStart(2, "0");

/** 2026-11-30 in local time. */
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** 30.11 in local time. */
export const dayMonth = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;

/** 14:05 in local time. */
export function hm(time) {
  const d = new Date(time);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Minutes as "6 h 32 min" / "45 min". */
export function duration(minutes) {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (!h) return t("unit.minutes", { n: r });
  return r ? `${t("unit.hours", { n: h })} ${t("unit.minutes", { n: r })}` : t("unit.hours", { n: h });
}

/** The word for a count: plural("outage", 3) reads the forms outage.one / few / many / other. */
export function plural(key, n) {
  let form = "other";
  try {
    form = new Intl.PluralRules(language()).select(n);
  } catch {
    form = n === 1 ? "one" : "other";
  }
  return t(`${key}.${form}`, { n }, t(`${key}.other`, { n }));
}

/** Power for the flow: from 1000 W on in kW, since "12540 W" does not fit and reads badly. */
export function power(watts, decimals = 2) {
  return Math.abs(watts) >= 1000 ? { text: (watts / 1000).toFixed(decimals), unit: "kW" } : { text: watts.toFixed(0), unit: "W" };
}

/** A round axis step, as chart libraries pick them: 1, 2, 2.5, 5 or 10 × 10ⁿ. */
export function niceStep(raw) {
  if (!Number.isFinite(raw) || raw <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(raw));
  const f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}
