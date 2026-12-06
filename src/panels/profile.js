// The power profile of a day: power lines in kW on the left axis, the
// battery's charge in % on the right one.

import { t } from "../i18n.js";
import { esc, pad, ymd } from "../format.js";
import { resample } from "../data/history.js";
import { mountDate } from "./ha-pickers.js";

const HEIGHT = 246;
// Room on top for the axes' units above their highest figures.
const MARGIN = { left: 44, right: 40, top: 22, bottom: 26 };
const DAY = 864e5;

export function profileMarkup(card) {
  const legend = card.config.profile
    .map(
      (s, i) =>
        `<button type="button" class="dsc-lgi${card.hiddenSeries.profile.has(i) ? " off" : ""}" data-series="${i}"><i class="dsc-lgd" style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "profile"))}</button>`
    )
    .join("");
  return `<div class="dsc-pt">${t("profile.title")}<span class="sp"></span>
    <span class="dsc-dnav">
      <button type="button" class="dsc-chev" data-k="dayPrev" aria-label="${t("period.previous")}">‹</button>
      <span class="dsc-pick" data-k="dayPick"></span>
      <button type="button" class="dsc-chev" data-k="dayNext" aria-label="${t("period.next")}">›</button>
    </span></div>
  <div class="dsc-lg">${legend}</div>
  <div class="dsc-chart" data-k="profileChart"><div class="dsc-tip" data-k="profileTip"></div></div>`;
}

const dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** The lines to draw: hidden ones left out, power in kW, resampled. */
function lines(card) {
  const day = dayStart(card.view.day);
  const now = Date.now();
  const until = now >= day && now < day + DAY ? now : day + DAY;
  return card.config.profile
    .map((s, i) => ({ s, i }))
    .filter(({ i }) => !card.hiddenSeries.profile.has(i))
    .map(({ s, i }) => {
      const percent = s.unit === "%";
      const raw = (card.data.profile[s.entity] || []).map((p) => ({ t: p.t, v: percent ? p.v : p.v / 1000 }));
      return { i, color: s.color, percent, points: resample(raw, !percent, until).filter((p) => p.t >= day && p.t <= day + DAY) };
    })
    .filter((line) => line.points.length);
}

export function drawProfile(card) {
  const box = card.$("profileChart");
  syncDay(card);
  const next = card.$("dayNext");
  if (next) next.disabled = ymd(card.view.day) >= ymd(new Date());
  if (!box) return;
  const W = box.clientWidth || 620;
  const H = HEIGHT;
  const { left: ml, right: mr, top: mt, bottom: mb } = MARGIN;
  const d0 = dayStart(card.view.day);
  const series = lines(card);
  const X = (time) => ml + ((time - d0) / DAY) * (W - ml - mr);
  const kw = series.filter((l) => !l.percent).flatMap((l) => l.points.map((p) => Math.abs(p.v)));
  const kmax = Math.max(0.6, ...kw) * 1.15;
  const Y = (v) => mt + (1 - (v + kmax) / (2 * kmax)) * (H - mt - mb);
  // The % axis runs to 110, so a full battery does not lie on the top edge.
  const YP = (v) => mt + (1 - v / 110) * (H - mt - mb);
  const hasPercent = series.some((l) => l.percent);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for (let h = 0; h <= 24; h += 3) {
    const x = ml + (h / 24) * (W - ml - mr);
    svg += `<line x1="${x}" y1="${mt}" x2="${x}" y2="${H - mb}" stroke="var(--bd)"/>`;
    svg += `<text x="${x}" y="${H - mb + 15}" fill="var(--tx3)" font-size="10.5" text-anchor="middle">${pad(h % 24)}:00</text>`;
  }
  for (let i = 0; i <= 4; i += 1) {
    const v = -kmax + (2 * kmax * i) / 4;
    const y = Y(v);
    svg += `<line x1="${ml}" y1="${y}" x2="${W - mr}" y2="${y}" stroke="var(--bd)"/>`;
    svg += `<text x="${ml - 6}" y="${y + 3.5}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1)}</text>`;
  }
  svg += `<text x="${ml - 6}" y="${mt - 12}" fill="var(--tx3)" font-size="10" text-anchor="end">kW</text>`;
  if (hasPercent) {
    for (let p = 0; p <= 100; p += 25) svg += `<text x="${W - mr + 6}" y="${(YP(p) + 3.5).toFixed(1)}" fill="var(--tx3)" font-size="10.5">${p}</text>`;
    svg += `<text x="${W - mr + 6}" y="${mt - 12}" fill="var(--tx3)" font-size="10">%</text>`;
  }
  for (const line of series) {
    const y = (v) => (line.percent ? YP(v) : Y(v));
    let d = "";
    let last = null;
    for (const p of line.points) {
      // A gap in the data over half an hour starts a new line.
      d += `${last !== null && p.t - last <= 30 * 6e4 ? " L " : " M "}${X(p.t).toFixed(1)},${y(p.v).toFixed(1)}`;
      last = p.t;
    }
    svg += `<path d="${d}" fill="none" stroke="${esc(line.color)}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const end = line.points[line.points.length - 1];
    svg += `<circle cx="${X(end.t)}" cy="${y(end.v)}" r="2.6" fill="${esc(line.color)}"/>`;
  }
  if (!series.length) {
    svg += `<text x="${W / 2}" y="${H / 2}" fill="var(--tx3)" font-size="12" text-anchor="middle">${t("chart.no_data")}</text>`;
  }
  svg += "</svg>";
  box.querySelector("svg")?.remove();
  box.insertAdjacentHTML("afterbegin", svg);
}

export function bindProfile(card) {
  for (const el of card.root.querySelectorAll(".dsc-lgi[data-series]")) {
    el.addEventListener("click", () => {
      const i = Number(el.dataset.series);
      if (card.hiddenSeries.profile.has(i)) card.hiddenSeries.profile.delete(i);
      else card.hiddenSeries.profile.add(i);
      el.classList.toggle("off", card.hiddenSeries.profile.has(i));
      drawProfile(card);
    });
  }
  const shift = (n) => {
    const d = new Date(card.view.day);
    d.setDate(d.getDate() + n);
    if (dayStart(d) > Date.now()) return;
    card.pickDay(d);
  };
  card.$("dayPrev")?.addEventListener("click", () => shift(-1));
  card.$("dayNext")?.addEventListener("click", () => shift(1));
  syncDay(card);
  bindTooltip(card);
}

/** The day in Home Assistant's date picker (or the browser's). */
export function syncDay(card) {
  mountDate(
    card.$("dayPick"),
    card.hass,
    ymd(card.view.day),
    ymd(new Date()),
    (value) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
      if (!m) return;
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      if (dayStart(d) > Date.now() || ymd(d) === ymd(card.view.day)) return;
      card.pickDay(d);
    },
    t("period.pick_day")
  );
}

function bindTooltip(card) {
  const chart = card.$("profileChart");
  const tip = card.$("profileTip");
  if (!chart || !tip) return;
  chart.addEventListener("mousemove", (ev) => {
    const rect = chart.getBoundingClientRect();
    const d0 = dayStart(card.view.day);
    const time = d0 + ((ev.clientX - rect.left - MARGIN.left) / (rect.width - MARGIN.left - MARGIN.right)) * DAY;
    if (time < d0 || time > d0 + DAY) {
      tip.classList.remove("on");
      return;
    }
    const at = new Date(time);
    let html = `<b>${pad(at.getHours())}:${pad(at.getMinutes())}</b>`;
    let any = false;
    card.config.profile.forEach((s, i) => {
      if (card.hiddenSeries.profile.has(i)) return;
      const points = card.data.profile[s.entity] || [];
      let best = null;
      for (const p of points) if (!best || Math.abs(p.t - time) < Math.abs(best.t - time)) best = p;
      if (!best || Math.abs(best.t - time) >= 30 * 6e4) return;
      any = true;
      const value = s.unit === "%" ? `${best.v.toFixed(0)}%` : `${(best.v / 1000).toFixed(2)} kW`;
      html += `<br><i style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "profile"))}: <b>${value}</b>`;
    });
    if (!any) {
      tip.classList.remove("on");
      return;
    }
    tip.innerHTML = html;
    tip.classList.add("on");
    tip.style.left = `${Math.min(rect.width - tip.offsetWidth - 6, Math.max(4, ev.clientX - rect.left + 14))}px`;
    tip.style.top = "10px";
  });
  chart.addEventListener("mouseleave", () => tip.classList.remove("on"));
}
