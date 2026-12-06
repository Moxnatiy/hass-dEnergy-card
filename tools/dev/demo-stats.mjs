#!/usr/bin/env node
// Past statistics for the demo inverter (tools/dev/deye_demo.yaml): one row a
// day for each energy counter, from FROM up to yesterday, with a seasonal
// production and a steady consumption. Prints the counters' final totals,
// which the demo's template sensors start from, and writes the rows for
// Home Assistant's recorder/import_statistics as JSON.
//
//   node tools/dev/demo-stats.mjs <out.json>

import { writeFileSync } from "node:fs";

const FROM = new Date(2025, 0, 1);
const out = process.argv[2] || "demo-stats.json";

let seed = 20260101;
const random = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};

const KEYS = ["production", "load_consumption", "battery_discharge", "battery_charge", "energy_import", "energy_export"];
const totals = Object.fromEntries(KEYS.map((k) => [k, 0]));
const rows = Object.fromEntries(KEYS.map((k) => [k, []]));

const today = new Date();
today.setHours(0, 0, 0, 0);
for (let d = new Date(FROM); d < today; d.setDate(d.getDate() + 1)) {
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dayOfYear = Math.floor((start - new Date(d.getFullYear(), 0, 1).getTime()) / 864e5);
  const season = Math.max(0, Math.sin((Math.PI * (dayOfYear - 20)) / 330));
  const cloud = 0.55 + 0.45 * random();
  const production = (5 + 27 * season) * cloud;
  const consumption = 14 + 8 * (1 - season) + 4 * random();
  const direct = Math.min(production * 0.55, consumption);
  const charge = Math.min(production - direct, 9);
  const exported = Math.max(0, production - direct - charge);
  const discharge = charge * 0.9;
  const imported = Math.max(0, consumption - direct - discharge);
  const day = { production, load_consumption: consumption, battery_discharge: discharge, battery_charge: charge, energy_import: imported, energy_export: exported };
  // One row a day, at noon: safe from daylight saving changes.
  const iso = new Date(start + 12 * 36e5).toISOString();
  for (const k of KEYS) {
    totals[k] = Math.round((totals[k] + day[k]) * 1000) / 1000;
    rows[k].push({ start: iso, sum: totals[k], state: totals[k] });
  }
}

writeFileSync(out, JSON.stringify(rows));
console.log(`${rows.production.length} days written to ${out}`);
for (const k of KEYS) console.log(`${k}: ${totals[k]}`);
