// Grid outage statistics for the last week or month: a bar per day with the
// hours off grid, and the totals. Opened by a click on the header's outages,
// by the element's openOutageStats() method, or by a text button elsewhere on
// the dashboard (outage.button_text).

import { t } from "../i18n.js";
import { esc, duration, plural, dayMonth } from "../format.js";
import { fetchOutages, outageDays } from "../data/outages.js";

/** The window shown: the last 7 or 31 days, today included. */
function range(mode) {
  const count = mode === "month" ? 31 : 7;
  const now = new Date();
  return { count, first: new Date(now.getFullYear(), now.getMonth(), now.getDate() - (count - 1)).getTime() };
}

export function openOutageStats(card) {
  if (card.statsDialog) return;
  const dialog = document.createElement("dialog");
  dialog.className = "dsc-dlg";
  card.root.append(dialog);
  const state = { dialog, mode: card.statsMode || "week", days: null, loadedAt: 0 };
  card.statsDialog = state;
  dialog.addEventListener("close", () => {
    dialog.remove();
    card.statsDialog = null;
  });
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest(".dlg-x")) {
      dialog.close();
      return;
    }
    const tab = ev.target.closest("[data-mode]");
    if (tab && tab.dataset.mode !== state.mode) {
      state.mode = tab.dataset.mode;
      card.statsMode = state.mode;
      state.days = null;
      render(card, state);
      load(card, state);
    }
  });
  render(card, state);
  dialog.showModal();
  load(card, state);
}

/** Reload an open dialog at most once a minute, so a running outage keeps growing. */
export function refreshOutageStats(card) {
  const state = card.statsDialog;
  if (state && state.days && Date.now() - state.loadedAt > 6e4) load(card, state);
}

async function load(card, state) {
  const { count, first } = range(state.mode);
  const mode = state.mode;
  state.loadedAt = Date.now();
  const res = await fetchOutages(card.hass, card.config.outage.entity, first, Date.now(), card.config.outage.min_minutes);
  if (card.statsDialog !== state || state.mode !== mode) return;
  state.days = outageDays(res.episodes, first, count, res.firstRecord);
  render(card, state);
}

function render(card, state) {
  const tab = (mode) => `<button type="button" class="dlg-tab${state.mode === mode ? " on" : ""}" data-mode="${mode}">${t(`stats.${mode}`)}</button>`;
  const head = `<div class="dlg-h">${t("stats.title")}${tab("week")}${tab("month")}<span class="sp"></span><button type="button" class="dlg-x" title="${t("dialog.close")}">✕</button></div>`;
  if (!state.days) {
    state.dialog.innerHTML = `${head}<div class="dlg-note">${t("stats.loading")}</div>`;
    return;
  }
  const days = state.days;
  const known = days.filter((d) => d.known);
  const month = state.mode === "month";
  const H = month ? 92 : 108;
  const most = Math.max(30, ...known.map((d) => d.minutes));
  const labelEvery = month ? 5 : 1;
  const columns = days
    .map((d, i) => {
      const date = new Date(d.start);
      const height = d.known && d.minutes > 0 ? Math.max(4, Math.round((d.minutes / most) * H)) : 3;
      const bar = !d.known ? "unknown" : d.minutes > 0 ? "" : "zero";
      const what = !d.known
        ? t("stats.no_history")
        : d.count || d.minutes > 0
          ? `${plural("header.outages", d.count)}, ${duration(d.minutes)}`
          : t("stats.grid_all_day");
      const hours = d.minutes > 0 ? Math.max(0.1, Math.round((d.minutes / 60) * 10) / 10) : 0;
      return `<div class="os-col" title="${esc(`${dayMonth(date)}: ${what}`)}">
        <span class="os-num${hours ? "" : " zero"}">${hours || "0"}</span>
        <div class="os-bar ${bar}" style="height:${height}px"></div>
        <span class="os-lbl">${i % labelEvery === 0 || i === days.length - 1 ? String(date.getDate()).padStart(2, "0") : ""}</span></div>`;
    })
    .join("");
  const total = known.reduce((a, d) => a + d.count, 0);
  const minutes = known.reduce((a, d) => a + d.minutes, 0);
  const worst = known.slice().sort((a, b) => b.minutes - a.minutes)[0];
  let foot = t("stats.no_data");
  if (known.length) {
    foot = t("stats.total", { count: plural("header.outages", total), time: duration(minutes) });
    if (worst && worst.minutes > 0) foot += ` · ${t("stats.worst", { day: dayMonth(new Date(worst.start)), time: duration(worst.minutes) })}`;
  }
  foot += ". ";
  if (known.length < days.length && known.length) foot += `${t("stats.history_since", { day: dayMonth(new Date(known[0].start)) })} `;
  foot += t("stats.rule", { n: card.config.outage.min_minutes });
  state.dialog.innerHTML = `${head}<div class="os-chart${month ? " month" : ""}" style="height:${H + 46}px">${columns}</div><div class="dlg-f" style="margin-top:12px">${foot}</div>`;
}
