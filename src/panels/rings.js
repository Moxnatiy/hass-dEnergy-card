// The self-consumption rings: where the load's energy came from, and where
// the production went, over a month, a year or the station's life.

import { t } from "../i18n.js";
import { esc } from "../format.js";
import { periodMarkup, bindPeriod, syncPeriod } from "./period.js";

export function ringsMarkup(card) {
  const ring = (k) => `<svg width="108" height="108" viewBox="0 0 108 108" data-k="${k}"></svg>`;
  return `<div class="dsc-pt">${t("rings.title")}<span class="q" title="${esc(t("rings.hint"))}">?</span><span class="sp"></span>
    ${periodMarkup("rings", card.view.rings)}</div>
  <div class="dsc-rings">
    <div class="dsc-ring"><div class="dsc-rside" data-k="ring1Left"></div>${ring("ring1")}<div class="dsc-rside r" data-k="ring1Right"></div></div>
    <div class="dsc-ring"><div class="dsc-rside" data-k="ring2Left"></div>${ring("ring2")}<div class="dsc-rside r" data-k="ring2Right"></div></div>
  </div>`;
}

export function bindRings(card) {
  bindPeriod(card.root, "rings", card.view.rings, () => {
    syncPeriod(card.root, "rings", card.view.rings);
    card.reload("rings");
  });
}

export function drawRings(card) {
  syncPeriod(card.root, "rings", card.view.rings);
  const a = card.data.rings;
  if (!a) return;
  const sources = [
    { name: t("rings.from_production"), value: a.fromProduction, color: "#2FC269" },
    { name: t("rings.from_battery"), value: a.fromDischarge, color: "#67C2FE" },
    { name: t("rings.from_grid"), value: a.fromGrid, color: "#8874FF" },
  ];
  const uses = [
    { name: t("rings.consumed"), value: a.fromProduction, color: "#F2B518" },
    { name: t("rings.to_battery"), value: a.toBattery, color: "#2F6CE0" },
    { name: t("rings.to_grid"), value: a.toGrid, color: "#FD9588" },
  ];
  ring(card.$("ring1"), sources, t("rings.load"), a.load);
  sides(card.$("ring1Left"), card.$("ring1Right"), sources, a.load);
  ring(card.$("ring2"), uses, t("rings.production"), a.production);
  sides(card.$("ring2Left"), card.$("ring2Right"), uses, a.production);
}

function ring(el, segments, label, total) {
  if (!el) return;
  const R = 42;
  const C = 2 * Math.PI * R;
  const sum = segments.reduce((acc, s) => acc + s.value, 0);
  let offset = 0;
  let out = sum <= 0 ? `<circle r="${R}" cx="54" cy="54" fill="none" stroke="var(--bd)" stroke-width="15"/>` : "";
  for (const s of segments) {
    if (s.value <= 0) continue;
    const len = (s.value / sum) * C;
    out += `<circle r="${R}" cx="54" cy="54" fill="none" stroke="${s.color}" stroke-width="15" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 54 54)"><title>${esc(s.name)}: ${s.value.toFixed(2)} kWh</title></circle>`;
    offset += len;
  }
  // A long label is squeezed to fit inside the ring.
  const fit = label.length > 12 ? ' textLength="60" lengthAdjust="spacingAndGlyphs"' : "";
  el.innerHTML = `${out}<text x="54" y="47" text-anchor="middle" fill="var(--tx2)" font-size="9"${fit}>${esc(label)}</text><text x="54" y="61" text-anchor="middle" fill="var(--tx)" font-size="13" font-weight="700">${total.toFixed(1)}</text><text x="54" y="72" text-anchor="middle" fill="var(--tx3)" font-size="8.5">kWh</text>`;
}

/** Each segment's share beside the ring, on the side where its arc's middle is. */
function sides(left, right, segments, total) {
  const L = [];
  const R = [];
  let acc = 0;
  for (const s of segments) {
    if (s.value <= 0) continue;
    const middle = (acc + s.value / 2) / (total || 1);
    acc += s.value;
    const pct = Math.round((s.value / (total || 1)) * 100);
    if (!pct) continue; // shares that round to 0 % are not labelled, as on DeyeCloud
    (Math.cos(middle * 2 * Math.PI - Math.PI / 2) > 0 ? R : L).push({ ...s, pct });
  }
  const html = (list) =>
    list
      .map((s) => `<div class="dsc-rpct" style="color:${s.color}">${s.pct}%</div><div class="dsc-rkv">${s.value.toFixed(2)}</div><div class="dsc-rlbl">${esc(s.name)}</div>`)
      .join("");
  if (left) left.innerHTML = html(L);
  if (right) right.innerHTML = html(R);
}
