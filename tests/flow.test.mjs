// The energy flow's numbers and details.
import { test } from "node:test";
import assert from "node:assert/strict";

import { flowValues, flowDetails, temperature } from "../src/panels/flow.js";
import { DEFAULT_ENTITIES, resolveConfig } from "../src/config.js";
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

test("a sensor of the consumers fed from the grid is used as it is", () => {
  const v = flowValues(
    hass({ "sensor.inverter_load_power": [1800, "W"], "sensor.inverter_load_ups_power": [500, "W"], "sensor.grid_side": [900, "W"] }),
    { ...DEFAULT_ENTITIES, grid_load: "sensor.grid_side" }
  );
  assert.deepEqual([v.home, v.gridLoad], [500, 900]);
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
  assert.deepEqual(d.pv, ["PV1 355 V · 8.2 A", "PV2 341 V"]);
  assert.deepEqual(d.phases, ["L1  1.25 kW", "L2  -300 W"]);
  assert.deepEqual(d.grid, [], "no grid voltage sensor");
  assert.deepEqual(d.battery, ["51.3 V"]);
  const one = flowDetails(hass({ "sensor.inverter_pv1_voltage": [355, "V"], "sensor.inverter_pv1_current": [3, "A"] }), DEFAULT_ENTITIES);
  assert.deepEqual(one.pv, ["355 V · 3.0 A"], "one string goes without its name");
  assert.deepEqual(flowDetails(hass({}), DEFAULT_ENTITIES), { pv: [], grid: [], phases: [], battery: [], home: [], inverterTemp: null, batteryTemp: null });
  const home = flowDetails(hass({ "sensor.inverter_load_voltage": [230.4, "V"], "sensor.inverter_load_current": [3.66, "A"] }), DEFAULT_ENTITIES);
  assert.deepEqual(home.home, ["230 V · 3.7 A"]);
});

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
  assert.deepEqual(d.phases, ["L1  400 W · 230 V", "L2  232 V"]);
  const single = flowDetails(hass({ "sensor.inverter_grid_voltage": [231.4, "V"] }), DEFAULT_ENTITIES);
  assert.deepEqual(single.grid, ["231 V"], "one phase: the voltage beside the power");
});
