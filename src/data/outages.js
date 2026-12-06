// Grid outages, counted from Home Assistant's history of the grid sensor, so
// the count survives an outage of the card or of the browser.

const DAY = 864e5;

/** Below this a voltage source reads as an outage (data/grid.js GRID_VOLTS). */
const GRID_VOLTS = 100;

/**
 * History rows as a list of state changes; repeated states are merged. A
 * voltage sensor's numbers become "on" (the grid is there) or "off".
 */
export function stateChanges(raw) {
  const rows = [];
  for (const x of raw || []) {
    const s = x.s !== undefined ? x.s : x.state;
    const when = x.lu !== undefined ? x.lu : x.last_updated !== undefined ? x.last_updated : x.last_changed;
    const t = typeof when === "number" ? when * 1000 : Date.parse(when);
    if (s === undefined || s === null || !Number.isFinite(t)) continue;
    const v = s === "" ? NaN : Number(s);
    const state = Number.isFinite(v) ? (v >= GRID_VOLTS ? "on" : "off") : String(s);
    const last = rows[rows.length - 1];
    if (!last || last.s !== state) rows.push({ s: state, t });
    else if (t < last.t) last.t = t;
  }
  return rows;
}

/**
 * Off-grid episodes within a window: from "off" to the next "on". A lost
 * connection ("unavailable") does not end an outage. Closed episodes shorter
 * than `minMinutes` are not counted; an open one always is.
 */
export function outageEpisodes(rows, minMinutes, windowStart, windowEnd, now = Date.now()) {
  const threshold = Math.max(0, minMinutes || 0) * 6e4;
  const episodes = [];
  let i = 0;
  while (i < rows.length) {
    if (rows[i].s !== "off") {
      i += 1;
      continue;
    }
    const from = rows[i].t;
    let to = now;
    let closed = false;
    let j = i + 1;
    for (; j < rows.length; j += 1) {
      if (rows[j].s === "on") {
        to = rows[j].t;
        closed = true;
        break;
      }
    }
    const a = Math.max(from, windowStart);
    const b = Math.min(closed ? to : now, windowEnd);
    if (b > a && (!closed || b - a >= threshold)) episodes.push({ from: a, to: b, open: !closed });
    i = closed ? j : rows.length;
  }
  return episodes;
}

/**
 * Episodes spread over `count` days from `firstDay`. Days before the oldest
 * history row (`firstRecord`) are marked unknown, so they do not read as days
 * without outages.
 */
export function outageDays(episodes, firstDay, count, firstRecord) {
  const days = [];
  for (let i = 0; i < count; i += 1) {
    const day = new Date(firstDay);
    day.setHours(0, 0, 0, 0);
    day.setDate(day.getDate() + i);
    const start = day.getTime();
    const end = start + DAY;
    const known = firstRecord === null || firstRecord === undefined ? true : end > firstRecord;
    const entry = { start, count: 0, minutes: 0, episodes: [], known };
    for (const ep of episodes) {
      const a = Math.max(ep.from, start);
      const b = Math.min(ep.to, end);
      if (b <= a) continue;
      entry.minutes += (b - a) / 6e4;
      if (ep.from >= start && ep.from < end) entry.count += 1;
      entry.episodes.push(ep);
    }
    days.push(entry);
  }
  return days;
}

/**
 * Outages of the grid sensor between two times, and when its history begins.
 * Eight hours before the window are read too, to see an outage that began
 * before it.
 */
export async function fetchOutages(hass, entityId, from, to, minMinutes) {
  if (!hass || !hass.connection || !entityId) return { episodes: [], firstRecord: null };
  try {
    const result = await hass.connection.sendMessagePromise({
      type: "history/history_during_period",
      start_time: new Date(from - 8 * 36e5).toISOString(),
      end_time: new Date(Math.min(to, Date.now())).toISOString(),
      entity_ids: [entityId],
      no_attributes: true,
      minimal_response: true,
    });
    const rows = stateChanges((result && result[entityId]) || []);
    return { episodes: outageEpisodes(rows, minMinutes, from, to), firstRecord: rows.length ? rows[0].t : null };
  } catch (err) {
    console.warn("[deye-station-card] outages", err && err.message);
    return { episodes: [], firstRecord: null };
  }
}
