// The power profile's data: Home Assistant's state history over the
// websocket, resampled the way DeyeCloud draws it.

import { toNumber } from "../format.js";

/**
 * States of entities between two times: { entity_id: [{ t, v }] } with t in
 * ms. Only numeric states are kept.
 */
export async function fetchHistory(hass, entityIds, start, end) {
  const ids = [...new Set(entityIds.filter(Boolean))];
  if (!hass || !hass.connection || !ids.length) return {};
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "history/history_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      entity_ids: ids,
      minimal_response: true,
      no_attributes: true,
      significant_changes_only: false,
    });
    return parseHistory(result || {});
  } catch (err) {
    console.warn("[deye-station-card] history", err && err.message);
    return {};
  }
}

/** The websocket's compressed rows ({ s, lu } with lu in seconds) as points. */
export function parseHistory(result) {
  const out = {};
  for (const [id, rows] of Object.entries(result)) {
    const points = [];
    for (const row of rows || []) {
      const v = toNumber(row.s ?? row.state);
      const when = row.lu ?? row.lc ?? row.last_updated ?? row.last_changed;
      const t = typeof when === "number" ? when * 1000 : Date.parse(when);
      if (v === null || !Number.isFinite(t)) continue;
      points.push({ t, v });
    }
    out[id] = points;
  }
  return out;
}

/**
 * Five-minute buckets, as on DeyeCloud: the mean for a power, the last value
 * for a charge level. A pause without new states is not missing data, since
 * the sensor keeps its state, so the last value is carried on up to `until`
 * and the line does not break.
 */
export function resample(points, average, until) {
  if (!points.length) return [];
  const B = 300000;
  const buckets = new Map();
  let first = Infinity;
  let last = -Infinity;
  for (const p of points) {
    if (!Number.isFinite(p.v)) continue;
    const k = Math.floor(p.t / B);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(p.v);
    first = Math.min(first, p.t);
    last = Math.max(last, p.t);
  }
  if (last === -Infinity) return [];
  if (until && until > last) last = until;
  const out = [];
  let value = null;
  for (let k = Math.floor(first / B); k <= Math.floor(last / B); k += 1) {
    const values = buckets.get(k);
    if (values && values.length) value = average ? values.reduce((a, b) => a + b, 0) / values.length : values[values.length - 1];
    if (value !== null) out.push({ t: k * B + B / 2, v: value });
  }
  return out;
}

/**
 * Drop impossible values a data logger sometimes reports (a single 148 MW on
 * the grid, solar power at midnight): they stretch the axis and flatten the
 * chart. Cut at a hard limit, and drop single spikes that neither neighbour
 * confirms.
 */
export function cleanSeries(points, percent) {
  if (!Array.isArray(points) || points.length < 3) return points || [];
  const sorted = points.map((p) => Math.abs(p.v)).sort((a, b) => a - b);
  const quantile = (q) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * q))] || 0;
  const hard = percent ? 120 : Math.max(40000, quantile(0.995) * 8);
  const spike = percent ? 15 : Math.max(500, quantile(0.5) * 5);
  return points.filter((p, i) => {
    if (Math.abs(p.v) > hard) return false;
    const prev = points[i - 1];
    const next = points[i + 1];
    return !(prev && next && Math.abs(p.v - prev.v) > spike && Math.abs(p.v - next.v) > spike);
  });
}
