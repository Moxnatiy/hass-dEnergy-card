// The energy flow's numbers and details.
import { test } from "node:test";
import assert from "node:assert/strict";

import { flowValues, flowDetails, flowEntities, lineText, temperature } from "../src/panels/flow.js";
import { gridPresent, outageSource, sourceOff, inverterOnline } from "../src/data/grid.js";
import { stateChanges } from "../src/data/outages.js";
import { DEFAULT_ENTITIES, resolveConfig, ENTITY_GROUPS, ENTITY_KEYS } from "../src/config.js";
import { forecastEntity, kilowattHours } from "../src/panels/summary.js";

test("temperatures: shown when there is a sensor, marked when too hot or too cold", () => {
  const d = flowDetails(hass({ "sensor.inverter_temperature": [64.3, "°C"], "sensor.inverter_battery_temperature": [3.2, "°C"] }), DEFAULT_ENTITIES);
  assert.deepEqual(d.inverterTemp, { text: "64 °C", level: "hot" });
  assert.deepEqual(d.batteryTemp, { text: "3.2 °C", level: "cold" });
  assert.deepEqual(temperature(hass({ "sensor.t": [25, "°C"] }), "sensor.t", 5, 45), { text: "25 °C", level: "" });
  assert.equal(temperature(hass({ "sensor.t": [120, "°F"] }), "sensor.t", 5, 45).level, "hot", "Fahrenheit is compared in Celsius");
});

test("the forecast: the configured sensor, else Forecast.Solar's or Solcast's; any energy unit", () => {
  const h = hass({ "sensor.solcast_pv_forecast_forecast_today": [18.2, "kWh"], "sensor.my_forecast": [9100, "Wh"] });
  assert.equal(forecastEntity(h, ""), "sensor.solcast_pv_forecast_forecast_today");
  assert.equal(forecastEntity(h, "sensor.my_forecast"), "sensor.my_forecast");
  assert.equal(kilowattHours(h, "sensor.my_forecast"), 9.1);
  assert.equal(forecastEntity(hass({}), ""), "", "no forecast: production alone");
});

const hass = (states) => ({
  states: Object.fromEntries(
    Object.entries(states).map(([id, [state, unit]]) => [id, { entity_id: id, state: String(state), attributes: unit ? { unit_of_measurement: unit } : {} }])
  ),
});

test("the home is the Load output; the consumers fed from the grid are the rest", () => {
  const v = flowValues(hass({ "sensor.inverter_load_power": [1800, "W"], "sensor.inverter_load_ups_power": [500, "W"] }), DEFAULT_ENTITIES);
  assert.deepEqual([v.home, v.gridLoad, v.hasGridLoad], [500, 1300, true]);
});

test("a sensor of the consumers fed from the grid is used as it is; several are added up", () => {
  const h = hass({ "sensor.inverter_load_power": [1800, "W"], "sensor.inverter_load_ups_power": [500, "W"], "sensor.grid_side": [900, "W"], "sensor.boiler": [2000, "W"] });
  const one = flowValues(h, { ...DEFAULT_ENTITIES, grid_load: "sensor.grid_side" });
  assert.deepEqual([one.home, one.gridLoad], [500, 900]);
  const two = resolveConfig({ entities: { grid_load: ["sensor.grid_side", "sensor.boiler", "sensor.gone"] } }).entities;
  assert.equal(flowValues(h, two).gridLoad, 2900, "a missing sensor is left out");
  assert.equal(flowEntities(h, two).gridLoadVal, "sensor.grid_side");
  assert.deepEqual(resolveConfig({ entities: { grid_load: "sensor.boiler" } }).entities.grid_load, ["sensor.boiler"], "one id is a list of one");
});

test("every live value has its group in the editor, once", () => {
  const grouped = ENTITY_GROUPS.flatMap(([, , keys]) => keys);
  assert.deepEqual([...grouped].sort(), [...ENTITY_KEYS].sort());
  assert.equal(new Set(grouped).size, grouped.length);
});

test("without the Load output the home takes the whole consumption, and there is no grid tile", () => {
  const v = flowValues(hass({ "sensor.inverter_load_power": [1800, "W"] }), DEFAULT_ENTITIES);
  assert.deepEqual([v.home, v.hasGridLoad], [1800, false]);
  const emptied = flowValues(hass({ "sensor.inverter_load_power": [1800, "W"], "sensor.inverter_load_ups_power": [500, "W"] }), { ...DEFAULT_ENTITIES, home: "" });
  assert.deepEqual([emptied.home, emptied.hasGridLoad], [1800, false]);
});

test("the earlier `ups` key is the home now", () => {
  assert.equal(resolveConfig({ entities: { ups: "sensor.load_port" } }).entities.home, "sensor.load_port");
  assert.equal(resolveConfig({ e: { ups: "sensor.old_port" } }).entities.home, "sensor.old_port");
  assert.equal(resolveConfig({ entities: { ups: "" } }).entities.home, "");
});

test("details: strings, phases and the battery's voltage, only for entities there are", () => {
  const h = hass({
    "sensor.inverter_pv1_voltage": [355.4, "V"],
    "sensor.inverter_pv1_current": [8.234, "A"],
    "sensor.inverter_pv2_voltage": [341, "V"],
    "sensor.inverter_grid_l1_power": [1250, "W"],
    "sensor.inverter_grid_l2_power": [-300, "W"],
    "sensor.inverter_battery_voltage": [51.27, "V"],
  });
  const d = flowDetails(h, DEFAULT_ENTITIES);
  assert.deepEqual(d.pv.map(lineText), ["PV1 355 V · 8.2 A", "PV2 341 V"]);
  assert.deepEqual(d.phases.map(phaseText), ["L1 1.25 kW", "L2 -300 W"]);
  assert.deepEqual(d.grid, [], "no grid voltage sensor");
  assert.deepEqual(d.battery.map(lineText), ["51.3 V"]);
  assert.equal(d.pv[0].parts[0].id, "sensor.inverter_pv1_voltage", "each figure knows its entity, to open it");
  const one = flowDetails(hass({ "sensor.inverter_pv1_voltage": [355, "V"], "sensor.inverter_pv1_current": [3, "A"] }), DEFAULT_ENTITIES);
  assert.deepEqual(one.pv.map(lineText), ["355 V · 3.0 A"], "one string goes without its name");
  assert.deepEqual(flowDetails(hass({}), DEFAULT_ENTITIES), { pv: [], grid: [], phases: [], battery: [], home: [], inverterTemp: null, inverterTemp2: null, batteryTemp: null });
  const home = flowDetails(hass({ "sensor.inverter_load_voltage": [230.4, "V"], "sensor.inverter_load_current": [3.66, "A"] }), DEFAULT_ENTITIES);
  assert.deepEqual(home.home.map(lineText), ["230 V · 3.7 A"]);
});

const phaseText = (p) => [p.label, p.power && p.power.text, p.voltage && p.voltage.text].filter(Boolean).join(" ").replace(/(W) (\d)/, "$1 · $2");

test("the grid's voltage beside its power, and each phase's voltage beside its power", () => {
  const d = flowDetails(
    hass({
      "sensor.inverter_grid_voltage": [231.4, "V"],
      "sensor.inverter_grid_l1_power": [400, "W"],
      "sensor.inverter_grid_l1_voltage": [229.6, "V"],
      "sensor.inverter_grid_l2_voltage": [232, "V"],
    }),
    DEFAULT_ENTITIES
  );
  assert.deepEqual(d.grid, [], "the phases show their voltages, so the grid's own is left out");
  assert.deepEqual(d.phases.map(phaseText), ["L1 400 W · 230 V", "L2 232 V"]);
  const single = flowDetails(hass({ "sensor.inverter_grid_voltage": [231.4, "V"] }), DEFAULT_ENTITIES);
  assert.deepEqual(single.grid.map(lineText), ["231 V"], "one phase: the voltage beside the power");
});

test("an inverted sign turns the direction round, not the figure shown", () => {
  const h = hass({ "sensor.inverter_battery_power": [-233, "W"], "sensor.inverter_grid_power": [400, "W"] });
  const usual = flowValues(h, DEFAULT_ENTITIES);
  assert.deepEqual([usual.battery, usual.batteryRaw, usual.grid], [-233, -233, 400], "− is charging, as Solarman signs it");
  const inverted = flowValues(h, DEFAULT_ENTITIES, { invert_battery: true, invert_grid: true });
  assert.deepEqual([inverted.battery, inverted.batteryRaw, inverted.grid], [233, -233, -400], "− is discharging now");
  assert.equal(resolveConfig({ invert_battery: true }).invert_battery, true);
  assert.equal(resolveConfig({}).invert_battery, false);
});

test("the grid's power is the sum of its phases when there are phase sensors", () => {
  const h = hass({
    "sensor.inverter_grid_power": [0, "W"],
    "sensor.inverter_grid_l1_power": [358, "W"],
    "sensor.inverter_grid_l2_power": [1510, "W"],
    "sensor.inverter_grid_l3_power": [1, "W"],
  });
  assert.equal(flowValues(h, DEFAULT_ENTITIES).grid, 1869);
  assert.equal(flowValues(hass({ "sensor.inverter_grid_power": [700, "W"] }), DEFAULT_ENTITIES).grid, 700, "no phases: the grid's own sensor");
  assert.equal(flowEntities(h, DEFAULT_ENTITIES).gridVal, "sensor.inverter_grid_power", "a click opens the grid's sensor while it exists");
});

test("the grid is there: its sensor, else any phase above 100 V; the inverter online by its readings", () => {
  const volts = (l1, l2, l3) =>
    hass({ "sensor.inverter_grid_l1_voltage": [l1, "V"], "sensor.inverter_grid_l2_voltage": [l2, "V"], "sensor.inverter_grid_l3_voltage": [l3, "V"] });
  assert.equal(gridPresent(volts(235, 227, 232), DEFAULT_ENTITIES), true);
  assert.equal(gridPresent(volts(0, 0, 3), DEFAULT_ENTITIES), false);
  assert.equal(gridPresent(hass({}), DEFAULT_ENTITIES), null, "nothing to tell by");
  const sensor = hass({ "binary_sensor.inverter_grid": ["off", ""], "sensor.inverter_grid_l1_voltage": [230, "V"] });
  assert.equal(gridPresent(sensor, DEFAULT_ENTITIES), false, "the grid sensor first");
  assert.equal(outageSource(volts(230, 230, 230), DEFAULT_ENTITIES, ""), "sensor.inverter_grid_l1_voltage");
  assert.equal(outageSource(sensor, DEFAULT_ENTITIES, ""), "binary_sensor.inverter_grid");
  assert.equal(sourceOff(volts(12, 0, 0), "sensor.inverter_grid_l1_voltage"), true);
  assert.equal(inverterOnline(hass({ "sensor.inverter_pv_power": [0, "W"] }), DEFAULT_ENTITIES), true, "no connection sensor: readings coming in");
  assert.equal(inverterOnline(hass({ "sensor.inverter_pv_power": ["unavailable", "W"] }), DEFAULT_ENTITIES), false);
});

test("a voltage sensor's history reads as on and off for the outages", () => {
  const rows = stateChanges([{ s: "231.4", lu: 0 }, { s: "0", lu: 60 }, { s: "0.5", lu: 90 }, { s: "229", lu: 600 }]);
  assert.deepEqual(rows.map((r) => r.s), ["on", "off", "on"]);
});
