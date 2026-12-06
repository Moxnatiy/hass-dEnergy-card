// Home Assistant's own pickers for the card's dates, behind buttons in the
// card's style: Home Assistant's dropdown menu (ha-dropdown) for a month or a
// year, its calendar dialog (ha-date-input's) for a day. Their own fields are
// tall grey form fields that do not suit the card, so only the menu and the
// dialog are used.
//
// Home Assistant loads these on demand; until they are there, and on a
// version without them, plain browser controls stand in.

import { esc } from "../format.js";
import { language } from "../i18n.js";

const CARET = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 10l5 5 5-5z"/></svg>';
const CALENDAR =
  '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M19 19H5V8h14m-3-7v2H8V1H6v2H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-1V1m-1 11h-5v5h5v-5z"/></svg>';

let datePicker = null;

/**
 * Load ha-date-input. A dashboard has it only after something used it, so an
 * input_datetime entity row is made, which imports it (no entity is needed).
 */
export function loadDatePicker() {
  if (customElements.get("ha-date-input")) return Promise.resolve(true);
  if (!datePicker) {
    datePicker = (async () => {
      try {
        const helpers = await (window.loadCardHelpers && window.loadCardHelpers());
        if (helpers && helpers.createRowElement) helpers.createRowElement({ entity: "input_datetime.deye_station_card" });
        await Promise.race([customElements.whenDefined("ha-date-input"), new Promise((r) => setTimeout(r, 10000))]);
      } catch (err) {
        console.warn("[deye-station-card] date picker", err);
      }
      return Boolean(customElements.get("ha-date-input"));
    })();
  }
  return datePicker;
}

/** Whether Home Assistant's dropdown menu is there. */
export const haDropdownReady = () => Boolean(customElements.get("ha-dropdown") && customElements.get("ha-dropdown-item"));

/**
 * A dropdown of choices [{ value, label }] in `box`, behind a button in the
 * card's style. `chosen(value)` is called with the picked value.
 */
export function mountSelect(box, options, value, chosen, label) {
  if (!box) return;
  const current = options.find((o) => o.value === value);
  const values = JSON.stringify(options) + value;
  if (haDropdownReady()) {
    let menu = box.querySelector("ha-dropdown");
    if (!menu) {
      box.innerHTML = "";
      menu = document.createElement("ha-dropdown");
      menu.placement = "bottom-start";
      menu.innerHTML = `<button type="button" slot="trigger" class="dsc-dinp dsc-trigger"><span></span>${CARET}</button>`;
      menu.addEventListener("wa-select", (ev) => {
        ev.stopPropagation();
        const item = ev.detail && ev.detail.item;
        if (item) menu._chosen(String(item.value));
      });
      box.append(menu);
    }
    menu._chosen = chosen;
    const trigger = menu.querySelector("[slot=trigger]");
    trigger.querySelector("span").textContent = current ? current.label : value;
    trigger.title = label;
    trigger.setAttribute("aria-label", label);
    if (menu._values !== values) {
      menu._values = values;
      for (const old of menu.querySelectorAll("ha-dropdown-item")) old.remove();
      for (const o of options) {
        const item = document.createElement("ha-dropdown-item");
        item.value = o.value;
        item.selected = o.value === value;
        item.textContent = o.label;
        menu.append(item);
      }
    }
    return;
  }
  let select = box.querySelector("select");
  if (!select) {
    box.innerHTML = "";
    select = document.createElement("select");
    select.className = "dsc-dinp";
    select.addEventListener("change", () => select._chosen(select.value));
    box.append(select);
  }
  select._chosen = chosen;
  if (select._values !== values) {
    select._values = values;
    select.innerHTML = options.map((o) => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("");
  }
  select.value = value;
  select.title = label;
}

/** "30 лист. 2026 р." in the user's language. */
function dayLabel(value) {
  const [y, m, d] = value.split("-").map(Number);
  try {
    return new Intl.DateTimeFormat(language(), { day: "numeric", month: "short", year: "numeric" }).format(new Date(y, m - 1, d));
  } catch {
    return value;
  }
}

/**
 * A day picker in `box`: a button in the card's style that opens Home
 * Assistant's calendar dialog, or a plain date field. Dates are "YYYY-MM-DD".
 */
export function mountDate(box, hass, value, max, chosen, label) {
  if (!box) return;
  if (customElements.get("ha-date-input") && hass) {
    let input = box.querySelector("ha-date-input");
    let trigger = box.querySelector(".dsc-trigger");
    if (!input) {
      box.innerHTML = `<button type="button" class="dsc-dinp dsc-trigger">${CALENDAR}<span></span></button>`;
      trigger = box.querySelector(".dsc-trigger");
      // The calendar belongs to ha-date-input; its own field stays hidden
      // and a click on the card's button is passed on to it.
      input = document.createElement("ha-date-input");
      input.hidden = true;
      input.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        if (ev.detail.value) input._chosen(String(ev.detail.value).split("T")[0]);
      });
      box.append(input);
      trigger.addEventListener("click", () => {
        const field = input.shadowRoot && input.shadowRoot.querySelector("ha-input");
        if (field) field.click();
      });
    }
    input._chosen = chosen;
    input.locale = hass.locale;
    input.max = max;
    input.min = "2000-01-01";
    if (input.value !== value) input.value = value;
    trigger.querySelector("span").textContent = dayLabel(value);
    trigger.title = label;
    trigger.setAttribute("aria-label", label);
    return;
  }
  let input = box.querySelector("input");
  if (!input) {
    box.innerHTML = "";
    input = document.createElement("input");
    input.type = "date";
    input.className = "dsc-dinp";
    input.addEventListener("change", () => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(input.value)) input._chosen(input.value);
    });
    box.append(input);
  }
  input._chosen = chosen;
  input.max = max;
  input.title = label;
  if (input.getRootNode().activeElement !== input) input.value = value;
}
