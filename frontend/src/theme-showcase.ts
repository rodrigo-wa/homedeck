// The Showcase layout (Pro, screens/layouts/ShowcaseLayout.tsx): a carousel of lit rooms, and Home's other cards as
// capsules under it. The top, the open room and the day look come from theme-maquette.ts. The script moves each
// scene with transform and opacity; here only their shapes, their light and the capsules are drawn.
export const themeShowcase = String.raw`
.app-shell.view-showcase { --vt-lit1: #5d5146; --vt-lit2: #2b2624; --vt-off1: #343c47; --vt-off2: #1d2026; --vt-floor: #1f1b19; --vt-cap: color-mix(in oklab, var(--ambient-2) 8%, #282b31); --mq-card: var(--vt-cap); --mq-bg: color-mix(in oklab, var(--ambient-4) 10%, #17191d); }
.app-shell.view-showcase[data-mq="day"] { --vt-lit1: #fbeed6; --vt-lit2: #ecd6b4; --vt-off1: #f3f0ea; --vt-off2: #d9d4ca; --vt-floor: #f1e4cd; --vt-cap: #f8f5f0; --mq-card: var(--vt-cap); --mq-bg: #e8e2d8; }
.app-shell.view-showcase > .screen.vt { overflow-x: clip; background: radial-gradient(80% 70% at 50% 34%, color-mix(in oklab, var(--mq-bg) 86%, #fff), var(--mq-bg) 78%); }
.app-shell.view-showcase > .screen.vt.mq--home { min-height: calc(var(--hd-vh, 1vh)*100); gap: calc(var(--u)*1.6); }

/* ---------- the carousel ---------- */
.app-shell .vt-show { position: relative; flex: 1 0 calc(var(--u)*44); display: flex; flex-direction: column; min-width: 0; }
.app-shell .vt-stage { position: relative; flex: 1; margin: 0 calc(var(--u)*-3); perspective: calc(var(--w, 300px)*4.2); touch-action: pan-y; cursor: grab; outline: none; }
.app-shell .vt-stage:active { cursor: grabbing; }
.app-shell .vt-aura { position: absolute; left: 14%; right: 14%; top: -8%; bottom: -6%; pointer-events: none; }
.app-shell.hd-motion .vt-aura { transition: opacity .9s; }
.app-shell .vt-card { position: absolute; left: 50%; top: 50%; width: var(--w, 300px); height: var(--h, 420px); visibility: hidden; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.app-shell .vt-card.mq-fly { z-index: 200 !important; }
.app-shell .vt-in, .app-shell.view-showcase .mq-stage, .app-shell .vt-tile { position: relative; overflow: hidden; border-radius: calc(var(--u)*4.4*var(--hd-r,1)); background: linear-gradient(var(--vt-off1), var(--vt-off2)); }
.app-shell .vt-in { height: 100%; }
/* The shadow is a gradient: a blurred one is drawn again on every frame in Safari. */
.app-shell .vt-card::before { content: ""; position: absolute; left: -9%; right: -9%; bottom: -9%; height: 34%; background: radial-gradient(closest-side, rgba(0,0,0,.8), rgba(0,0,0,.42) 58%, transparent); }
.app-shell .mq--day .vt-card::before { background: radial-gradient(closest-side, rgba(92,72,46,.5), rgba(92,72,46,.24) 58%, transparent); }
.app-shell .vt-card { will-change: transform, opacity; }
.app-shell :is(.vt-slide, .vt-name, .vt-acts, .vt-dim) { will-change: transform, opacity; }
.app-shell .vt-in::before, .app-shell.view-showcase .mq-stage::before, .app-shell .vt-tile::before { content: ""; position: absolute; inset: 0; background: linear-gradient(var(--vt-lit1), var(--vt-lit2)); opacity: 0; }
.app-shell .vt-card--lit .vt-in::before, .app-shell.view-showcase .mq-stage--lit::before, .app-shell .vt-tile.vt-card--lit::before { opacity: 1; }
.app-shell.hd-motion .vt-in::before, .app-shell.hd-motion.view-showcase .mq-stage::before { transition: opacity .8s; }
.app-shell .vt-slide { position: absolute; left: -19%; width: 138%; top: 2%; bottom: 13%; }
.app-shell .vt-slide > .mq-well { height: 100%; }
.app-shell.view-showcase :is(.vt-slide, .mq-stage) .mq-shade { opacity: .6; }
.app-shell .vt-floor { position: absolute; left: 0; right: 0; bottom: 0; height: 40%; background: linear-gradient(transparent, color-mix(in oklab, var(--vt-floor) 88%, transparent) 78%); pointer-events: none; }
/* Safari and Chrome don't always round what is inside a card that is being turned: each layer has its own corners. */
.app-shell .vt-floor { border-radius: 0 0 calc(var(--u)*4.4*var(--hd-r,1)) calc(var(--u)*4.4*var(--hd-r,1)); }
.app-shell .vt-dim, .app-shell .vt-in::before, .app-shell.view-showcase .mq-stage::before, .app-shell .vt-tile::before { border-radius: inherit; }
.app-shell .vt-open { position: absolute; inset: 0; padding: 0; border: 0; border-radius: inherit; background: none; cursor: inherit; }
.app-shell .vt-card--front .vt-open { cursor: pointer; }
.app-shell .vt .vt-open:active { box-shadow: none; }
.app-shell .vt-open:focus-visible { outline: 2px solid var(--ink); outline-offset: calc(var(--u)*-1); }
.app-shell .vt-name { position: absolute; left: calc(var(--u)*2.8); bottom: calc(var(--u)*2.8); max-width: calc(100% - var(--u)*5.6); color: var(--ink); pointer-events: none; }
.app-shell .vt-name strong { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; padding-bottom: .06em; font: 300 calc(var(--u)*4.1)/1.08 var(--f-display); letter-spacing: -.025em; text-wrap: balance; }
.app-shell .vt-name span { display: block; margin-top: calc(var(--u)*.6); padding-right: calc(var(--u)*7); font: 500 calc(var(--u)*1.75)/1.25 var(--f-body); color: var(--ink-2); }
.app-shell .vt-name > * { width: fit-content; max-width: 100%; box-sizing: border-box; }
.app-shell .vt-acts { position: absolute; right: calc(var(--u)*2.6); bottom: calc(var(--u)*2.6); pointer-events: none; }
.app-shell .vt-acts .mq-switch { display: block; pointer-events: none; background: color-mix(in oklab, var(--ink) 18%, transparent); }
.app-shell .vt-card--front .mq-switch { pointer-events: auto; }
.app-shell .vt-acts .mq-switch[aria-checked="true"] { background: var(--mq-on); }
.app-shell .vt-links { position: absolute; top: calc(var(--u)*2); left: calc(var(--u)*2); right: calc(var(--u)*2); }
.app-shell .vt-links:empty { display: none; }
.app-shell .vt-links .hd-links { margin: 0; padding: calc(var(--u)*.9) calc(var(--u)*1.2); border-radius: calc(var(--u)*2.6*var(--hd-r,1)); background: color-mix(in oklab, var(--vt-cap) 82%, transparent); }
.app-shell .vt-in:has(.hd-links) .mq-eq { display: none; }
.app-shell .vt-in .mq-eq { top: calc(var(--u)*2.6); right: calc(var(--u)*2.8); }
.app-shell .vt-dim { position: absolute; inset: 0; background: var(--mq-bg); opacity: 0; pointer-events: none; }
.app-shell .vt-dots { display: flex; justify-content: center; gap: calc(var(--u)*.8); padding-top: calc(var(--u)*1.6); }
.app-shell .vt-dots i { width: calc(var(--u)*.7); height: calc(var(--u)*.7); border-radius: 9px; background: var(--ink); opacity: .26; }
.app-shell .vt-dots .vt-dot--on { width: calc(var(--u)*2.6); opacity: .85; }
.app-shell.hd-motion .vt-dots i { transition: width .35s var(--mq-ease), opacity .35s; }
.app-shell .vt .mq-row { justify-content: center; }
.app-shell .vt .mq-scenes { flex: 0 1 auto; }

/* ---------- the capsules ---------- */
.app-shell .vt :is(.mq-pill, .weather-chip, .round-action, .hd-agenda__button, .mq-dim, .mq-back) , .app-shell .vt .scene-strip .hd-item > button:not(.scene-strip__lit):first-child { background: var(--vt-cap); }
.app-shell .vt-pills.hd-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--u)*1.3); }
.app-shell .vt-pills.hd-grid:empty { display: none; }
.app-shell .vt-pills > .hd-item { min-width: 0; }
.app-shell .vt-pills:not(.hd-grid--editing) > .hd-item:not(.hd-item--wide) { max-width: calc(var(--u)*34); }
.app-shell .vt-pills > .hd-item > :is(.device-tile, .widget-card) { height: 100%; background-color: var(--vt-cap); box-shadow: none; }
.app-shell .vt-pills > .hd-item > :is(.device-tile--active, .widget-card--playing) { background-color: var(--paper); }
/* One line: the icon, what it says and its name. */
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > :is(.device-tile, .widget-card) { flex-direction: row; align-items: center; justify-content: flex-start; gap: calc(var(--u)*1.3); height: calc(var(--u)*7.6); min-height: 0; padding: calc(var(--u)*1) calc(var(--u)*2.4) calc(var(--u)*1) calc(var(--u)*1.5); border-radius: calc(var(--u)*3*var(--hd-r,1)); text-align: left; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) :is(.device-tile__top, .widget-card__icon) { flex: none; min-height: 0; margin: 0; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) :is(.device-tile__icon, .widget-card__icon) { width: calc(var(--u)*4.6); height: calc(var(--u)*4.6); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .device-tile__copy { flex: 1; min-width: 0; margin: 0; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .device-tile__copy :is(strong, span) { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .device-tile > :not(.device-tile__top, .device-tile__copy, .device-tile__lock, .device-tile__confirm, .device-tile__busy), .app-shell .vt-pills > .hd-item:not(.hd-item--wide) :is(.device-tile__guard, .device-tile__since, .hd-folder__arrow) { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card:not(.spotify-card) { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; align-content: center; column-gap: calc(var(--u)*1.3); row-gap: calc(var(--u)*.3); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card:not(.spotify-card) > * { grid-column: 2; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card > .widget-card__icon { grid-area: 1 / 1 / 3 / 2; position: static; align-self: center; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card > .widget-card__label { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card > strong { max-width: none; margin: 0; font: 600 calc(var(--u)*2)/1.2 var(--f-body); letter-spacing: 0; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .widget-card > p { margin: 0; font: 500 calc(var(--u)*1.65)/1.2 var(--f-body); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: block; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .hd-recent > :is(.hd-recent__row, .hd-recent__empty) { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > :is(.hd-recent, .fp-card) > .widget-card__label { position: static; display: block; grid-row: 1 / 3; align-self: center; margin: 0; color: var(--ink); font: 600 calc(var(--u)*2)/1.15 var(--f-body); letter-spacing: 0; text-transform: none; }
.app-shell .vt-pills > .hd-item > .widget-card--alert { border-color: transparent; background: color-mix(in oklab, var(--bad) 26%, var(--vt-cap)); }
/* The player: the song, and its buttons beside it. */
.app-shell .vt-pills > .hd-item:has(> .spotify-card) { width: calc(var(--u)*31); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .spotify-card { padding-right: calc(var(--u)*1.5); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__meta { flex-direction: row; align-items: center; justify-content: flex-start; gap: calc(var(--u)*1); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) :is(.spotify-card__source > span, .spotify-card__progress, .hd-volume-bar, .spotify-card__controls > button:not(.spotify-card__pp)) { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__source { order: 0; display: grid; place-items: center; flex: none; width: calc(var(--u)*4.6); height: calc(var(--u)*4.6); border-radius: 50%; background: color-mix(in oklab, currentColor 18%, transparent); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__source svg { width: 50%; height: 50%; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__meta:has(.spotify-card__thumb) .spotify-card__source { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__thumb { width: calc(var(--u)*4.8); height: calc(var(--u)*4.8); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__line { flex: 1; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__copy { gap: calc(var(--u)*.3); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__copy strong { max-width: none; margin: 0; font: 600 calc(var(--u)*2)/1.2 var(--f-body); letter-spacing: 0; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__copy small { font-size: calc(var(--u)*1.65); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__controls { flex: none; margin: 0; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) .spotify-card__controls > .spotify-card__pp { width: calc(var(--u)*4.6); height: calc(var(--u)*4.6); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .spotify-card--idle > .spotify-card__start { width: calc(var(--u)*4.6); height: calc(var(--u)*4.6); }
/* The plan: small, beside its name. */
.app-shell .vt-pills > .hd-item:has(> .fp-card) { width: calc(var(--u)*24); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .fp-card { padding-left: calc(var(--u)*2.4); }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .fp-card > .widget-card__icon { display: none; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .fp-card > .widget-card__label { grid-column: 1 / 3; width: 50%; white-space: normal; }
.app-shell .vt-pills > .hd-item:not(.hd-item--wide) > .fp-card > .fp-card__plan { left: 56%; right: calc(var(--u)*1.6); top: calc(var(--u)*1) !important; bottom: calc(var(--u)*1); }
/* Anything made larger: a whole card, in lines of its own after the capsules. */
.app-shell .vt-pills > .hd-item--wide { flex: 0 1 calc(var(--u)*46); height: calc(var(--u)*18.6); order: 2; }
.app-shell .vt-pills > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8) { height: calc(var(--u)*38.5); }
.app-shell .vt-pills > .hd-item--x6 { flex-basis: calc(var(--u)*70); }
.app-shell .vt-pills > .hd-item--x8 { flex-basis: calc(var(--u)*94); }
.app-shell .vt-pills > .hd-item--wide > :first-child { height: 100%; }
.app-shell .vt-pills:not(.hd-grid--editing):has(> .hd-item--wide):has(> .hd-item:not(.hd-item--wide))::before { content: ""; order: 1; flex: 0 0 100%; height: 0; margin-top: calc(var(--u)*-1.3); }
/* While arranging everything is on one grid, in its real order. */
.app-shell .vt-pills.hd-grid.hd-grid--editing { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*22), 1fr)); grid-auto-rows: calc(var(--u)*8.6); grid-auto-flow: row dense; }
.app-shell .vt-pills.hd-grid--editing > .hd-item { order: 0; width: auto; height: auto; }
.app-shell .vt-pills.hd-grid--editing > .hd-item > :first-child { height: 100% !important; }
.app-shell .vt-pills.hd-grid--editing > .hd-item--wide { grid-row: span 2; }
.app-shell .vt-pills.hd-grid--editing > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8) { grid-row: span 4; }
.app-shell .vt-pills > .hd-add-tile { grid-row: span 1; min-height: 0; flex-direction: row; align-items: center; justify-content: center; gap: calc(var(--u)*1); padding: calc(var(--u)*1) calc(var(--u)*1.4); text-align: left; font-size: calc(var(--u)*1.75); line-height: 1.2; }
.app-shell .vt-pills > .hd-add-tile > span { flex: none; margin: 0; width: calc(var(--u)*4); height: calc(var(--u)*4); }
.app-shell .vt-pills > .hd-item:has(> .vt-tile) { grid-row: span 3; }
.app-shell .vt-pills > .hd-item:has(> .vt-tile) .hd-item__badge--size { display: none; }
.app-shell .vt-tile { height: 100%; }
.app-shell .vt-tile > .mq-well { position: absolute; inset: 2% -8% 22%; }
.app-shell .vt-tile > strong { position: absolute; left: calc(var(--u)*2); right: calc(var(--u)*2); bottom: calc(var(--u)*1.7); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 calc(var(--u)*2)/1.2 var(--f-body); }
.app-shell.hd-motion .mq--home.vt:not(.screen--editing) :is(.vt-pills > .hd-item, .mq-row) { animation: mq-in .6s var(--mq-ease) both; }

/* ---------- the open room: its scene is the same card, larger ---------- */
.app-shell.view-showcase .mq-stage { display: flex; box-shadow: var(--mq-drop); }
.app-shell.view-showcase .mq-stage > .mq-well { flex: 1; height: auto; margin: calc(var(--u)*2) 0; }
.app-shell.view-showcase .mq-strip > button[aria-current="true"] { background: var(--vt-cap); }

.app-shell .mq--day .fp-card:not(.fp-card--image) .fp-room:not(.fp-room--lit)::before { border-color: rgba(42,37,32,.24); }

/* ---------- standing up, phones and low screens ---------- */
@media (max-width: 720px) {
  .app-shell .vt-show { flex-basis: 46vh; }
  .app-shell .vt-stage { margin: 0 calc(var(--u)*-2.4); }
  .app-shell .vt-pills.hd-grid, .app-shell .vt-pills.hd-grid.hd-grid--editing { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: calc(var(--u)*9.4); grid-auto-flow: row dense; }
  .app-shell .vt-pills > .hd-item:not(.hd-item--wide) > :is(.device-tile, .widget-card) { height: 100%; }
  .app-shell .vt-pills > .hd-item, .app-shell .vt-pills:not(.hd-grid--editing) > .hd-item:not(.hd-item--wide) { width: auto; height: auto; max-width: none; order: 0; }
  .app-shell .vt-pills > .hd-item--wide { grid-row: span 2; }
  .app-shell .vt-pills > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8) { grid-row: span 4; }
  .app-shell .vt-pills:not(.hd-grid--editing).hd-grid::before { display: none; }
  .app-shell .vt .mq-scenes { flex: 1 1 100%; }
}
@media (max-height: 520px) and (orientation: landscape) { .app-shell .vt-show { flex-basis: 62vh; } .app-shell .vt-dots { display: none; } }
@media (prefers-reduced-motion: reduce) { .app-shell .vt * { transition-duration: .01ms !important; animation-duration: .01ms !important; } }
`;
