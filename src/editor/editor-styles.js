// The editor's look: Home Assistant's own colours, as its card editors have.

export const EDITOR_CSS = `
:host { display: block; }
ha-expansion-panel { display: block; margin-bottom: 12px; --expansion-panel-content-padding: 0; border-radius: 12px; }
.head { display: flex; align-items: center; gap: 10px; font-weight: 500; }
.head ha-icon { color: var(--secondary-text-color); --mdc-icon-size: 20px; }
.body { padding: 4px 12px 12px; }
.hint { margin: 4px 0 10px; color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; }
.note { color: var(--secondary-text-color); }
.rows { display: flex; flex-direction: column; gap: 10px; }
.row { display: flex; align-items: flex-start; gap: 8px; padding: 10px 8px 10px 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
.row ha-form { flex: 1; min-width: 0; }
.swatch { width: 6px; align-self: stretch; border-radius: 3px; flex: none; }
.tools { display: flex; flex-direction: column; gap: 2px; }
.tools button, .actions button {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 0; background: none;
  color: var(--secondary-text-color); cursor: pointer; border-radius: 8px; font: inherit; font-size: 13px;
}
.tools button { width: 32px; height: 32px; padding: 0; }
.tools button:hover:not(:disabled), .actions button:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); color: var(--primary-text-color); }
.tools button:disabled { opacity: 0.35; cursor: default; }
.tools ha-icon { --mdc-icon-size: 18px; }
.actions { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; }
.actions .add { color: var(--primary-color); padding: 6px 12px; font-weight: 500; }
.actions .reset { padding: 6px 12px; }
.actions ha-icon { --mdc-icon-size: 18px; }
`;
