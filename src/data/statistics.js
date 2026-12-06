// The history chart and the rings: Home Assistant's long-term statistics of
// the energy counters, over a month (by day), a year (by month) or the whole
// lifetime (by year), as DeyeCloud shows them.

/** The three views: a month by day, a year by month, every year. */
export const MODES = ["month", "year", "lifetime"];

const DAY = 864e5;

/** Changes of counters: { id: [{ start (ms), change }] }. */
export async function fetchStatistics(hass, period, start, end, ids) {
  const list = [...new Set(ids.filter(Boolean))];
  if (!hass || !hass.connection || !list.length) return {};
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "recorder/statistics_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      statistic_ids: list,
      period,
      types: ["change"],
    });
    return result || {};
  } catch (err) {
    console.warn("[deye-station-card] statistics", err && err.message);
    return {};
  }
}

const startOf = (row) => (typeof row.start === "number" ? row.start : Date.parse(row.start));

/**
 * The period a view covers, and how the statistics are asked for.
 * `date` picks the month or the year; for the lifetime, `year` is the last one.
 * A two-day margin on each side catches statistics stored in UTC.
 */
export function statisticsRange(mode, date, year, now = Date.now()) {
  if (mode === "lifetime") {
    return { period: "year", start: new Date(2000, 0, 1), end: new Date(Math.min(now, new Date(year + 1, 0, 1).getTime())) };
  }
  if (mode === "year") {
    const y = date.getFullYear();
    return { period: "month", start: new Date(new Date(y, 0, 1).getTime() - 2 * DAY), end: new Date(new Date(y + 1, 0, 1).getTime() + 2 * DAY) };
  }
  const y = date.getFullYear();
  const m = date.getMonth();
  const monthEnd = new Date(y, m + 1, 1).getTime();
  return { period: "day", start: new Date(new Date(y, m, 1).getTime() - 2 * DAY), end: new Date(Math.min(now, monthEnd) + 2 * DAY) };
}

/**
 * The chart's columns and each counter's value per column.
 * Returns { mode, labels, unit, divisor, values: { id: [kWh per column] } }.
 */
export function bucketStatistics(stats, ids, mode, date, year) {
  const out = { mode, labels: [], unit: "kWh", divisor: 1, values: {} };
  let indexOf;
  if (mode === "lifetime") {
    out.unit = "MWh";
    out.divisor = 1000;
    const years = new Set();
    for (const id of ids) {
      for (const row of stats[id] || []) {
        const y = new Date(startOf(row)).getFullYear();
        if (y >= 2000 && y <= year) years.add(y);
      }
    }
    const sorted = [...years].sort((a, b) => a - b);
    out.labels = sorted.map(String);
    indexOf = (d) => sorted.indexOf(d.getFullYear());
  } else if (mode === "year") {
    const y = date.getFullYear();
    out.labels = Array.from({ length: 12 }, (_, i) => String(i + 1));
    indexOf = (d) => (d.getFullYear() === y ? d.getMonth() : -1);
  } else {
    const y = date.getFullYear();
    const m = date.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    out.labels = Array.from({ length: days }, (_, i) => String(i + 1));
    indexOf = (d) => (d.getFullYear() === y && d.getMonth() === m ? d.getDate() - 1 : -1);
  }
  for (const id of ids) {
    const column = out.labels.map(() => 0);
    for (const row of stats[id] || []) {
      const k = indexOf(new Date(startOf(row)));
      if (k >= 0 && k < column.length) column[k] += Math.max(0, row.change || 0);
    }
    out.values[id] = column.map((v) => Math.round(v * 100) / 100);
  }
  return out;
}

/** The period a view covers, in ms: [from, to). */
export function periodBounds(mode, date, year, now = Date.now()) {
  if (mode === "month") {
    return { from: new Date(date.getFullYear(), date.getMonth(), 1).getTime(), to: Math.min(now, new Date(date.getFullYear(), date.getMonth() + 1, 1).getTime()) };
  }
  if (mode === "year") {
    return { from: new Date(date.getFullYear(), 0, 1).getTime(), to: Math.min(now, new Date(date.getFullYear() + 1, 0, 1).getTime()) };
  }
  return { from: new Date(2000, 0, 1).getTime(), to: Math.min(now, new Date(year + 1, 0, 1).getTime()) };
}

/** Each counter's total between two times, in kWh. */
export function sumStatistics(stats, energy, from, to) {
  const sums = {};
  for (const [key, id] of Object.entries(energy)) {
    sums[key] = 0;
    for (const row of stats[id] || []) {
      const t = startOf(row);
      // An hour of slack: a statistic's start is in UTC.
      if (t < from - 36e5 || t >= to + 36e5) continue;
      sums[key] += Math.max(0, row.change || 0);
    }
  }
  return sums;
}

/**
 * Where the load's energy came from and where the production went, by
 * DeyeCloud's rule: the load takes the battery's discharge first, then the
 * production, and the grid covers the rest; the production is consumed, sent
 * to the grid or charges the battery.
 */
export function energySplit(s) {
  const fromDischarge = Math.min(s.battery_discharge, s.consumption);
  const fromProduction = Math.min(s.production, Math.max(0, s.consumption - fromDischarge));
  const fromGrid = Math.max(0, s.consumption - fromDischarge - s.production);
  return {
    load: s.consumption,
    production: s.production,
    fromProduction,
    fromDischarge,
    fromGrid,
    toBattery: Math.max(0, s.production - fromProduction - s.grid_export),
    toGrid: s.grid_export,
  };
}
