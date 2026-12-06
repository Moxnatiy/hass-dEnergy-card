// The configuration: defaults, and the older card's format still working.
import { test } from "node:test";
import assert from "node:assert/strict";

import { migrate, resolveConfig, DEFAULT_ENTITIES, DEFAULT_ENERGY } from "../src/config.js";

test("an empty configuration takes the Solarman entity ids", () => {
  const c = resolveConfig({ type: "custom:deye-station-card" });
  assert.deepEqual(c.entities, DEFAULT_ENTITIES);
  assert.deepEqual(c.energy, DEFAULT_ENERGY);
  assert.equal(c.outage.entity, "", "empty: chosen at run time (data/grid.js outageSource)");
  assert.equal(c.outage.min_minutes, 2);
  assert.deepEqual(c.profile.map((s) => [s.key, s.entity, s.unit]), [
    ["pv", "sensor.inverter_pv_power", "kW"],
    ["grid", "sensor.inverter_grid_power", "kW"],
    ["battery", "sensor.inverter_battery_power", "kW"],
    ["load", "sensor.inverter_load_power", "kW"],
    ["battery_soc", "sensor.inverter_battery", "%"],
  ]);
  assert.deepEqual(c.history.map((s) => s.direction), ["up", "up", "up", "down", "down", "down"]);
});

test("the default chart series follow changed entities", () => {
  const c = resolveConfig({ entities: { pv: "sensor.my_pv" }, energy: { production: "sensor.my_total" } });
  assert.equal(c.profile[0].entity, "sensor.my_pv");
  assert.equal(c.history[0].entity, "sensor.my_total");
});

test("an emptied entity turns its value off, and its default series with it", () => {
  const c = resolveConfig({ entities: { home: "", battery_soc: "" } });
  assert.equal(c.entities.home, "");
  assert.ok(!c.profile.some((s) => s.key === "battery_soc"));
});

test("the older card's configuration is converted", () => {
  const old = {
    type: "custom:deye-station-card",
    title: "My station",
    capacity: "6kWp",
    tabs: [],
    e: { gridOn: "binary_sensor.grid", bat: "sensor.bat", totGen: "sensor.gen_total", totLoad: "sensor.load_total", pv1: "sensor.unused" },
    outage: { entity: "", days: 8, minMinutes: 5 },
    profile: [["Сонце", "sensor.pv", "#FFC225"], ["Заряд", "sensor.soc", "#2F6CE0", "%"]],
    history: [
      ["A", "sensor.a", "#111111", 1],
      ["B", "sensor.b", "#222222", 1],
      ["C", "sensor.c", "#333333", 1],
      ["D", "sensor.d", "#444444", -1],
      ["E", "sensor.e", "#555555", -1],
      ["F", "sensor.f", "#666666", -1],
    ],
  };
  const m = migrate(old);
  assert.equal(m.e, undefined);
  assert.equal(m.tabs, undefined);
  assert.equal(m.entities.grid_connected, "binary_sensor.grid");
  assert.equal(m.entities.battery, "sensor.bat");
  assert.equal(m.entities.pv1, undefined);
  assert.deepEqual(m.outage, { entity: "", min_minutes: 5 });
  assert.deepEqual(m.profile[1], { name: "Заряд", entity: "sensor.soc", color: "#2F6CE0", unit: "%" });
  assert.deepEqual(m.history[3], { name: "D", entity: "sensor.d", color: "#444444", direction: "down" });
  // The rings took their counters from the history list by position.
  assert.deepEqual(m.energy, {
    production: "sensor.gen_total",
    consumption: "sensor.load_total",
    battery_discharge: "sensor.b",
    grid_import: "sensor.c",
    battery_charge: "sensor.e",
    grid_export: "sensor.f",
  });
  const c = resolveConfig(old);
  assert.equal(c.entities.grid_connected, "binary_sensor.grid", "the outages then follow this grid sensor");
  assert.equal(c.title, "My station");
});

test("migrating twice changes nothing", () => {
  const once = migrate({ e: { gridOn: "binary_sensor.g" }, profile: [["P", "sensor.p", "#FFFFFF"]] });
  assert.deepEqual(migrate(once), once);
});

test("series without an entity are kept for the editor but not drawn; colours filled in", () => {
  const raw = { profile: [{ entity: "" }, { entity: "sensor.x" }] };
  assert.equal(migrate(raw).profile.length, 2, "a new row in the editor stays");
  const c = resolveConfig(raw);
  assert.equal(c.profile.length, 1);
  assert.ok(/^#/.test(c.profile[0].color));
  assert.equal(resolveConfig({ profile: [{ entity: "" }] }).profile.length, 5, "only empty rows: the defaults");
});
