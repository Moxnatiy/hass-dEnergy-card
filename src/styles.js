// The card's look: a dark rendition of DeyeCloud's station page. The card
// draws in its own shadow root, so these rules reach nothing else.

export const CARD_CSS = `
:host {
  display: block;
  --bg: rgba(11, 42, 55, 0.72); --bg2: rgba(255, 255, 255, 0.045); --bd: rgba(255, 255, 255, 0.09);
  --tx: #EAF6FA; --tx2: rgba(234, 246, 250, 0.62); --tx3: rgba(234, 246, 250, 0.42);
  --accent: #2F6CE0; --accent-b: #5B9BFF; --green: #3DCE76; --red: #FF5D5D; --red-dot: #F2564D;
  --blue: #1877F2; --line: rgba(234, 246, 250, 0.55); --icon: #DCEEF6; --chip: rgba(255, 255, 255, 0.09);
  --tile-bg: #0F3A49; --cloud: #B9D6E6; --sun: #F6C445;
  --ds-tile: rgba(91, 155, 255, 0.16); --ds-accent: #5B9BFF; --ds-tile-deep: #2F6CE0;
}
/* Home Assistant's own font, as its other cards have. */
.dsc { font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif)); color: var(--tx); padding: 2px 0 8px; }
.dsc *, dialog * { box-sizing: border-box; }
[hidden] { display: none !important; }
/* Figures in the same font, bold, with digits of one width so they do not jump. */
.dsc-num, .dsc-val, .dsc-rpct { font-weight: 600; font-variant-numeric: tabular-nums; }
button { font: inherit; }

/* header */
.dsc-hw { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 2px 6px 12px; }
.dsc-hl { min-width: 260px; }
.dsc-title { font-size: 18px; font-weight: 600; margin-bottom: 2px; }
.dsc-st { display: flex; align-items: center; gap: 14px; margin-top: 7px; font-size: 12.5px; color: var(--tx2); flex-wrap: wrap; }
.dsc-st b { color: var(--tx); font-weight: 700; }
.dsc-link { display: flex; align-items: center; gap: 6px; color: var(--green); font-weight: 600; }
.dsc-link.off { color: #FF7A7A; }
.dsc-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--green); box-shadow: 0 0 8px rgba(61, 206, 118, 0.9); flex: none; }
.dsc-dot.off { background: var(--red-dot); box-shadow: 0 0 8px rgba(242, 86, 77, 0.9); }
.dsc-up { margin-top: 5px; font-size: 11.5px; color: var(--tx3); }
.dsc-hc { padding: 7px 8px 4px; margin: -7px 0 0; min-width: 0; border-radius: 10px; cursor: pointer; background: none; border: 0; color: inherit; text-align: left; }
.dsc-hc:hover, .dsc-hc:focus-visible { background: var(--bg2); outline: none; }
.dsc-hc .dsc-st { margin-top: 0; }
.dsc-hc.off .dsc-dot { background: var(--red-dot); box-shadow: 0 0 8px rgba(242, 86, 77, 0.9); animation: dsc-blink 1.4s ease-in-out infinite; }
.dsc-hc.off .dsc-st b { color: #FF7A7A; }
@keyframes dsc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

/* layout */
.dsc-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 14px; }
/* Wide: the flow (larger) and the summary; the history; the profile and the rings. */
.dsc-c4 { grid-column: span 4; }
.dsc-c5 { grid-column: span 5; }
.dsc-c7 { grid-column: span 7; }
.dsc-c8 { grid-column: span 8; }
.dsc-c12 { grid-column: span 12; }
.dsc-p { background: var(--bg); border: 1px solid var(--bd); border-radius: 16px; padding: 14px 16px 16px; backdrop-filter: blur(6px); min-width: 0; }
.dsc-pt { display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--tx); margin-bottom: 6px; min-width: 0; flex-wrap: wrap; row-gap: 8px; }
.dsc-pt .q { width: 14px; height: 14px; border-radius: 50%; border: 1px solid var(--tx3); color: var(--tx3); font-size: 9.5px; display: flex; align-items: center; justify-content: center; }
.dsc-pt .sp { flex: 1; }
/* The container, not the window: a card in a narrow column stacks its panels. */
.dsc { container-type: inline-size; }
@container (max-width: 1100px) { .dsc-c4, .dsc-c5, .dsc-c7, .dsc-c8 { grid-column: span 12; } }

/* controls */
.dsc-nav { display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 4px; border-radius: 12px; background: var(--chip); font-size: 12px; color: var(--tx); }
.dsc-seg { display: inline-flex; align-items: center; gap: 2px; height: 30px; padding: 2px; border-radius: 9px; background: var(--bg2); border: 1px solid var(--bd); }
.dsc-seg button { height: 24px; padding: 0 11px; border-radius: 7px; border: 0; background: none; font-size: 12.5px; color: var(--tx2); cursor: pointer; white-space: nowrap; }
.dsc-seg button.on { background: #EDF2FA; color: #0B2233; font-weight: 600; }
.dsc-dnav { display: inline-flex; align-items: center; gap: 6px; }
.dsc-chev { width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: var(--tx); cursor: pointer; font-size: 18px; line-height: 1; border: 0; background: none; padding: 0 0 2px; flex: none; }
.dsc-chev:hover { background: var(--bg2); color: var(--tx); }
.dsc-chev:disabled { opacity: 0.3; cursor: default; background: none; }
/* Buttons in the card's style that open Home Assistant's menu and calendar. */
.dsc-pick { display: inline-flex; align-items: center; }
.dsc-trigger { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 0 8px 0 12px; white-space: nowrap; }
.dsc-trigger:hover, .dsc-trigger:focus-visible { border-color: var(--accent-b); outline: none; }
.dsc-trigger svg { flex: none; color: var(--tx2); }
.dsc-pick ha-dropdown-item { font-size: 14px; }
.dsc-dinp { height: 26px; border: 1px solid var(--bd); background: var(--bg2); color: var(--tx); border-radius: 13px; padding: 0 10px; font-size: 12.5px; font-family: inherit; min-width: 88px; cursor: pointer; text-align: center; color-scheme: dark; }

/* energy flow */
.dsc-flow { display: flex; justify-content: center; align-items: flex-start; overflow: hidden; }
.dsc-stage { position: relative; flex: 0 0 auto; transform-origin: top center; }
.dsc-svg { position: absolute; left: 0; top: 0; overflow: visible; }
.dsc-line { fill: none; stroke: var(--line); stroke-width: 1; stroke-dasharray: 6; stroke-linecap: round; }
.dsc-node { position: absolute; display: flex; flex-direction: column; align-items: center; }
.dsc-node.start { align-items: flex-start; text-align: left; }
.dsc-node.end { align-items: flex-end; text-align: right; }
.dsc-details { font-size: 10.5px; line-height: 13px; color: var(--tx2); white-space: pre; font-variant-numeric: tabular-nums; margin-top: 2px; }
/* The power and, beside it in smaller type, its voltage and current. */
.dsc-valrow { display: flex; align-items: baseline; gap: 6px; margin-top: 6px; }
.dsc-valrow .dsc-val { margin-top: 0; }
.dsc-aside { font-size: 8.5px; line-height: 10px; color: var(--tx3); white-space: pre; font-variant-numeric: tabular-nums; letter-spacing: 0.1px; }
.dsc-aside:empty { display: none; }
/* Under a centred tile the power stays centred and its readings sit to its
   right, on the same baseline: an empty column on the left as wide as them. */
.dsc-valrow.centered { display: grid; grid-template-columns: 1fr auto 1fr; column-gap: 6px; width: max-content; align-items: baseline; }
.dsc-valrow.centered .dsc-aside { justify-self: start; }
/* The inverter's and the battery's temperatures. */
.dsc-temp { position: absolute; display: flex; align-items: center; gap: 3px; font-size: 9.5px; line-height: 12px; color: var(--tx2); white-space: nowrap; font-variant-numeric: tabular-nums; }
.dsc-temp:empty { display: none; }
.dsc-temp.centered { transform: translateX(-50%); }
.dsc-temp svg { flex: none; opacity: 0.8; }
.dsc-temp.hot { color: #FF9A5C; }
.dsc-temp.cold { color: var(--cyan, #67C2FE); }
/* The grid's phases under it, in the same small type, in columns. */
.dsc-node[data-node="grid"] .dsc-details { font-size: 8.5px; line-height: 11px; color: var(--tx3); letter-spacing: 0.1px; white-space: normal; }
.dsc-phases { display: grid; grid-template-columns: auto auto auto auto; column-gap: 4px; justify-content: end; }
.dsc-phases > span { text-align: right; white-space: nowrap; }
.dsc-phases > .lbl { text-align: left; padding-right: 2px; }
.dsc-phases > .sep { text-align: center; }
/* A figure with its entity behind it opens it on a click. */
[data-entity]:not([data-entity=""]) { cursor: pointer; }
.dsc-aside [data-entity]:hover, .dsc-phases [data-entity]:hover, .dsc-val[data-entity]:hover, .dsc-temp[data-entity]:hover { color: var(--tx); }
.dsc-battery { width: 31px; height: 31px; }
.dsc-node.link { cursor: pointer; }
.dsc-tile { background: var(--tile-bg); border: 1px solid var(--bd); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--icon); }
.dsc-tile > span { display: flex; align-items: center; justify-content: center; }
.dsc-tile svg { width: 100%; height: 100%; }
.dsc-val { margin-top: 6px; font-size: 12px; color: var(--tx); white-space: nowrap; }
.dsc-val i { font-style: normal; font-size: 10px; margin-left: 2px; }
.dsc-val.idle { color: var(--tx3); }
.dsc-sub { font-size: 12px; line-height: 1.1; margin-top: 2px; color: var(--green); white-space: nowrap; }
.dsc-sub.off { color: var(--tx3); }

/* summary */
.dsc-sum { display: flex; flex-direction: column; gap: 12px; }
.dsc-stile { display: flex; align-items: center; gap: 14px; background: var(--bg2); border-radius: 16px; padding: 14px 16px; min-width: 0; }
.dsc-stile > svg { width: 48px; height: 48px; flex: 0 0 48px; }
.dsc-stx { min-width: 0; }
.dsc-stx.grow { flex: 1; }
.dsc-stl { font-size: 13.5px; color: var(--tx2); line-height: 1.25; }
.dsc-stv { margin-top: 3px; font-size: 26px; line-height: 1; }
/* today's production against its forecast */
.dsc-fc { display: flex; align-items: baseline; gap: 5px; font-size: 12px; color: var(--tx2); }
.dsc-fc b { font-size: 15px; color: var(--tx); }
.dsc-fc small { font-size: 10.5px; color: var(--tx3); }
.dsc-fc .sp { flex: 1; }
.dsc-today { margin-top: 4px; flex-wrap: wrap; row-gap: 2px; }
.dsc-fc b.dsc-today-v { font-size: 26px; line-height: 1; }
.dsc-fc-part { display: inline-flex; align-items: baseline; gap: 5px; }
.dsc-fc-sep { color: var(--tx3); margin: 0 3px 0 4px; }
/* the battery's cells */
.dsc-stile.column { flex-direction: column; align-items: stretch; gap: 12px; }
.dsc-cells-head { display: flex; align-items: center; gap: 14px; }
.dsc-cells-head > svg { width: 48px; height: 48px; flex: 0 0 48px; }
.dsc-cells-count { color: var(--tx); font-weight: 600; margin-left: 2px; }
.dsc-cstats { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 5px; }
.dsc-cstat { display: inline-flex; align-items: baseline; gap: 4px; font-size: 11px; color: var(--tx3); }
.dsc-cstat b { font-size: 16px; color: var(--tx); }
.dsc-cstat[data-level="ok"] b { color: var(--green); }
.dsc-cstat[data-level="warn"] b { color: #F2B518; }
.dsc-cstat[data-level="bad"] b { color: #FF7A7A; }
/* The cells in one row: slim bars filled to their level, the voltage on them. */
.dsc-cells { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 4px; }
.dsc-cell { position: relative; height: 24px; border-radius: 6px; background: rgba(255, 255, 255, 0.05); overflow: hidden; display: flex; align-items: center; justify-content: center; box-shadow: inset 0 0 0 1px var(--bd); }
.dsc-cell i { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(61, 206, 118, 0.22); transition: height 0.6s ease; }
.dsc-cell b { position: relative; font-size: 10.5px; font-weight: 500; color: var(--tx2); letter-spacing: -0.1px; }
.dsc-cell.max { box-shadow: inset 0 0 0 1px rgba(255, 154, 92, 0.75); }
.dsc-cell.max b { color: #FF9A5C; }
.dsc-cell.min { box-shadow: inset 0 0 0 1px rgba(91, 155, 255, 0.75); }
.dsc-cell.min b { color: var(--accent-b); }
.dsc-cell.none { opacity: 0.5; }
.dsc-fc-bar { margin-top: 8px; height: 6px; border-radius: 3px; background: rgba(255, 255, 255, 0.08); overflow: hidden; }
.dsc-fc-bar i { display: block; height: 100%; width: 0; border-radius: 3px; background: linear-gradient(90deg, #3BCE76, #F2B518); transition: width 0.6s ease; }
.dsc-stv small { font-size: 11px; color: var(--tx3); margin-left: 5px; font-weight: 400; }

/* rings */
.dsc-rings { display: flex; flex-direction: column; gap: 18px; align-items: center; padding-top: 4px; }
.dsc-ring { display: flex; align-items: center; justify-content: center; gap: 18px; width: 100%; }
.dsc-ring > svg { flex: none; }
.dsc-rside { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dsc-rside.r { text-align: right; align-items: flex-end; }
.dsc-rpct { font-size: 19px; }
.dsc-rkv { font-size: 10.5px; color: var(--tx3); }
.dsc-rlbl { font-size: 12px; color: var(--tx2); margin-top: 2px; margin-bottom: 6px; }

/* charts */
.dsc-lg { display: grid; grid-template-columns: 1fr 1fr; gap: 7px 18px; margin: 8px 0 4px; }
.dsc-lgi { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--tx2); cursor: pointer; min-width: 0; border: 0; background: none; padding: 0; text-align: left; }
.dsc-lgi.off { opacity: 0.38; }
.dsc-lgd { width: 8px; height: 8px; border-radius: 50%; flex: 0 0 8px; }
.dsc-lgd.sq { width: 10px; height: 10px; border-radius: 3px; flex: 0 0 10px; }
.dsc-chart { width: 100%; position: relative; }
.dsc-chart svg { display: block; width: 100%; }
.dsc-chart text { font-family: inherit; }
.dsc-tip { position: absolute; pointer-events: none; background: rgba(4, 22, 30, 0.95); border: 1px solid var(--bd); border-radius: 10px; padding: 8px 10px; font-size: 11.5px; color: var(--tx); opacity: 0; transition: opacity 0.12s; white-space: nowrap; z-index: 5; }
.dsc-tip.on { opacity: 1; }
.dsc-tip i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; margin-right: 6px; }

/* dialogs: warnings, outage statistics */
dialog.dsc-dlg {
  width: min(560px, calc(100vw - 32px)); max-height: 82vh; padding: 0; overflow: auto;
  background: #0F323F; color: var(--tx); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 16px;
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.55); font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif));
}
dialog.dsc-dlg::backdrop { background: rgba(1, 10, 16, 0.62); backdrop-filter: blur(3px); }
.dlg-h { display: flex; align-items: center; gap: 8px; padding: 12px 16px; font-size: 15px; font-weight: 600; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
.dlg-h .sp { flex: 1; }
.dlg-x { background: none; border: 0; color: var(--tx2); font-size: 15px; cursor: pointer; padding: 3px 8px; border-radius: 8px; line-height: 1; }
.dlg-x:hover { background: rgba(255, 255, 255, 0.08); color: #fff; }
.dlg-tab { font-size: 12px; font-weight: 400; color: var(--tx2); padding: 3px 11px; border-radius: 12px; cursor: pointer; background: rgba(255, 255, 255, 0.07); border: 0; }
.dlg-tab.on { font-weight: 600; color: #fff; background: var(--accent); }
.dlg-body { padding: 4px 18px 6px; }
.dlg-f { padding: 10px 18px 15px; font-size: 11.5px; color: var(--tx3); border-top: 1px solid rgba(255, 255, 255, 0.08); }
.dlg-note { padding: 16px; color: var(--tx2); }
.wm-row { display: flex; justify-content: space-between; align-items: baseline; gap: 18px; padding: 11px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.07); }
.wm-row:last-child { border-bottom: 0; }
.wm-l { color: var(--tx2); font-size: 13.5px; flex: none; }
.wm-sub { margin-top: 3px; font-size: 11px; color: var(--tx3); }
.wm-v { font-size: 13.5px; text-align: right; line-height: 1.5; }
.wm-v .ok { color: var(--green); font-weight: 600; }
.wm-v .err { color: #FF7A7A; font-weight: 600; }
.wm-v.dim { color: var(--tx3); }
.os-chart { display: flex; align-items: flex-end; gap: 6px; padding: 14px 14px 0; }
.os-chart.month { gap: 2px; }
.os-col { display: flex; flex-direction: column; align-items: center; gap: 3px; min-width: 0; flex: 1; }
.os-bar { width: 100%; border-radius: 5px 5px 0 0; background: linear-gradient(180deg, #FF9A8D, #E5493C); }
.os-bar.zero { border-radius: 2px 2px 0 0; background: rgba(255, 255, 255, 0.14); }
.os-bar.unknown { border-radius: 2px 2px 0 0; background: rgba(255, 255, 255, 0.06); }
.os-num { font-weight: 700; font-size: 11px; color: #FFB3A9; line-height: 1; white-space: nowrap; }
.os-num.zero { color: transparent; }
.os-lbl { font-size: 10.5px; color: rgba(234, 246, 250, 0.5); white-space: nowrap; min-height: 12px; }
`;
