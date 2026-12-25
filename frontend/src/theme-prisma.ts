// The Prisma layout (Pro, screens/layouts/PrismaLayout.tsx): rooms as bands of light, with no cards on the first
// screen. Sizes are multiples of --p, worked out from the screen; the fill moves with transform only, so
// dragging never lays the page out again.
export const themePrisma = String.raw`
.app-shell.view-prisma > .screen.pz {
  --p: calc(var(--px) * var(--hd-ui, 1)); --u: calc(var(--p)*6.8); --ease: cubic-bezier(.22,.9,.25,1); --r: calc(var(--p)*28*var(--hd-r,1));
  --bg: color-mix(in oklab, var(--ambient-4) 34%, #0a090c); --off: color-mix(in oklab, var(--ambient-2) 22%, #18171c); --off2: color-mix(in oklab, var(--ambient-2) 26%, #212026);
  --chip: rgba(255,255,255,.09); --chip2: rgba(255,255,255,.17); --dark: #1d1408; --bright: #f6f2ec; --onbright: #14110f;
  position: relative; z-index: 1; display: flex; flex-direction: column; gap: calc(var(--p)*14); box-sizing: border-box; height: calc(var(--hd-vh, 1vh)*100); min-height: 0; max-width: none; margin: 0; overflow: clip;
  padding: calc(var(--p)*18) calc(var(--p)*22) calc(var(--p)*18 + env(safe-area-inset-bottom)); background: var(--bg); color: var(--ink); font: 500 calc(var(--p)*15)/1.3 var(--f-body);
}
.app-shell.view-prisma.has-keybar > .screen.pz { padding-bottom: calc(30px + var(--p)*14 + env(safe-area-inset-bottom)); }
.app-shell.view-prisma :is(.edit-fab, .rc-fab) { display: none; }
.app-shell.view-prisma > .screen.pz.pz--day { --bg: color-mix(in oklab, var(--ambient-3) 14%, #ebe7e0); --off: color-mix(in oklab, var(--ambient-3) 14%, #dbd6cd); --off2: color-mix(in oklab, var(--ambient-3) 16%, #d2ccc2); --chip: rgba(34,30,24,.08); --chip2: rgba(34,30,24,.15); --bright: #221e18; --onbright: #fff;
  --ink: #221e18; --ink-2: rgba(34,30,24,.7); --ink-3: rgba(34,30,24,.58); --glass: rgba(34,30,24,.075); --glass-strong: rgba(34,30,24,.12); --line: transparent; --hd-frame: transparent; color-scheme: light; }
.app-shell .pz :where(.pz-act, .pz-ic, .pz-round, .pz-pill, .pz-lens button, .pz-menu button, .pz-veil) { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.app-shell .pz :where(h1, h2, h3, p) { margin: 0; }
.app-shell .pz-gap { flex: 1; }

.app-shell .pz--day .hd-notice { border-color: transparent; background: color-mix(in oklab, #ffb52e 34%, transparent); color: #5b3a00; }
.app-shell .pz--day .hd-notice--confirm { background: #221e18; color: #fff; }
.app-shell .pz--day .hd-notice__icon { color: inherit; }
.app-shell .pz--day .spotify-card__source { color: var(--ink-2); }
.app-shell .pz--day .p3-zoom, .app-shell .pz--day .p3-zoom button { color: rgba(34,30,24,.7) !important; }
.app-shell .pz--day .light-pip:not(.light-pip--active) { background: rgba(34,30,24,.18); }

/* ---------- top and foot ---------- */
.app-shell .pz-head { display: flex; align-items: center; gap: calc(var(--p)*14); flex: none; min-height: calc(var(--p)*58); }
.app-shell .pz-head h1 { padding-left: calc(var(--p)*6); font: 300 calc(var(--p)*54)/1 var(--f-display); letter-spacing: -.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.app-shell .pz-say { min-width: 0; color: var(--ink-2); line-height: 1.35; }
.app-shell .pz-say :is(b, span) { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .pz-say b { color: var(--ink); font-weight: 600; }
.app-shell .pz-lens { flex: none; display: flex; padding: calc(var(--p)*4); border-radius: 99px; background: var(--chip); }
.app-shell .pz-lens button { display: flex; align-items: center; justify-content: center; gap: calc(var(--p)*8); min-width: calc(var(--p)*44); height: calc(var(--p)*42); padding: 0 calc(var(--p)*15); border-radius: 99px; color: var(--ink-2); font-weight: 600; white-space: nowrap; transition: background .3s, color .3s; }
.app-shell .pz-lens button[aria-pressed="true"] { background: var(--bright); color: var(--onbright); }
.app-shell .pz--tight .pz-head .pz-lens button { padding: 0 calc(var(--p)*13); }
.app-shell .pz--tight .pz-head .pz-lens button:not([aria-pressed="true"]) span { display: none; }
.app-shell .pz-round { flex: none; display: grid; place-items: center; width: calc(var(--p)*46); height: calc(var(--p)*46); border-radius: 50%; background: var(--chip); }
.app-shell .pz .pz-round--on { background: var(--bright); color: var(--onbright); }
.app-shell .pz-pill { flex: none; display: flex; align-items: center; justify-content: center; gap: calc(var(--p)*9); height: calc(var(--p)*48); padding: 0 calc(var(--p)*18); border-radius: 99px; background: var(--chip); font-weight: 600; white-space: nowrap; }
.app-shell .pz-pill:disabled { opacity: .45; cursor: default; }
.app-shell .pz :is(.pz-round, .pz-pill, .pz-lens button, .pz-ic--on, .pz-act):active:not(:disabled) { box-shadow: none; scale: .94; }
.app-shell .pz :is(.pz-round, .pz-pill, .pz-lens button, .pz-act) svg { width: calc(var(--p)*20); height: calc(var(--p)*20); flex: none; }
.app-shell .pz-status { flex: 0 1 auto; min-width: 0; }
.app-shell .pz-status .context-header { flex-wrap: nowrap; }
.app-shell .pz-status .context-header__right > .round-action:last-child { display: none; }
.app-shell .pz :is(.weather-chip, .pz-status .round-action) { border-color: transparent; background: var(--chip); backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .pz-status .context-header__right { gap: calc(var(--p)*9); }
.app-shell .pz--tight .pz-status .weather-chip small { display: none; }
.app-shell .pz-notices { flex: none; overflow-x: auto; scrollbar-width: none; margin-top: calc(var(--p)*-4); }
.app-shell .pz-notices:empty { display: none; }
.app-shell .pz-foot { display: flex; align-items: center; gap: calc(var(--p)*8); flex: none; min-height: calc(var(--p)*50); }
.app-shell .pz-scenes { flex: 1; min-width: 0; }
.app-shell .pz .scene-section { margin: 0; }
.app-shell .pz .scene-section > .operational-heading { display: none; }
.app-shell .pz .scene-strip { flex-wrap: nowrap; margin: 0; padding: 0; overflow-x: auto; scrollbar-width: none; gap: calc(var(--p)*8); }
.app-shell .pz .scene-strip > * { flex: none; }
.app-shell .pz .scene-strip button { border-color: transparent; }
.app-shell .pz .scene-strip .hd-item > button:first-child { min-height: calc(var(--p)*48); background: var(--chip); color: var(--ink); backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .pz .scene-strip .hd-item > button.scene-strip__lit:first-child { background: var(--bright); color: var(--onbright); }
.app-shell .pz.screen--editing .scene-strip { padding: calc(var(--p)*12) calc(var(--p)*10) calc(var(--p)*4); }
.app-shell .pz .edit-hint { margin: 0 0 calc(var(--p)*12); }
.app-shell .pz-hint { flex: none; display: flex; align-items: center; gap: calc(var(--p)*14); }
.app-shell .pz-hint .edit-hint { flex: 1; margin: 0; }

/* ---------- the bands ---------- */
.app-shell .pz-main { position: relative; flex: 1; min-height: 0; display: flex; margin: 0 calc(var(--p)*-4); overflow: auto hidden; scrollbar-width: none; }
.app-shell .pz :is(.pz-main, .pz-row, .pz-scroll, .pz-rest, .pz-notices, .pz-menu, .pz-arrange, .scene-strip, .pz-status)::-webkit-scrollbar { display: none; }
.app-shell .pz-slot { position: relative; flex: var(--w, 1) 1 0; min-width: calc(var(--p)*112); margin: 0 calc(var(--p)*4); }
.app-shell .pz-slot--thin { flex-grow: .4; min-width: calc(var(--p)*58); }
.app-shell .pz-slot--sliver { flex-grow: .001; min-width: calc(var(--p)*35); margin: 0 calc(var(--p)*3); }
.app-shell .pz-slot--open { flex-grow: 60; min-width: min(62vw, calc(var(--p)*800)); }
.app-shell.hd-motion .pz-slot { transition: flex-grow .55s var(--ease), min-width .55s var(--ease); }
.app-shell .pz-b { position: relative; box-sizing: border-box; min-width: 0; overflow: hidden; border-radius: var(--r); background: linear-gradient(var(--off), var(--off2)); cursor: pointer; touch-action: pan-x; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; outline-offset: -3px;
  --c1: color-mix(in oklab, var(--c, #ffb45e) 88%, #a33c00); --c2: var(--c, #ffb45e); --c3: color-mix(in oklab, var(--c, #ffb45e) 52%, #fff); }
.app-shell .pz-slot > .pz-b, .app-shell .pz-hold > .pz-b { position: absolute; inset: 0; }
.app-shell .pz-in { position: absolute; inset: 0; }
.app-shell .pz-f, .app-shell .pz-g { position: absolute; inset: 0; transform: translateY(calc((1 - var(--f))*100%)); opacity: 0; pointer-events: none; }
.app-shell .pz-f { border-radius: var(--r) var(--r) 0 0; background: linear-gradient(to top, var(--c1), var(--c2) 78%, var(--c3)); }
.app-shell .pz-g { top: calc(var(--p)*-150); background: linear-gradient(to bottom, transparent, var(--c2) calc(var(--p)*170)); transform: translateY(calc((1 - var(--f))*(100% - var(--p)*150))); }
.app-shell .pz-on > .pz-f { opacity: 1; }
.app-shell .pz-on > .pz-g { opacity: .3; }
.app-shell.hd-motion .pz-b :is(.pz-f, .pz-g, .pz-fab, .pz-vol) { transition: transform .5s var(--ease), opacity .35s; }
.app-shell.hd-motion .pz-b--held :is(.pz-f, .pz-g, .pz-fab, .pz-vol) { transition: opacity .35s; }
.app-shell .pz-h { position: absolute; top: calc(var(--p)*11); left: 50%; width: calc(var(--p)*42); max-width: 50%; height: calc(var(--p)*5); border-radius: 9px; background: rgba(40,24,4,.36); translate: -50% 0; }
.app-shell .pz-b--still .pz-h { display: none; }
.app-shell .pz-top { position: absolute; z-index: 2; top: calc(var(--p)*14); left: calc(var(--p)*13); right: calc(var(--p)*13); display: flex; align-items: center; justify-content: space-between; gap: calc(var(--p)*6); color: var(--ink-2); font-weight: 600; }
.app-shell .pz-top em, .app-shell .pz-warm { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: normal; font-weight: 600; }
.app-shell .pz-warm { position: absolute; z-index: 2; top: calc(var(--p)*26); right: calc(var(--p)*15); color: var(--ink-2); }
.app-shell .pz-ic { flex: none; display: grid; place-items: center; width: calc(var(--p)*44); height: calc(var(--p)*44); border-radius: 50%; color: var(--ink); }
.app-shell .pz .pz-ic--on { background: var(--chip); }
.app-shell .pz-ic svg { width: calc(var(--p)*23); height: calc(var(--p)*23); }
.app-shell .pz-ic .hd-ha-icon { --ha-icon-display: block; --mdc-icon-size: calc(var(--p)*23) !important; width: calc(var(--p)*23) !important; height: calc(var(--p)*23) !important; display: flex !important; line-height: 0; }
.app-shell .pz-full > :is(.pz-top, .pz-warm), .app-shell .pz-full > .pz-top .pz-ic { color: var(--dark); }
.app-shell .pz .pz-full > .pz-top .pz-ic--on { background: rgba(20,12,4,.1); }
.app-shell .pz-full > .pz-top { top: calc(var(--p)*24); }
.app-shell .pz-full > .pz-warm { top: calc(var(--p)*36); }
.app-shell .pz-words { position: absolute; z-index: 2; left: calc(var(--p)*18); right: calc(var(--p)*10); bottom: calc(var(--p)*20); }
.app-shell .pz-on > .pz-words { color: var(--dark); }
.app-shell .pz-num { font: 300 calc(var(--p)*52)/1 var(--f-display); letter-spacing: -.045em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.app-shell .pz-num small { margin-left: .06em; font: 500 .42em/1 var(--f-display); letter-spacing: 0; opacity: .7; }
.app-shell .pz-name { display: block; margin-top: calc(var(--p)*6); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 calc(var(--p)*17.5)/1.2 var(--f-body); }
.app-shell .pz-b:not(.pz-b--flat) .pz-name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal; overflow-wrap: anywhere; }
.app-shell .pz-sub { display: block; margin-top: calc(var(--p)*3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(var(--p)*13.5); opacity: .76; }
.app-shell .pz-side { position: absolute; z-index: 2; bottom: calc(var(--p)*22); left: 50%; max-height: calc(100% - var(--p)*96); overflow: hidden; text-overflow: ellipsis; writing-mode: vertical-rl; transform: translateX(-50%) rotate(180deg); color: var(--ink-2); font: 600 calc(var(--p)*16)/1.2 var(--f-body); white-space: nowrap; opacity: 0; pointer-events: none; }
.app-shell .pz-thin :is(.pz-words, .pz-warm, .pz-now) { display: none; }
.app-shell .pz-thin .pz-top { left: 0; right: 0; justify-content: center; }
.app-shell .pz-thin .pz-ic { background: none; color: var(--ink-2); }
.app-shell .pz-thin .pz-full .pz-ic { color: var(--dark); }
.app-shell .pz-thin .pz-h { width: calc(var(--p)*20); }
.app-shell .pz-slot--thin .pz-side { opacity: 1; }
.app-shell .pz-slot--sliver .pz-b { --r: calc(var(--p)*17.5*var(--hd-r,1)); }
.app-shell .pz-acts { display: flex; align-items: center; gap: calc(var(--p)*7); margin-top: calc(var(--p)*12); }
.app-shell .pz .pz-act { flex: none; display: grid; place-items: center; width: calc(var(--p)*42); height: calc(var(--p)*42); border-radius: 50%; background: rgba(20,12,4,.13); }
.app-shell .pz .pz-act--main { background: #fff; color: #1b1512; }
.app-shell .pz .pz-act:disabled { opacity: .4; cursor: default; }
.app-shell .pz-act--up svg { rotate: -90deg; }
.app-shell .pz-act--down svg { rotate: 90deg; }
.app-shell .pz-now { position: absolute; z-index: 2; left: calc(var(--p)*12); right: calc(var(--p)*12); bottom: calc(var(--p)*138); display: flex; align-items: center; gap: calc(var(--p)*9); padding: calc(var(--p)*7); border-radius: calc(var(--p)*17*var(--hd-r,1)); background: rgba(20,12,4,.15); color: var(--dark); font: 600 calc(var(--p)*13.5)/1.2 var(--f-body); }
.app-shell .pz-now i { flex: none; width: calc(var(--p)*38); height: calc(var(--p)*38); border-radius: calc(var(--p)*11*var(--hd-r,1)); background: #9b7bff center/cover; }
.app-shell .pz-now span { min-width: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }

/* Curtains: cloth over the sky. */
.app-shell .pz-sky { background: linear-gradient(#141c3a, #31406e 60%, #6a6f9c); color: #fff; }
.app-shell .pz--day .pz-sky { background: linear-gradient(#6fa9dc, #b9d8ee 65%, #e9f0e4); }
.app-shell .pz-fab { position: absolute; inset: 0; transform: translateY(calc(var(--v)*-100%)); border-radius: 0 0 calc(var(--p)*10) calc(var(--p)*10); background: repeating-linear-gradient(90deg, #8d8071 0, #cbbca8 5px, #a39583 11px); box-shadow: 0 12px 26px rgba(0,0,0,.32); pointer-events: none; }
.app-shell .pz-slats .pz-fab { background: repeating-linear-gradient(180deg, #e2dccf 0, #cfc7b8 11px, #97907f 13px); }
.app-shell .pz-fab .pz-h { top: auto; bottom: calc(var(--p)*10); }
.app-shell .pz .pz-sky .pz-ic { background: rgba(14,16,34,.5); color: #fff; }
.app-shell .pz-sky .pz-words { left: calc(var(--p)*8); right: calc(var(--p)*8); bottom: calc(var(--p)*8); padding: calc(var(--p)*12); border-radius: calc(var(--p)*21*var(--hd-r,1)); background: rgba(14,16,34,.62); color: #fff; }
.app-shell .pz .pz-sky .pz-act { flex: 0 1 calc(var(--p)*42); min-width: 0; height: auto; aspect-ratio: 1; background: rgba(255,255,255,.2); }
.app-shell .pz-sky .pz-side { color: #fff; }

/* Players: the cover art, with the volume rising over it. */
.app-shell .pz-art { background: linear-gradient(rgba(12,6,34,.05) 30%, rgba(12,6,34,.82)), var(--art, linear-gradient(200deg, #ff5b8a, #7a35ff 55%, #1c0f4a)) center/cover; color: #fff; }
.app-shell .pz-art--off { background: linear-gradient(#34303c, #201d27); }
.app-shell .pz-vol { position: absolute; inset: 0; transform: translateY(calc((1 - var(--v))*100%)); background: rgba(255,255,255,.12); opacity: 0; pointer-events: none; }
.app-shell .pz-b--held .pz-vol { opacity: 1; }
.app-shell .pz .pz-art :is(.pz-ic, .pz-top) { color: #fff; }
.app-shell .pz .pz-art .pz-ic--on { background: rgba(14,10,30,.42); }
.app-shell .pz .pz-art .pz-act:not(.pz-act--main) { background: rgba(255,255,255,.2); }
.app-shell .pz-art .pz-top em { padding: calc(var(--p)*4) calc(var(--p)*9); border-radius: 99px; background: rgba(14,10,30,.42); font-size: calc(var(--p)*13); }

/* ---------- a room, the house or a page, open among the bands ---------- */
.app-shell .pz-open { position: absolute; inset: 0; display: flex; flex-direction: column; gap: calc(var(--p)*12); }
.app-shell.hd-motion .pz-open { animation: pz-in .5s .12s var(--ease) both; }
@keyframes pz-in { from { opacity: 0; transform: translateY(14px); } }
.app-shell .pz-title { flex: none; display: flex; align-items: center; gap: calc(var(--p)*10); min-height: calc(var(--p)*54); }
.app-shell .pz-title h2 { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-left: calc(var(--p)*4); font: 300 calc(var(--p)*46)/1.15 var(--f-display); letter-spacing: -.035em; }
.app-shell .pz-note { flex: none; display: flex; align-items: center; gap: calc(var(--p)*6); padding-left: calc(var(--p)*6); color: var(--ink-2); font-weight: 600; white-space: nowrap; }
.app-shell .pz-row { flex: 1; min-height: 0; display: flex; gap: calc(var(--p)*8); overflow: auto hidden; scrollbar-width: none; border-radius: var(--r); }
.app-shell .pz-row > .pz-b { flex: 1 0 calc(var(--p)*106); max-width: calc(var(--p)*230); }
.app-shell .pz-row--all > .pz-b { max-width: none; }
.app-shell .pz-row > :is(.pz-d--climate, .pz-d--cover) { flex: 1.3 0 calc(var(--p)*158); }
.app-shell .pz-row > .pz-d--media { flex: 1.8 0 calc(var(--p)*196); max-width: calc(var(--p)*330); }
.app-shell .pz-row > .pz-d--wide { flex-basis: calc(var(--p)*230); max-width: none; }
.app-shell .pz-row .pz-num { font-size: calc(var(--p)*46); }
.app-shell .pz-row .pz-name { font-size: calc(var(--p)*16.5); }
.app-shell .pz-row .pz-d--media .pz-name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal; font: 300 calc(var(--p)*28)/1.1 var(--f-display); letter-spacing: -.02em; }
.app-shell .pz-row .pz-d--media .pz-act--main { width: calc(var(--p)*52); height: calc(var(--p)*52); }
.app-shell .pz-d--gone { opacity: .45; }
.app-shell .pz-sep { flex: none; display: grid; place-items: center; width: calc(var(--p)*30); color: var(--ink-2); font: 600 calc(var(--p)*14)/1.2 var(--f-body); }
.app-shell .pz-sep span { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; }
.app-shell .pz-rest { flex: 3 0 calc(var(--p)*330); min-width: 0; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; border-radius: var(--r); font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }
.app-shell .pz-scroll { flex: 1; min-height: 0; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; margin: 0 calc(var(--p)*-8); padding: calc(var(--p)*4) calc(var(--p)*8) calc(var(--p)*24); font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }
.app-shell .pz .pz-grid { grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*21), 1fr)); gap: calc(var(--p)*8); }
.app-shell .pz :is(.room-card, .device-tile, .widget-card) { backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .pz :is(.room-card, .device-tile, .widget-card):not(.room-card--active, .device-tile--active) { border-color: transparent; }
.app-shell .pz :is(.sensor-strip, .scene-section--room) { margin-bottom: calc(var(--p)*10); }
.app-shell .pz-plan { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.app-shell .pz-plan > .fp { flex: 1 1 auto; min-height: 0; height: auto; }
.app-shell .pz-none { margin: auto; color: var(--ink-2); }

/* ---------- Edit mode: the bands themselves are dragged ---------- */
.app-shell .pz-arrange { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: calc(var(--p)*12); overflow: auto; scrollbar-width: none; margin: 0 calc(var(--p)*-8); padding: calc(var(--p)*10) calc(var(--p)*8) 0; }
.app-shell .pz-bands { flex: 1 0 auto; min-height: calc(var(--p)*300); display: flex; gap: calc(var(--p)*8); }
.app-shell .pz-bands > .hd-item { flex: 1 1 0; min-width: calc(var(--p)*84); border-radius: var(--r); }
.app-shell .pz-bands > .hd-item:not(.hd-item--dragging) { animation: none; }
.app-shell .pz-hold { position: relative; height: 100%; }
.app-shell .pz-hold .pz-b { inset: 0; }
.app-shell .pz-bands .pz-thin .pz-side { opacity: 1; }
.app-shell .pz .hd-item__badge--remove { z-index: 4; }

/* ---------- menu ---------- */
.app-shell .pz .pz-veil { position: absolute; inset: 0; z-index: 20; background: rgba(5,4,8,.5); }
.app-shell .pz-menu { position: absolute; z-index: 21; top: calc(var(--p)*16); right: calc(var(--p)*16); bottom: calc(var(--p)*16); display: flex; flex-direction: column; gap: calc(var(--p)*14); width: calc(var(--p)*370); box-sizing: border-box; padding: calc(var(--p)*22); border-radius: calc(var(--p)*32*var(--hd-r,1)); overflow: hidden auto; scrollbar-width: none; background: color-mix(in oklab, var(--off2) 82%, var(--bg)); }
.app-shell .pz-menu header { display: flex; align-items: center; justify-content: space-between; }
.app-shell .pz-menu h2 { font: 300 calc(var(--p)*34)/1.1 var(--f-display); letter-spacing: -.03em; }
.app-shell .pz-menu h3 { margin-top: auto; color: var(--ink-2); font: 600 calc(var(--p)*14)/1.2 var(--f-body); }
.app-shell .pz-menu nav button { display: flex; align-items: center; gap: calc(var(--p)*14); width: 100%; min-height: calc(var(--p)*49); padding: 0 calc(var(--p)*13); border-radius: calc(var(--p)*18*var(--hd-r,1)); text-align: left; font-weight: 600; font-size: calc(var(--p)*16); }
.app-shell .pz-menu nav button[aria-current="true"] { background: var(--chip); }
.app-shell .pz-menu nav svg { width: calc(var(--p)*21); height: calc(var(--p)*21); flex: none; }
.app-shell .pz-menu .pz-lens button { flex: 1; padding: 0 calc(var(--p)*8); }
.app-shell.hd-motion .pz-menu { animation: pz-menu .4s var(--ease); }
@keyframes pz-menu { from { transform: translateX(110%); } }

/* A phone on its side, a low screen. */
.app-shell .pz--short { gap: calc(var(--p)*9); }
.app-shell .pz--short .pz-num, .app-shell .pz--short .pz-row .pz-num { font-size: calc(var(--p)*40); }
.app-shell .pz--short .pz-now { display: none; }

/* ---------- phones and upright tablets: the bands lie down ---------- */
.app-shell.view-prisma > .screen.pz--flat { gap: calc(var(--p)*9); padding: calc(var(--p)*12) calc(var(--p)*12) calc(var(--p)*12 + env(safe-area-inset-bottom)); --r: calc(var(--p)*23*var(--hd-r,1)); --u: calc(var(--p)*6.3); }
.app-shell .pz--flat .pz-head { flex-wrap: wrap; gap: calc(var(--p)*8); }
.app-shell .pz--flat .pz-head h1 { font-size: calc(var(--p)*42); }
.app-shell .pz--flat .pz-head > .pz-gap { display: none; }
.app-shell .pz--flat .pz-say { flex: 1; font-size: calc(var(--p)*13.5); }
.app-shell .pz--flat .pz-status { display: flex; align-items: center; gap: calc(var(--p)*9); order: 5; flex: 1 1 100%; overflow-x: auto; scrollbar-width: none; }
.app-shell .pz--flat .pz-status .context-header { flex: 1; }
.app-shell .pz--flat .pz-status .context-header__right { width: 100%; }
.app-shell .pz--flat .pz-status .weather-chip { margin-right: auto; }
.app-shell .pz--flat .pz-floors { overflow-x: auto; scrollbar-width: none; }
.app-shell .pz--flat .pz-floors button { flex: 1 0 auto; height: calc(var(--p)*36); }
.app-shell .pz--flat .pz-main { flex-direction: column; margin: calc(var(--p)*-3) 0; overflow: hidden auto; }
.app-shell .pz--flat .pz-slot { flex: 1 0 calc(var(--p)*68); width: 100%; min-width: 0; margin: calc(var(--p)*3) 0; max-height: calc(var(--p)*150); }
.app-shell .pz--flat .pz-slot--thin { flex: .4 0 calc(var(--p)*50); }
.app-shell .pz--flat .pz-slot--sliver { display: none; }
.app-shell .pz--flat .pz-slot--open { flex: 1 0 100%; max-height: none; margin: 0; }
.app-shell .pz-b--flat { touch-action: pan-y; }
.app-shell .pz-b--flat .pz-f { transform: translateX(calc((var(--f) - 1)*100%)); border-radius: 0 var(--r) var(--r) 0; background: linear-gradient(90deg, var(--c1), var(--c2) 78%, var(--c3)); }
.app-shell .pz-b--flat .pz-g { top: 0; right: calc(var(--p)*-90); transform: translateX(calc((var(--f) - 1)*(100% - var(--p)*90))); background: linear-gradient(90deg, var(--c2) calc(100% - var(--p)*110), transparent); }
.app-shell .pz-b--flat .pz-h { top: 50%; left: auto; right: calc(var(--p)*8); width: calc(var(--p)*4); height: calc(var(--p)*28); translate: 0 -50%; }
.app-shell .pz-b--flat :is(.pz-top, .pz-full > .pz-top) { top: 0; bottom: 0; left: calc(var(--p)*9); right: auto; justify-content: flex-start; }
.app-shell .pz-b--flat .pz-top em, .app-shell .pz-b--flat .pz-warm { display: none; }
.app-shell .pz-b--flat .pz-on .pz-ic { color: var(--dark); }
.app-shell .pz .pz-b--flat .pz-on .pz-ic--on { background: rgba(20,12,4,.1); }
.app-shell .pz-b--flat .pz-words { left: calc(var(--p)*62); right: calc(var(--p)*14); top: 0; bottom: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; column-gap: calc(var(--p)*10); align-content: center; align-items: center; }
.app-shell .pz-b--flat .pz-name { grid-area: 1 / 1; margin: 0; font-size: calc(var(--p)*16.5); }
.app-shell .pz-b--flat .pz-sub { grid-area: 2 / 1; margin: 0; font-size: calc(var(--p)*13); }
.app-shell .pz-b--flat .pz-num { grid-area: 1 / 2 / span 2; padding: calc(var(--p)*4) calc(var(--p)*9); border-radius: calc(var(--p)*14); font-size: calc(var(--p)*30) !important; color: var(--ink); }
.app-shell .pz-b--flat .pz-full .pz-num { color: var(--dark); }
.app-shell .pz-b--flat .pz-in:not(.pz-full) .pz-num, .app-shell .pz-b--flat:is(.pz-heat, .pz-sky) .pz-num { background: rgba(14,16,34,.62); color: #fff; }
.app-shell .pz-b--flat .pz-acts { grid-area: 1 / 3 / span 2; margin: 0; gap: calc(var(--p)*5); }
.app-shell .pz .pz-b--flat .pz-act { width: calc(var(--p)*40); height: calc(var(--p)*40); }
.app-shell .pz .pz-b--flat.pz-heat .pz-act { background: rgba(14,16,34,.62); color: #fff; }
.app-shell .pz-b--flat .pz-side { left: calc(var(--p)*62); top: 50%; bottom: auto; max-height: none; writing-mode: horizontal-tb; transform: translateY(-50%); }
.app-shell .pz-b--flat.pz-thin :is(.pz-num, .pz-acts), .app-shell .pz-b--flat .pz-words ~ .pz-side, .app-shell .pz--flat .pz-row > .pz-d--cover .pz-num { display: none; }
.app-shell .pz-b--flat.pz-thin .pz-top { left: calc(var(--p)*9); right: auto; }
.app-shell .pz-b--flat.pz-sky { background: linear-gradient(90deg, #141c3a, #6a6f9c); }
.app-shell .pz-b--flat .pz-fab { transform: translateX(calc(var(--v)*100%)); border-radius: calc(var(--p)*12) 0 0 calc(var(--p)*12); }
.app-shell .pz-b--flat .pz-fab .pz-h { left: calc(var(--p)*8); right: auto; bottom: auto; }
.app-shell .pz-b--flat.pz-sky .pz-words { background: none; }
.app-shell .pz-b--flat.pz-sky :is(.pz-name, .pz-sub) { justify-self: start; max-width: 100%; box-sizing: border-box; padding: 0 calc(var(--p)*8); background: rgba(14,16,34,.62); opacity: 1; }
.app-shell .pz-b--flat.pz-sky .pz-name { border-radius: calc(var(--p)*9) calc(var(--p)*9) calc(var(--p)*9) 0; padding-block: calc(var(--p)*2); }
.app-shell .pz-b--flat.pz-sky .pz-sub { border-radius: 0 0 calc(var(--p)*9) calc(var(--p)*9); padding-bottom: calc(var(--p)*2); }
.app-shell .pz .pz-b--flat.pz-sky .pz-act { background: rgba(14,16,34,.62); }
.app-shell .pz-b--flat .pz-vol { transform: translateX(calc((var(--v) - 1)*100%)); }
.app-shell .pz-b--flat.pz-art { background: linear-gradient(90deg, rgba(12,6,34,.78), rgba(12,6,34,.3)), var(--art, linear-gradient(90deg, #1c0f4a, #7a35ff 55%, #ff5b8a)) center/cover; }
.app-shell .pz-b--flat.pz-art--off { background: linear-gradient(90deg, #34303c, #201d27); }
.app-shell .pz--flat .pz-title { min-height: calc(var(--p)*48); }
.app-shell .pz--flat .pz-title h2 { font-size: calc(var(--p)*34); }
.app-shell .pz--flat .pz-row { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-auto-rows: min-content; grid-auto-flow: row dense; align-content: start; overflow: hidden auto; }
.app-shell .pz--flat .pz-row > .pz-b { grid-column: 1 / -1; height: calc(var(--p)*84); max-width: none; }
.app-shell .pz--flat .pz-row > .pz-d--light { grid-column: span 2; height: calc(var(--p)*210); touch-action: pan-x; }
.app-shell .pz--flat .pz-row > .pz-d--light.pz-d--wide { grid-column: span 4; }
.app-shell .pz--flat .pz-row > .pz-d--light .pz-words { left: calc(var(--p)*13); right: calc(var(--p)*6); bottom: calc(var(--p)*14); }
.app-shell .pz--flat .pz-row > .pz-d--light .pz-num { font-size: calc(var(--p)*36); }
.app-shell .pz--flat .pz-row > .pz-d--light .pz-name { font-size: calc(var(--p)*15); }
.app-shell .pz--flat .pz-row > .pz-d--media { height: calc(var(--p)*104); }
.app-shell .pz--flat .pz-row > .pz-d--media .pz-name { -webkit-line-clamp: 1; font: 600 calc(var(--p)*17)/1.2 var(--f-body); letter-spacing: 0; }
.app-shell .pz--flat .pz-row > .pz-d--media .pz-act--main { width: calc(var(--p)*46); height: calc(var(--p)*46); }
.app-shell .pz--flat .pz-sep { grid-column: 1 / -1; width: auto; place-items: start; padding: calc(var(--p)*8) calc(var(--p)*6) 0; }
.app-shell .pz--flat .pz-sep span { writing-mode: horizontal-tb; transform: none; }
.app-shell .pz--flat .pz-rest { grid-column: 1 / -1; overflow: visible; padding: calc(var(--p)*4) 0 calc(var(--p)*16); }
.app-shell .pz--flat .pz-grid { grid-template-columns: repeat(auto-fill, minmax(calc(var(--p)*160), 1fr)); }
.app-shell .pz--flat .pz-foot { min-height: calc(var(--p)*54); }
.app-shell .pz--flat .pz-foot .pz-lens { flex: 1; }
.app-shell .pz--flat .pz-foot .pz-lens button { flex: 1; height: calc(var(--p)*46); padding: 0; }
.app-shell .pz--flat .pz-foot .pz-lens button[aria-pressed="true"] { flex: 1.8; }
.app-shell .pz--flat .pz-foot .pz-lens button:not([aria-pressed="true"]) span { display: none; }
.app-shell .pz--flat .pz-foot .pz-round { width: calc(var(--p)*54); height: calc(var(--p)*54); }
.app-shell .pz--flat .pz-menu { top: auto; left: 0; right: 0; bottom: 0; width: auto; max-height: 86%; border-radius: calc(var(--p)*30) calc(var(--p)*30) 0 0; padding-bottom: calc(var(--p)*22 + env(safe-area-inset-bottom)); }
.app-shell.hd-motion .pz--flat .pz-menu { animation-name: pz-menu-up; }
@keyframes pz-menu-up { from { transform: translateY(100%); } }
.app-shell .pz--flat .pz-hint { flex-wrap: wrap; }
.app-shell .pz--flat .pz-hint .edit-hint { flex: 1 1 100%; }
.app-shell .pz--flat .pz-bands { flex: none; flex-direction: column; min-height: 0; }
.app-shell .pz--flat .pz-bands > .hd-item { flex: none; height: calc(var(--p)*62); min-width: 0; }
.app-shell .pz--flat .pz-bands .pz-num { display: none; }
@media (prefers-reduced-motion: reduce) { .app-shell .pz *, .app-shell .pz { transition-duration: .01ms !important; animation-duration: .01ms !important; } }
`;
