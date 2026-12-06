// Texts in the user's language: Ukrainian or English, from Home Assistant's
// language setting. A missing text falls back to English, then to the key.

import { EN } from "./translations/en.js";
import { UK } from "./translations/uk.js";

const LANGUAGES = { en: EN, uk: UK };
let current = "en";

/** Follow Home Assistant's language ("uk", "uk-UA", "en-GB", …). */
export function setLanguage(code) {
  const base = String(code || "en").toLowerCase().split(/[-_]/)[0];
  current = LANGUAGES[base] ? base : "en";
}

export const language = () => current;

function lookup(table, key) {
  let node = table;
  for (const part of key.split(".")) {
    if (node === null || typeof node !== "object" || !(part in node)) return undefined;
    node = node[part];
  }
  return typeof node === "string" ? node : undefined;
}

/** A text with {name} placeholders filled in; `fallback` when there is none. */
export function t(key, vars = {}, fallback) {
  const text = lookup(LANGUAGES[current], key) ?? lookup(EN, key) ?? fallback ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));
}

/** Whether a text exists, in the current language or in English. */
export const has = (key) => lookup(LANGUAGES[current], key) !== undefined || lookup(EN, key) !== undefined;
