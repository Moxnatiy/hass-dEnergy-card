// Statistics, history and outages: the numbers behind the charts.
import { test } from "node:test";
import assert from "node:assert/strict";

import { bucketStatistics, sumStatistics, energySplit, periodBounds, statisticsRange } from "../src/data/statistics.js";
import { parseHistory, resample, cleanSeries } from "../src/data/history.js";
import { stateChanges, outageEpisodes, outageDays } from "../src/data/outages.js";
import { periodOptions, periodValue, pickPeriod, shiftPeriod, isCurrent } from "../src/panels/period.js";
import { setLanguage } from "../src/i18n.js";

test("the period dropdown: months and years newest first, the chosen one always there", () => {
  setLanguage("uk");
  const now = new Date(2026, 10, 30);
  const month = { mode: "month", date: new Date(2026, 10, 5), year: 2026 };
  const options = periodOptions(month, now);
  assert.equal(options[0].value, "2026-11");
  assert.match(options[0].label, /^Листопад 2026/);
  assert.equal(periodValue(month), "2026-11");
  const old = { mode: "month", date: new Date(2015, 2, 1), year: 2026 };
  assert.ok(periodOptions(old, now).some((o) => o.value === "2015-03"), "an older month the arrows reached");
  const lifetime = { mode: "lifetime", date: now, year: 2026 };
  const years = periodOptions(lifetime, now);
  assert.deepEqual([years[0].value, years.at(-1).value], ["2026", "2000"]);
  assert.equal(years[0].label, "До 2026");
  assert.ok(pickPeriod(month, "2025-02", now));
  assert.equal(periodValue(month), "2025-02");
  assert.ok(!pickPeriod(month, "nonsense", now));
  shiftPeriod(month, 100, now);
  assert.ok(isCurrent(month, now), "never past now");
  setLanguage("en");
});

const at = (y, m, d, h = 0) => new Date(y, m, d, h).getTime();

test("a month's statistics land on their days", () => {
  const stats = { "sensor.p": [{ start: at(2026, 10, 1), change: 5 }, { start: at(2026, 10, 30), change: 7.256 }, { start: at(2026, 9, 31), change: 99 }] };
  const b = bucketStatistics(stats, ["sensor.p"], "month", new Date(2026, 10, 15), 2026);
  assert.equal(b.labels.length, 30);
  assert.equal(b.values["sensor.p"][0], 5);
  assert.equal(b.values["sensor.p"][29], 7.26);
  assert.equal(b.values["sensor.p"].reduce((a, v) => a + v, 0), 12.26, "October is not counted in November");
  assert.equal(b.unit, "kWh");
});

test("the lifetime view has a column per year with data, in MWh", () => {
  const stats = { "sensor.p": [{ start: at(2024, 0, 1), change: 1000 }, { start: at(2026, 0, 1), change: 500 }], "sensor.q": [{ start: at(2025, 0, 1), change: 1 }] };
  const b = bucketStatistics(stats, ["sensor.p", "sensor.q"], "lifetime", new Date(), 2026);
  assert.deepEqual(b.labels, ["2024", "2025", "2026"]);
  assert.equal(b.unit, "MWh");
  assert.equal(b.divisor, 1000);
});

test("negative changes (a counter reset) do not subtract", () => {
  const b = bucketStatistics({ "sensor.p": [{ start: at(2026, 0, 3), change: -40 }] }, ["sensor.p"], "year", new Date(2026, 5, 1), 2026);
  assert.equal(b.values["sensor.p"][0], 0);
});

test("energy is split the way DeyeCloud does it", () => {
  const s = energySplit({ production: 30, battery_discharge: 5, grid_import: 4, consumption: 20, battery_charge: 8, grid_export: 6 });
  assert.equal(s.fromDischarge, 5);
  assert.equal(s.fromProduction, 15);
  assert.equal(s.fromGrid, 0);
  assert.equal(s.toGrid, 6);
  assert.equal(s.toBattery, 9); // 30 − 15 consumed − 6 exported
  const short = energySplit({ production: 2, battery_discharge: 1, grid_import: 7, consumption: 10, battery_charge: 0, grid_export: 0 });
  assert.equal(short.fromGrid, 7);
});

test("period sums count only the period", () => {
  const stats = { "sensor.p": [{ start: at(2026, 10, 2), change: 3 }, { start: at(2026, 9, 2), change: 50 }] };
  const { from, to } = periodBounds("month", new Date(2026, 10, 20), 2026, at(2026, 10, 25));
  assert.deepEqual(sumStatistics(stats, { production: "sensor.p", grid_export: "" }, from, to), { production: 3, grid_export: 0 });
});

test("statistics are asked for by day, month or year", () => {
  assert.equal(statisticsRange("month", new Date(2026, 1, 10), 2026).period, "day");
  assert.equal(statisticsRange("year", new Date(2026, 1, 10), 2026).period, "month");
  assert.equal(statisticsRange("lifetime", new Date(), 2025).period, "year");
});

test("compressed websocket history is read, non-numbers dropped", () => {
  const h = parseHistory({ "sensor.p": [{ s: "100", lu: 1000 }, { s: "unavailable", lu: 1010 }, { s: "120.5", lu: 1020 }] });
  assert.deepEqual(h["sensor.p"], [{ t: 1000000, v: 100 }, { t: 1020000, v: 120.5 }]);
});

test("resampling averages powers in five minutes and carries the last value on", () => {
  const base = 300000 * 1000;
  const pts = [{ t: base + 1000, v: 100 }, { t: base + 2000, v: 300 }];
  const out = resample(pts, true, base + 300000 * 3);
  assert.equal(out[0].v, 200);
  assert.equal(out.length, 4, "carried on to the end");
  assert.equal(resample(pts, false, 0)[0].v, 300, "the last value, for a charge level");
});

test("a lone spike is dropped, a steady rise kept", () => {
  const pts = [0, 100, 148000000, 120, 130].map((v, i) => ({ t: i * 1000, v }));
  assert.deepEqual(cleanSeries(pts, false).map((p) => p.v), [0, 100, 120, 130]);
  const soc = [50, 51, 99, 52].map((v, i) => ({ t: i, v }));
  assert.deepEqual(cleanSeries(soc, true).map((p) => p.v), [50, 51, 52]);
});

test("outages run from off to on; unavailable does not end one; short ones are ignored", () => {
  const rows = stateChanges([
    { s: "on", lu: 0 },
    { s: "off", lu: 600 },
    { s: "unavailable", lu: 900 },
    { s: "on", lu: 1800 }, // 20 min outage
    { s: "off", lu: 3600 },
    { s: "on", lu: 3660 }, // 1 min: ignored with a 2 min threshold
    { s: "off", lu: 7200 }, // still off
  ]);
  const eps = outageEpisodes(rows, 2, 0, 10000 * 1000, 9000 * 1000);
  assert.equal(eps.length, 2);
  assert.deepEqual([eps[0].from, eps[0].to, eps[0].open], [600000, 1800000, false]);
  assert.deepEqual([eps[1].from, eps[1].to, eps[1].open], [7200000, 9000000, true]);
});

test("outage days: minutes and counts per day; days before history are unknown", () => {
  const d0 = at(2026, 10, 1);
  const eps = [{ from: d0 + 23 * 36e5, to: d0 + 25 * 36e5, open: false }]; // across midnight
  const days = outageDays(eps, d0, 3, d0 + 864e5 + 1);
  assert.equal(days[0].known, false);
  assert.equal(days[0].minutes, 60);
  assert.equal(days[0].count, 1);
  assert.equal(days[1].minutes, 60);
  assert.equal(days[1].count, 0, "counted on the day it began");
});
