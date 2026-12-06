// The battery's cells, from the BMS: each cell's voltage, the spread between
// the highest and the lowest (delta), and the charge cycles.
//
// The cell sensors are the ones configured, or else found by their names:
// BMS integrations (JK, Daly, Seplos and others) call them …cell_voltage_1,
// …cell_1_voltage and the like. The delta and the cycles are looked for next
// to them, and the delta is worked out from the cells when there is no sensor.

import { toNumber } from "../format.js";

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
export function cellEntities(hass, configured = {}) {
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
export function readCells(hass, configured) {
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
    // The sensors behind them, opened by a click (none when worked out).
    deltaId: entities.delta && hass.states[entities.delta] ? entities.delta : "",
    cyclesId: entities.cycles && hass.states[entities.cycles] ? entities.cycles : "",
  };
}

/** How the spread reads: fine under 20 mV, watch under 50, too wide above. */
export const deltaLevel = (mv) => (mv === null ? "" : mv < 20 ? "ok" : mv < 50 ? "warn" : "bad");
