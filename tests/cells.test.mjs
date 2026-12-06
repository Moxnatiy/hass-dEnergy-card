// The battery's cells: found by name or configured, highest and lowest, delta, cycles.
import { test } from "node:test";
import assert from "node:assert/strict";

import { cellEntities, readCells, deltaLevel } from "../src/data/cells.js";
import { resolveConfig } from "../src/config.js";

const hass = (states) => ({
  states: Object.fromEntries(
    Object.entries(states).map(([id, [state, unit]]) => [id, { entity_id: id, state: String(state), attributes: unit ? { unit_of_measurement: unit } : {} }])
  ),
});

const jk = (volts) =>
  Object.fromEntries(volts.map((v, i) => [`sensor.jk_bms_cell_voltage_${i + 1}`, [v, "V"]]));

test("cells are found by their names, in order, with the delta and cycles beside them", () => {
  const h = hass({
    ...jk([3.31, 3.32, 3.3, 3.33, 3.31, 3.32, 3.31, 3.32]),
    "sensor.jk_bms_cell_voltage_10": [3.3, "V"],
    "sensor.jk_bms_delta_cell_voltage": [0.03, "V"],
    "sensor.jk_bms_charging_cycles": [153, ""],
    "sensor.jk_bms_cycle_capacity": [1200, "Ah"],
    "sensor.phone_cell_1": [-80, "dBm"],
  });
  const e = cellEntities(h, {});
  assert.equal(e.cells.length, 9);
  assert.deepEqual(e.cells.slice(-2), ["sensor.jk_bms_cell_voltage_8", "sensor.jk_bms_cell_voltage_10"], "sorted by number, not by text");
  assert.equal(e.delta, "sensor.jk_bms_delta_cell_voltage");
  assert.equal(e.cycles, "sensor.jk_bms_charging_cycles", "not the cycle capacity");
});

test("readings: highest and lowest marked, delta in mV from its sensor or the cells", () => {
  const h = hass({ ...jk([3.31, 3.33, 3.29, 3.31]), "sensor.jk_bms_charging_cycles": [153.0, ""] });
  const r = readCells(h, {});
  assert.deepEqual([r.maxN, r.minN], [2, 3]);
  assert.equal(Math.round(r.delta), 40, "worked out from the cells");
  assert.equal(r.cycles, 153);
  const mv = readCells(hass({ ...jk([3.3, 3.31]), "sensor.jk_bms_delta_cell_voltage": [12, "mV"] }), {});
  assert.equal(mv.delta, 12);
});

test("configured cells come first; cells in mV are read in V", () => {
  const h = hass({ "sensor.a": [3305, "mV"], "sensor.b": [3.31, "V"], ...jk([3.2, 3.2]) });
  const r = readCells(h, { cells: ["sensor.a", "sensor.b"] });
  assert.deepEqual(r.cells.map((c) => c.v), [3.305, 3.31]);
  assert.equal(readCells(hass({}), {}), null, "no cells, no block");
  assert.deepEqual(resolveConfig({ battery_cells: { cells: "sensor.a" } }).battery_cells, { cells: ["sensor.a"], delta: "", cycles: "" });
});

test("the delta's colour: fine, watch, too wide", () => {
  assert.deepEqual([deltaLevel(8), deltaLevel(30), deltaLevel(80), deltaLevel(null)], ["ok", "warn", "bad", ""]);
});
