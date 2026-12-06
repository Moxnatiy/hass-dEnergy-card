// The station's header: connection and capacity, and the grid outages of
// the selected day. A click on the outages opens their statistics.

import { t } from "../i18n.js";
import { esc, hm, duration, plural, dayMonth, ymd } from "../format.js";

export function headerMarkup(card) {
  const { title, capacity } = card.config;
  return `<div class="dsc-hw">
    <div class="dsc-hl">
      ${title ? `<div class="dsc-title">${esc(title)}</div>` : ""}
      <div class="dsc-st">
        <span class="dsc-link" data-k="link"><i class="dsc-dot" data-k="linkDot"></i><span data-k="linkText">—</span></span>
        ${capacity ? `<b>${esc(capacity)}</b>` : ""}
      </div>
    </div>
    <button type="button" class="dsc-hc" data-k="outages" title="${esc(t("stats.title"))}">
      <div class="dsc-st"><i class="dsc-dot" data-k="outDot"></i><span>${t("header.off_grid")}</span><b data-k="outTime">—</b><span data-k="outCount"></span></div>
      <div class="dsc-up" data-k="outList">—</div>
    </button>
  </div>`;
}

export function updateHeader(card) {
  const { hass, config } = card;
  const e = config.entities;
  const state = (id) => (id ? hass.states[id] : undefined);
  const online = state(e.connection)?.state === "on" || state(e.grid_connected)?.state === "on";
  card.$("linkDot")?.classList.toggle("off", !online);
  card.$("link")?.classList.toggle("off", !online);
  card.set("linkText", t(online ? "header.connected" : "header.disconnected"));
  drawOutages(card);
}

/** The selected day's outages: their total time, count and the latest few. */
export function drawOutages(card) {
  const box = card.$("outages");
  const data = card.data.outages;
  if (!box) return;
  box.hidden = !card.config.outage.entity;
  if (!data) return;
  const now = Date.now();
  const dayEnd = data.day + 864e5;
  const grid = card.hass.states[card.config.outage.entity];
  const off = grid?.state === "off" && now < dayEnd;
  const episodes = data.episodes.filter((ep) => ep.from < dayEnd && Math.min(ep.to, now) > data.day);
  // An outage that has just begun may not be in the recorder's history yet.
  if (off && now >= data.day && !episodes.some((ep) => ep.open)) {
    episodes.push({ from: Math.max(data.day, Date.parse(grid.last_changed) || now), to: now, open: true });
  }
  let minutes = 0;
  const parts = [];
  const tips = [];
  for (const ep of episodes) {
    // A running outage grows until now, or the day's end.
    const end = ep.open ? Math.min(now, dayEnd) : ep.to;
    const live = ep.open && now < dayEnd;
    minutes += (end - ep.from) / 6e4;
    parts.push(`${hm(ep.from)}–${live ? t("header.now") : hm(end)}`);
    tips.push(`${hm(ep.from)} → ${live ? t("header.now") : hm(end)} (${duration((end - ep.from) / 6e4)})`);
  }
  box.classList.toggle("off", off);
  card.set("outTime", minutes >= 0.5 ? duration(minutes) : "—");
  card.set("outCount", episodes.length ? `· ${plural("header.outages", episodes.length)}` : `· ${t("header.no_outages")}`);
  const today = ymd(new Date()) === ymd(new Date(data.day));
  const prefix = today ? "" : `${dayMonth(new Date(data.day))} · `;
  card.set(
    "outList",
    parts.length ? prefix + parts.slice(-4).reverse().join("  ·  ") : t(today ? "header.held_today" : "header.held_that_day")
  );
  const rule = t("header.outage_rule", { n: card.config.outage.min_minutes });
  box.title = `${tips.length ? `${tips.join("\n")}\n${rule}` : t("header.held_that_day")}\n${t("stats.title")} →`;
}
