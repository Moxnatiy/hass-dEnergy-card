// An optional button elsewhere on the dashboard that opens the outage
// statistics: any <span> or table cell whose whole text is outage.button_text,
// for instance in a Markdown card. Markdown cards drop data- attributes and
// styles, so the button is recognised by its text and given a chip's look.
// Off unless outage.button_text is set.

const CHIP =
  "display:inline-block;padding:3px 11px;border:1px solid rgba(234,246,250,.25);border-radius:12px;font-size:11px;color:#9CC4FF;cursor:pointer;user-select:none;white-space:nowrap";

const isButton = (el, text) => !!el && (el.tagName === "SPAN" || el.tagName === "TD") && (el.textContent || "").trim() === text;

/** Listen for clicks on the button; returns a function that stops listening. */
export function listenExternalButton(text, open) {
  const onClick = (ev) => {
    const path = (ev.composedPath && ev.composedPath()) || [ev.target];
    if (path.some((el) => isButton(el, text))) {
      ev.preventDefault();
      open();
    }
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}

/** Give the button its look. The whole page is searched, so at most every few seconds. */
export function styleExternalButton(text, memo) {
  if (memo.element && memo.element.isConnected) {
    if (!memo.element.style.cursor) memo.element.setAttribute("style", CHIP);
    return;
  }
  if (Date.now() - (memo.searchedAt || 0) < 4000) return;
  memo.searchedAt = Date.now();
  const walk = (root) => {
    for (const el of root.querySelectorAll("*")) {
      if (el.tagName === "SPAN" && isButton(el, text)) return el;
      if (el.shadowRoot) {
        const found = walk(el.shadowRoot);
        if (found) return found;
      }
    }
    return null;
  };
  memo.element = walk(document);
  if (memo.element) memo.element.setAttribute("style", CHIP);
}
