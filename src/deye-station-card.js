// custom:deye-station-card: a Deye inverter's station page for Home
// Assistant, after DeyeCloud's: the energy flow, the summary, the
// self-consumption rings, the power profile and the production history.
// The entry point: it registers the card and its editor.

import { DeyeStationCard } from "./card.js";
import { DeyeStationCardEditor } from "./editor/editor.js";
import { VERSION } from "./version.js";

// A custom element can be defined once per page. If another version of the
// card is already there (an old copy from the browser's cache, or the
// resource added twice), say so: the page keeps the one loaded first.
DeyeStationCard.version = VERSION;
const loaded = customElements.get("deye-station-card");
if (!loaded) {
  customElements.define("deye-station-card", DeyeStationCard);
  customElements.define("deye-station-card-editor", DeyeStationCardEditor);
} else if (loaded.version !== VERSION) {
  console.warn(
    `[deye-station-card] version ${loaded.version || "?"} is already loaded, so ${VERSION} is not used. ` +
      "Remove the duplicate dashboard resource, or reload the page without the cache (Ctrl+Shift+R)."
  );
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "deye-station-card")) {
  window.customCards.push({
    type: "deye-station-card",
    name: "Deye Station Card",
    description: "A Deye inverter's station page, after DeyeCloud: energy flow, summary, self-consumption, power profile and history.",
    preview: false,
    documentationURL: "https://github.com/Moxnatiy/hass-dEnergy-card",
  });
}

console.info(`%c deye-station-card %c ${VERSION} `, "background:#2F6CE0;color:#fff;border-radius:3px 0 0 3px", "background:#0F323F;color:#fff;border-radius:0 3px 3px 0");
