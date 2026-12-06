// "Production and consumption history": stacked bars per day, month or year,
// as on DeyeCloud. Sources (production, discharge, import) grow up from zero,
// consumers (load, charge, export) down; each group is stacked in the reverse
// of the legend's order, as Highcharts does on DeyeCloud.

import { t } from "../i18n.js";
import { esc, niceStep, pad, ymd } from "../format.js";
import { periodMarkup, bindPeriod, syncPeriod } from "./period.js";

const HEIGHT = 300;
const TOP = 22;
const BOTTOM = 24;
const RIGHT = 6;

export function historyMarkup(card) {
  const legend = card.config.history
    .map(
      (s, i) =>
        `<button type="button" class="dsc-lgi${card.hiddenSeries.history.has(i) ? " off" : ""}" data-bar="${i}"><i class="dsc-lgd sq" style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "history"))}</button>`
    )
    .join("");
  return `<div class="dsc-pt">${t("history.title")}<span class="sp"></span>
    ${periodMarkup("history", card.view.history)}</div>
  <div class="dsc-lg">${legend}</div>
  <div class="dsc-chart" data-k="historyChart"><div class="dsc-tip" data-k="historyTip"></div></div>`;
}

/** The bars to stack, each group in drawing order. */
function groups(card) {
  const up = [];
  const down = [];
  card.config.history.forEach((s, i) => {
    if (card.hiddenSeries.history.has(i)) return;
    const bar = { i, color: s.color, values: card.data.history.values[s.entity] || [] };
    (s.direction === "down" ? down : up).push(bar);
  });
  return { up: up.reverse(), down: down.reverse() };
}

export function drawHistory(card) {
  syncPeriod(card.root, "history", card.view.history);
  const box = card.$("historyChart");
  const st = card.data.history;
  if (!box || !st) return;
  card.$("historyTip")?.classList.remove("on");
  const W = box.clientWidth || 520;
  const H = HEIGHT;
  const n = st.labels.length;
  const divisor = st.divisor || 1;
  if (!n) {
    card.historyGeometry = null;
    box.querySelector("svg")?.remove();
    box.insertAdjacentHTML(
      "afterbegin",
      `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><text x="${W / 2}" y="${H / 2}" fill="var(--tx3)" font-size="12" text-anchor="middle">${t("chart.no_data")}</text></svg>`
    );
    return;
  }
  const { up, down } = groups(card);
  let upMax = 0;
  let downMax = 0;
  for (let k = 0; k < n; k += 1) {
    upMax = Math.max(upMax, up.reduce((a, s) => a + (s.values[k] || 0), 0) / divisor);
    downMax = Math.max(downMax, down.reduce((a, s) => a + (s.values[k] || 0), 0) / divisor);
  }
  const step = niceStep((upMax + downMax) / 4 || 1);
  const top = Math.max(step, Math.ceil(upMax / step) * step);
  const bottom = -Math.max(step, Math.ceil(downMax / step) * step);
  const ticks = [];
  for (let v = bottom; v <= top + step / 2; v += step) ticks.push(Math.round(v * 1000) / 1000);
  const ml = 18 + Math.max(5, ...ticks.map((v) => v.toFixed(2).length)) * 6.1;
  const plotW = Math.max(40, W - ml - RIGHT);
  const plotH = H - TOP - BOTTOM;
  const Y = (v) => TOP + ((top - v) / (top - bottom)) * plotH;
  const column = plotW / n;
  const bw = Math.max(2, Math.min(column * 0.5, 15));
  card.historyGeometry = { left: ml, column, n };
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for (const v of ticks) {
    const y = Y(v).toFixed(1);
    svg += `<line x1="${ml}" y1="${y}" x2="${W - RIGHT}" y2="${y}" stroke="var(--bd)"/>`;
    svg += `<text x="${(ml - 7).toFixed(1)}" y="${(Number(y) + 3.5).toFixed(1)}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${v.toFixed(2)}</text>`;
  }
  svg += `<text x="${(ml - 7).toFixed(1)}" y="${TOP - 9}" fill="var(--tx3)" font-size="10.5" text-anchor="end">${st.unit}</text>`;
  for (let k = 0; k < n; k += 1) {
    // DeyeCloud labels every other day of a month: 1, 3, 5…
    if (st.mode === "month" && n > 16 && k % 2) continue;
    svg += `<text x="${(ml + column * (k + 0.5)).toFixed(1)}" y="${H - BOTTOM + 15}" fill="var(--tx3)" font-size="10.5" text-anchor="middle">${st.labels[k]}</text>`;
  }
  for (let k = 0; k < n; k += 1) {
    const x = (ml + column * (k + 0.5) - bw / 2).toFixed(1);
    let acc = 0;
    for (const s of up) {
      const v = (s.values[k] || 0) / divisor;
      if (v <= 0) continue;
      const y1 = Y(acc);
      const y2 = Y(acc + v);
      svg += `<rect x="${x}" y="${y2.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.6, y1 - y2).toFixed(1)}" fill="${esc(s.color)}"/>`;
      acc += v;
    }
    acc = 0;
    for (const s of down) {
      const v = (s.values[k] || 0) / divisor;
      if (v <= 0) continue;
      const y1 = Y(-acc);
      const y2 = Y(-(acc + v));
      svg += `<rect x="${x}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.6, y2 - y1).toFixed(1)}" fill="${esc(s.color)}"/>`;
      acc += v;
    }
  }
  svg += `<line x1="${ml}" y1="${Y(0).toFixed(1)}" x2="${W - RIGHT}" y2="${Y(0).toFixed(1)}" stroke="var(--tx3)"/>`;
  svg += "</svg>";
  box.querySelector("svg")?.remove();
  box.insertAdjacentHTML("afterbegin", svg);
}

/** The column's heading in the tooltip. */
function columnTitle(card, k) {
  const st = card.data.history;
  const date = card.view.history.date;
  if (st.mode === "month") return ymd(new Date(date.getFullYear(), date.getMonth(), k + 1));
  if (st.mode === "year") return `${date.getFullYear()}-${pad(Number(st.labels[k]))}`;
  return st.labels[k];
}

export function bindHistory(card) {
  for (const el of card.root.querySelectorAll(".dsc-lgi[data-bar]")) {
    el.addEventListener("click", () => {
      const i = Number(el.dataset.bar);
      if (card.hiddenSeries.history.has(i)) card.hiddenSeries.history.delete(i);
      else card.hiddenSeries.history.add(i);
      el.classList.toggle("off", card.hiddenSeries.history.has(i));
      drawHistory(card);
    });
  }
  bindPeriod(card.root, "history", card.view.history, () => {
    syncPeriod(card.root, "history", card.view.history);
    card.reload("history");
  });
  const chart = card.$("historyChart");
  const tip = card.$("historyTip");
  if (!chart || !tip) return;
  chart.addEventListener("mousemove", (ev) => {
    const g = card.historyGeometry;
    const st = card.data.history;
    if (!g || !st) return;
    const rect = chart.getBoundingClientRect();
    const k = Math.floor((ev.clientX - rect.left - g.left) / g.column);
    if (k < 0 || k >= g.n) {
      tip.classList.remove("on");
      return;
    }
    let html = `<b>${columnTitle(card, k)}</b>`;
    let any = false;
    card.config.history.forEach((s, i) => {
      if (card.hiddenSeries.history.has(i)) return;
      const v = (st.values[s.entity] || [])[k] || 0;
      if (v <= 0) return;
      any = true;
      html += `<br><i style="background:${esc(s.color)}"></i>${esc(card.seriesName(s, "history"))}: <b>${(v / (st.divisor || 1)).toFixed(2)} ${st.unit}</b>`;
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
