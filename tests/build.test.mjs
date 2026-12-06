// The bundle: up to date, loads, registers the card and its editor;
// translations complete; the version in one place.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

import { build, bundle, minifyCss } from "../tools/build.mjs";

test("the stylesheets are minified without changing what they say", () => {
  const css = "/* note */\n.a > .b:hover,\n.c { width: calc(100% + 6px);  color: rgba(1, 2, 3, 0.5); }\n@container (max-width: 1100px) { .d .e { x: 1fr auto 1fr; } }";
  assert.equal(minifyCss(css), ".a>.b:hover,.c{width:calc(100% + 6px);color:rgba(1,2,3,0.5)}@container (max-width:1100px){.d .e{x:1fr auto 1fr}}");
});
import { EN } from "../src/translations/en.js";
import { UK } from "../src/translations/uk.js";
import { VERSION } from "../src/version.js";
import { setLanguage, t } from "../src/i18n.js";
import { plural, duration, power, niceStep } from "../src/format.js";

const dist = new URL("../dist/deye-station-card.js", import.meta.url);

test("dist/ is built from the current sources, minified", async () => {
  const built = await build();
  assert.equal(readFileSync(dist, "utf8"), built, "run: node tools/build.mjs");
  assert.ok(built.length < bundle().length * 0.8, "smaller than the readable bundle");
});

test("the bundle loads and registers the card and its editor", () => {
  const defined = new Map();
  // A constructor must leave no attributes, or the browser refuses to create
  // the element; these HTMLElement properties would add one.
  const written = [];
  class HTMLElement {
    attachShadow() {
      this._shadow = { addEventListener() {} };
      return this._shadow;
    }

    get shadowRoot() {
      return this._shadow;
    }
  }
  for (const name of ["hidden", "title", "id", "className", "lang", "dir", "slot", "tabIndex", "draggable", "inert"]) {
    Object.defineProperty(HTMLElement.prototype, name, { set: () => written.push(name), get: () => undefined });
  }
  const window = { customCards: [] };
  const context = {
    HTMLElement,
    window,
    console: { info() {}, warn() {} },
    customElements: { get: (n) => defined.get(n), define: (n, c) => defined.set(n, c) },
  };
  vm.runInNewContext(readFileSync(dist, "utf8"), context);
  assert.ok(defined.has("deye-station-card"));
  assert.ok(defined.has("deye-station-card-editor"));
  assert.equal(window.customCards[0].type, "deye-station-card");
  assert.equal(typeof defined.get("deye-station-card").getConfigElement, "function");
  const Card = defined.get("deye-station-card");
  const Editor = defined.get("deye-station-card-editor");
  new Card();
  new Editor();
  assert.deepEqual(written, [], "the constructors set no attributes");
});

function flatten(object, prefix = "", out = {}) {
  for (const [key, value] of Object.entries(object)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") flatten(value, path, out);
    else out[path] = value;
  }
  return out;
}

test("English and Ukrainian have the same texts and placeholders", () => {
  // Plural forms differ between languages; "other" is in both.
  const keys = (o) => Object.keys(flatten(o)).filter((k) => !/^header\.outages\.(?!other$)/.test(k)).sort();
  assert.deepEqual(keys(UK), keys(EN));
  const en = flatten(EN);
  const uk = flatten(UK);
  const holes = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  for (const key of keys(EN)) assert.deepEqual(holes(uk[key]), holes(en[key]), key);
});

test("Ukrainian plurals and units", () => {
  setLanguage("uk-UA");
  assert.equal(plural("header.outages", 1), "1 відключення");
  assert.equal(plural("header.outages", 3), "3 відключення");
  assert.equal(plural("header.outages", 5), "5 відключень");
  assert.equal(plural("header.outages", 11), "11 відключень");
  assert.equal(plural("header.outages", 21), "21 відключення");
  assert.equal(duration(392), "6 год 32 хв");
  assert.equal(duration(45), "45 хв");
  assert.equal(t("flow.title"), "Потік енергії");
  setLanguage("de");
  assert.equal(t("flow.title"), "Energy flow", "an unknown language falls back to English");
  assert.equal(plural("header.outages", 2), "2 outages");
});

test("figures", () => {
  assert.deepEqual(power(950), { text: "950", unit: "W" });
  assert.deepEqual(power(-12540), { text: "-12.54", unit: "kW" });
  assert.equal(niceStep(3.1), 5);
  assert.equal(niceStep(0.22), 0.25);
});

test("the version is the package's", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(VERSION, pkg.version);
  assert.ok(readFileSync(dist, "utf8").startsWith(`/*! deye-station-card ${pkg.version} `));
});
