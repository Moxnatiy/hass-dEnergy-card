// The inverter's warnings: the fault and alarm sensors of the Solarman
// integration, read live. The card tells the page about them too, for a
// warnings button elsewhere on a dashboard:
//   • the element's data-warn ("1" or "0") and data-warn-count attributes;
//   • a "deye-warn-state" event on window, detail { bad, count };
//   • the element's openWarnings() method opens this dialog.

import { t, has } from "../i18n.js";
import { esc } from "../format.js";

const healthy = (s) => !s || s.state === "OK" || s.state === "unknown" || s.state === "unavailable";
const listOf = (s) => (s && Array.isArray(s.attributes && s.attributes.value) ? s.attributes.value : []);

/** Whether anything is wrong, and how many warnings there are. */
export function warningState(hass, entities) {
  const fault = entities.fault ? hass.states[entities.fault] : undefined;
  const alarm = entities.alarm ? hass.states[entities.alarm] : undefined;
  const count = listOf(fault).length + listOf(alarm).length;
  return { bad: !healthy(fault) || !healthy(alarm) || count > 0, count };
}

/** Publish the warning state when it changes. */
export function publishWarnings(card) {
  const { bad, count } = warningState(card.hass, card.config.entities);
  const key = `${bad ? 1 : 0}:${count}`;
  if (card.warnKey === key) return;
  card.warnKey = key;
  card.dataset.warn = bad ? "1" : "0";
  card.dataset.warnCount = String(count);
  window.dispatchEvent(new CustomEvent("deye-warn-state", { detail: { bad, count } }));
}

/** A known warning in the user's language; others as the inverter reports them. */
const warningText = (text) => (has(`warning_text.${text}`) ? t(`warning_text.${text}`) : text);

function row(card, entityId, label) {
  const s = entityId ? card.hass.states[entityId] : undefined;
  if (!s || s.state === "unavailable" || s.state === "unknown") {
    return `<div class="wm-row"><div class="wm-l">${label}</div><div class="wm-v dim">${t("warnings.no_data")}</div></div>`;
  }
  const list = listOf(s);
  const text =
    s.state === "OK" && !list.length
      ? '<span class="ok">OK</span>'
      : (list.length ? list : [s.state]).map((x) => `<span class="err">${esc(warningText(x))}</span>`).join(", ");
  let since = "";
  if (s.last_changed) {
    const when = new Date(s.last_changed).toLocaleString(card.hass.locale?.language || undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    since = `<div class="wm-sub">${t("warnings.since", { time: esc(when) })}</div>`;
  }
  return `<div class="wm-row"><div class="wm-l">${label}${since}</div><div class="wm-v">${text}</div></div>`;
}

const body = (card) => row(card, card.config.entities.fault, t("warnings.fault")) + row(card, card.config.entities.alarm, t("warnings.alarm"));

export function openWarnings(card) {
  if (card.warningsDialog) return;
  const dialog = document.createElement("dialog");
  dialog.className = "dsc-dlg";
  dialog.innerHTML = `<div class="dlg-h"><span>${t("warnings.title")}</span><span class="sp"></span><button type="button" class="dlg-x" title="${t("dialog.close")}">✕</button></div>
    <div class="dlg-body" data-k="warningsBody">${body(card)}</div><div class="dlg-f">${t("warnings.footer")}</div>`;
  card.root.append(dialog);
  card.warningsDialog = dialog;
  dialog.addEventListener("close", () => {
    dialog.remove();
    card.warningsDialog = null;
  });
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest(".dlg-x")) dialog.close();
  });
  dialog.showModal();
}

/** Keep an open dialog live. */
export function updateWarnings(card) {
  publishWarnings(card);
  const target = card.warningsDialog && card.warningsDialog.querySelector('[data-k="warningsBody"]');
  if (target) target.innerHTML = body(card);
}
