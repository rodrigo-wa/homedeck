// The Maquette layout (Pro, screens/layouts/MaquetteLayout.tsx): sober cards with a lit 3D model of each room
// standing out of them. It has a day and a night look; the dock and the Edit button, outside its screen, follow it
// through data-mq on the shell. Light spreads with one mask, and the rest moves with transform and opacity only.
export const themeMaquette = String.raw`
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) { --mq-bg: color-mix(in oklab, var(--ambient-4) 16%, #121418); --mq-card: color-mix(in oklab, var(--ambient-2) 9%, #1e2126); --mq-card2: color-mix(in oklab, var(--ambient-2) 9%, #2a2e35); --mq-ease: cubic-bezier(.22,.9,.25,1); --mq-on: color-mix(in oklab, var(--on) 62%, #d98e35);
  --mq-drop: 0 calc(var(--u)*1.6) calc(var(--u)*3.6) calc(var(--u)*-1.4) rgba(0,0,0,.5); background: var(--mq-bg); }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .ambient-background, .app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .live-sky { display: none; }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > :is(.screen, .navigation-dock, .edit-fab, .rc-fab) { --ink: #f3efe9; --ink-2: rgba(243,239,233,.66); --ink-3: rgba(243,239,233,.5); --glass: var(--mq-card); --glass-strong: var(--mq-card2); --line: transparent; --hd-frame: transparent; --hd-blur: 0px; }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal)[data-mq="day"] { --mq-bg: #e8e2d8; --mq-card: #f6f3ed; --mq-card2: #e4ddd1; --mq-drop: 0 calc(var(--u)*1.4) calc(var(--u)*3.4) calc(var(--u)*-1.2) rgba(92,72,46,.28); }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal)[data-mq="day"] > :is(.screen, .navigation-dock, .edit-fab, .rc-fab) { --ink: #2a2520; --ink-2: rgba(42,37,32,.7); --ink-3: rgba(42,37,32,.6); --paper: color-mix(in oklab, var(--on) 26%, #fffaf0); --paper-ink: #2a2520; --paper-ink-2: rgba(42,37,32,.7); color-scheme: light; }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .screen.mq { position: relative; z-index: 1; gap: calc(var(--u)*2); box-sizing: border-box; padding-top: calc(var(--u)*2.6); color: var(--ink); background: var(--mq-bg); transition: background .7s; }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .screen.mq > * { animation: none !important; }
.app-shell .mq :where(h1, p) { margin: 0; }
.app-shell .mq :where(button) { font: inherit; }
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) :is(.device-tile, .widget-card, .navigation-dock, .edit-fab, .weather-chip, .round-action, .rc-fab) { backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .mq :is(.device-tile, .widget-card, .mq-card) { border-radius: calc(var(--u)*3.6*var(--hd-r,1)); box-shadow: var(--mq-drop); transition: background .5s, color .4s, transform .25s var(--mq-ease); }

/* ---------- top ---------- */
/* Above the room: the area where it turns is larger than its picture. */
.app-shell .mq-head { position: relative; z-index: 4; display: flex; align-items: center; gap: calc(var(--u)*2); min-height: calc(var(--u)*7.4); }
.app-shell .mq-head > h1 { font: 300 calc(var(--u)*7.4)/1 var(--f-display); letter-spacing: -.035em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.app-shell .mq-say { min-width: 0; color: var(--ink-2); font: 500 calc(var(--u)*1.85)/1.35 var(--f-body); }
.app-shell .mq-say :is(b, span) { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .mq-say b { color: var(--ink); font-weight: 600; }
.app-shell .mq-say span::first-letter { text-transform: uppercase; }
.app-shell .mq-status { flex: 0 1 auto; min-width: 0; margin-left: auto; display: flex; align-items: center; gap: calc(var(--u)*1.2); }
.app-shell .mq-status .context-header { flex-wrap: nowrap; }
.app-shell .mq-status .context-header__right { gap: calc(var(--u)*1.2); }
.app-shell .mq :is(.weather-chip, .round-action) { border-color: transparent; background: var(--mq-card); box-shadow: none; }
.app-shell .mq .round-action.hd-child-lock--on { background: var(--paper, #f4edd9); color: var(--paper-ink, #1b1712); }
.app-shell.hd-motion .mq-look svg { animation: mq-spin .6s var(--mq-ease); }
@keyframes mq-spin { from { transform: rotate(-120deg) scale(.4); opacity: 0; } }
.app-shell .mq-back { flex: none; display: grid; place-items: center; width: calc(var(--u)*5.8); height: calc(var(--u)*5.8); padding: 0; border: 0; border-radius: var(--hd-round,50%); background: var(--mq-card); color: inherit; cursor: pointer; }
.app-shell .mq-back svg { rotate: 180deg; }
.app-shell .mq-title { min-width: 0; }
.app-shell .mq-title h1 { font: 300 calc(var(--u)*4.7)/1.05 var(--f-display); letter-spacing: -.03em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .mq-title span { display: block; margin-top: calc(var(--u)*.4); color: var(--ink-2); font: 500 calc(var(--u)*1.8)/1.2 var(--f-body); }
.app-shell .mq-notices { overflow-x: auto; scrollbar-width: none; margin-top: calc(var(--u)*-.8); }
.app-shell .mq-notices:empty { display: none; }
.app-shell .mq-row { display: flex; align-items: center; gap: calc(var(--u)*1); }
.app-shell .mq-row:empty { display: none; }
.app-shell .mq-scenes { flex: 1; min-width: 0; }
.app-shell .mq-row .scene-section { margin: 0; }
.app-shell .mq-row .scene-section > .operational-heading { display: none; }
.app-shell .mq-row .scene-strip { margin: 0; padding: 0; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
.app-shell .mq-row .scene-strip > * { flex: none; }
.app-shell .mq.screen--editing .mq-row .scene-strip { padding: calc(var(--u)*1.4) calc(var(--u)*1.2) calc(var(--u)*.6); }
.app-shell .mq .scene-strip .hd-item > button:first-child { border-color: transparent; background: var(--mq-card); box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .mq .scene-strip .hd-item > button.scene-strip__lit:first-child { background: var(--paper); color: var(--paper-ink); }
.app-shell .mq-pill { flex: none; display: flex; align-items: center; gap: calc(var(--u)*.9); height: calc(var(--u)*5.4); padding: 0 calc(var(--u)*2); border: 0; border-radius: var(--hd-pill,99px); background: var(--mq-card); color: inherit; font: 600 calc(var(--u)*1.75)/1 var(--f-body); white-space: nowrap; cursor: pointer; }
/* Beside the Edit button, so it never covers the switch of a room. */
@media (min-width: 1001px) and (orientation: landscape) { .app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .rc-fab { bottom: var(--dock-bottom); right: calc(var(--u)*5.4 + var(--dock-height)); } }


.app-shell .mq-pill svg { flex: none; width: calc(var(--u)*2.2); height: calc(var(--u)*2.2); }

/* ---------- the grid: a room takes three rows, any other card two ---------- */
.app-shell .mq .home-grid.mq-home { row-gap: calc(var(--u)*1.9); column-gap: calc(var(--u)*1.8); padding-top: calc(var(--u)*2.2); grid-auto-rows: minmax(calc(var(--u)*8.6), 1fr); }
.app-shell .mq .mq-home > :is(.hd-item, .hd-add-tile) { grid-row: span 2; }
.app-shell .mq .mq-home > .hd-item--small { grid-row: span 1; }
.app-shell .mq .mq-home > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8) { grid-row: span 4; }
.app-shell .mq .mq-home > .hd-item:has(> .mq-card) { grid-row: span 3; }
.app-shell .mq .mq-home > .hd-item--small:has(> .mq-card) { grid-row: span 2; }
.app-shell .mq .mq-home > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8):has(> .mq-card) { grid-row: span 6; }
.app-shell .mq .mq-home > .hd-item > :first-child { height: 100%; }
.app-shell .mq .hd-item.mq-fly { z-index: 12; position: relative; }
/* The card that comes back from its room is already there: it must not fade in as the others do. */
.app-shell .mq:not(.screen--editing) .hd-grid > .hd-item[data-flown] { animation: none !important; }

/* ---------- a card ---------- */
.app-shell .mq-card { position: relative; box-sizing: border-box; height: 100%; min-height: calc(var(--u)*18); background: var(--mq-card); color: var(--ink); cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; }
.app-shell .mq-card--gone { opacity: .5; }
.app-shell .mq-card__open { position: absolute; inset: 0; z-index: 2; padding: 0; border: 0; border-radius: inherit; background: none; cursor: pointer; }
.app-shell .mq .mq-card__open:active { box-shadow: none; }
.app-shell .mq-card > .mq-well { position: absolute; inset: calc(var(--u)*-2.6) calc(var(--u)*.7) calc(var(--u)*8); }
.app-shell .mq-card--big > .mq-well { inset: calc(var(--u)*-2.4) calc(var(--u)*-1.2) calc(var(--u)*9); }
.app-shell .mq-card__foot { position: absolute; z-index: 3; left: calc(var(--u)*2.2); right: calc(var(--u)*1.8); bottom: calc(var(--u)*1.5); display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: calc(var(--u)*1); pointer-events: none; }
.app-shell .mq-card__foot > div { display: contents; }
.app-shell .mq-card__foot strong { grid-column: 1 / -1; }
.app-shell .mq-card__foot div span { align-self: center; }
.app-shell .mq-card__foot strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 calc(var(--u)*2.1)/1.2 var(--f-body); }
.app-shell .mq-card__foot div span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink-2); font: 500 calc(var(--u)*1.65)/1.2 var(--f-body); }
.app-shell .mq-card--big .mq-card__foot { left: calc(var(--u)*2.8); right: calc(var(--u)*2.6); bottom: calc(var(--u)*2.5); }
.app-shell .mq-card--big .mq-card__foot strong { font: 300 calc(var(--u)*4.4)/1.1 var(--f-display); letter-spacing: -.03em; }
.app-shell .mq-card--big .mq-card__foot div span { font-size: calc(var(--u)*1.85); }
.app-shell .mq-card__links { position: absolute; z-index: 3; top: calc(var(--u)*1.6); right: calc(var(--u)*1.6); width: 44%; }
.app-shell .mq-card__links:empty { display: none; }
.app-shell .mq-card__links .hd-links { margin: 0; }
.app-shell .mq-card:has(.hd-links):not(.mq-card--big) > .mq-well { right: 46%; }
.app-shell .mq-switch { position: relative; flex: none; width: calc(var(--u)*6.2); height: calc(var(--u)*3.6); padding: 0; border: 0; border-radius: 99px; background: var(--mq-card2); cursor: pointer; pointer-events: auto; transition: background .4s; }
.app-shell .mq-switch::after { content: ""; position: absolute; inset: calc(var(--u)*-1.2) calc(var(--u)*-1); }
.app-shell .mq-switch i { position: absolute; left: calc(var(--u)*.4); top: calc(var(--u)*.4); width: calc(var(--u)*2.8); height: calc(var(--u)*2.8); border-radius: 50%; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.3); transition: transform .4s cubic-bezier(.3,1.35,.45,1); }
.app-shell .mq-switch[aria-checked="true"] { background: var(--mq-on); }
.app-shell .mq-switch[aria-checked="true"] i { transform: translateX(calc(var(--u)*2.6)); }
.app-shell .mq .mq-switch:active:not(:disabled) { box-shadow: none; }
.app-shell .mq-eq { position: absolute; z-index: 3; top: calc(var(--u)*1.7); right: calc(var(--u)*1.8); display: flex; align-items: flex-end; gap: calc(var(--u)*.35); height: calc(var(--u)*1.8); color: var(--mq-on); pointer-events: none; }
.app-shell .mq-eq i { width: calc(var(--u)*.45); height: 100%; border-radius: 9px; background: currentColor; transform: scaleY(.45); transform-origin: bottom; }
.app-shell .mq-eq i:nth-child(2) { transform: scaleY(.9); }
.app-shell.hd-anim .mq-eq i { animation: mq-eq .9s ease-in-out infinite alternate; }
.app-shell.hd-anim .mq-eq i:nth-child(2) { animation-duration: .7s; }
.app-shell.hd-anim .mq-eq i:nth-child(3) { animation-duration: 1.1s; }
@keyframes mq-eq { from { transform: scaleY(.25); } to { transform: scaleY(1); } }

/* ---------- a miniature: the room with its lamps off, and over it the same room lit ---------- */
.app-shell .mq-well { container-type: size; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.app-shell .mq-mini { position: relative; flex: none; width: min(100cqw, calc(100cqh*var(--ar))); aspect-ratio: var(--ar); }
.app-shell .mq-turn { position: absolute; inset: 0; transform: perspective(calc(var(--u)*90)) rotateY(calc(var(--tx, 0)*9deg)) rotateX(calc(var(--ty, 0)*-5deg)); }
.app-shell.hd-motion .mq-turn { transition: transform .5s var(--mq-ease); }
.app-shell .mq-turn > img, .app-shell .mq-light, .app-shell .mq-light > * { position: absolute; inset: 0; width: 100%; height: 100%; }
.app-shell .mq-light { opacity: var(--lit, 0); --mq-reach: 0%; }
/* The mask is there only while the light spreads or draws back: moving a masked picture is slow. */
.app-shell .mq-mini--spread .mq-light { -webkit-mask-image: radial-gradient(circle farthest-corner at var(--lx) var(--ly), #000 calc(var(--mq-reach) - 34%), transparent var(--mq-reach)); mask-image: radial-gradient(circle farthest-corner at var(--lx) var(--ly), #000 calc(var(--mq-reach) - 34%), transparent var(--mq-reach)); }
.app-shell .mq-light:has(> i) { isolation: isolate; }
.app-shell .mq-mini--lit .mq-light { --mq-reach: 136%; }
.app-shell.hd-motion .mq-light { transition: --mq-reach .75s cubic-bezier(.5,0,.6,1), opacity .7s ease; }
.app-shell.hd-motion .mq-mini--lit .mq-light { transition: --mq-reach 1.15s cubic-bezier(.2,.6,.3,1), opacity .35s ease; }
.app-shell .mq-light > i { background: var(--tint); mix-blend-mode: color; opacity: .62; -webkit-mask-size: 100% 100%; mask-size: 100% 100%; }
.app-shell .mq-shade { position: absolute; left: 6%; right: 6%; bottom: -7%; height: 46%; background: radial-gradient(closest-side, rgba(0,0,0,.5), rgba(0,0,0,.22) 55%, transparent); }
.app-shell .mq--day .mq-shade { background: radial-gradient(closest-side, rgba(88,64,36,.34), rgba(88,64,36,.13) 55%, transparent); }
.app-shell .mq-still { position: absolute; inset: 0; display: grid; place-items: center; color: var(--ink-3); }
.app-shell .mq-still svg { width: 30%; height: 30%; }
.app-shell .mq-mini--wait .mq-shade { display: none; }
.app-shell.hd-motion .mq-off--new { animation: mq-show .5s ease both; }
@keyframes mq-show { from { opacity: 0; } }

/* ---------- the open room ---------- */
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .screen.mq--room { min-height: calc(var(--hd-vh, 1vh)*100); }
.app-shell .mq-room { flex: 1; display: grid; grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr); gap: calc(var(--u)*3.4); align-items: start; }
.app-shell .mq-room__side { position: sticky; top: calc(var(--u)*2); min-width: 0; display: flex; flex-direction: column; gap: calc(var(--u)*2); height: calc(var(--hd-vh, 1vh)*100 - var(--u)*14.4 - var(--dock-bottom) - var(--dock-height)); }
.app-shell .mq-room__side.mq-fly { z-index: 12; }
.app-shell .mq-stage { flex: 1; min-height: calc(var(--u)*26); }
.app-shell .mq-stage > .mq-well { height: 100%; pointer-events: auto; }
.app-shell .mq-live { position: absolute; inset: -16%; width: 132%; height: 132%; opacity: 0; touch-action: pan-y; cursor: grab; }
.app-shell .mq-live:active { cursor: grabbing; }
.app-shell.hd-motion .mq-live { transition: opacity .3s; }
.app-shell .mq-live--on { opacity: 1; }
.app-shell .mq-stage--live .mq-mini .mq-turn > :is(img, .mq-light) { visibility: hidden; transition: visibility 0s .34s; }
.app-shell .mq-power { display: flex; align-items: center; gap: calc(var(--u)*1.8); padding: 0 calc(var(--u)*.4); }
.app-shell .mq-power .mq-switch { margin-left: auto; }
.app-shell .mq-dim { position: relative; flex: 1; display: flex; align-items: center; justify-content: space-between; height: calc(var(--u)*6); min-width: 0; padding: 0 calc(var(--u)*2.2); overflow: hidden; border-radius: var(--hd-pill,99px); background: var(--mq-card); color: var(--ink); font: 600 calc(var(--u)*1.9)/1 var(--f-body); cursor: pointer; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
.app-shell .mq-dim > i { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, color-mix(in oklab, var(--mq-on) 62%, transparent), var(--mq-on)); transform: translateX(calc((var(--v) - 1)*100%)); }
.app-shell .mq-dim > :not(i) { position: relative; }
.app-shell .mq-dim svg { width: calc(var(--u)*2.5); height: calc(var(--u)*2.5); }
/* The same as a column, filled from below. */
.app-shell .mq-dim--up { flex-direction: column-reverse; justify-content: flex-start; padding: calc(var(--u)*2.2) 0; touch-action: pan-x; }
.app-shell .mq-dim--up > i { background: linear-gradient(color-mix(in oklab, var(--mq-on) 62%, #fff0d0), var(--mq-on)); transform: translateY(calc((1 - var(--v))*100%)); }
.app-shell .mq-strip { display: flex; gap: calc(var(--u)*1.1); overflow-x: auto; scrollbar-width: none; padding-bottom: calc(var(--u)*.6); }
.app-shell .mq-strip > button { flex: none; width: calc(var(--u)*12.6); padding: calc(var(--u)*.9) calc(var(--u)*.8) calc(var(--u)*1); border: 0; border-radius: calc(var(--u)*2.4*var(--hd-r,1)); background: none; color: var(--ink-2); font: 600 calc(var(--u)*1.5)/1.2 var(--f-body); cursor: pointer; transition: background .3s; }
.app-shell .mq-strip > button[aria-current="true"] { background: var(--mq-card); color: var(--ink); }
.app-shell .mq-strip .mq-well { height: calc(var(--u)*8.6); }
.app-shell .mq-strip > button > span { display: block; margin-top: calc(var(--u)*.6); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .mq-strip .mq-shade { display: none; }
.app-shell .mq-room__main { min-width: 0; font-size: calc(var(--u)*2.1); padding-bottom: calc(var(--u)*2); }
.app-shell.hd-motion .mq-room__main, .app-shell.hd-motion .mq-power, .app-shell.hd-motion .mq-strip, .app-shell.hd-motion .mq-title { animation: mq-in .6s var(--mq-ease) both; }
.app-shell.hd-motion .mq-title { animation-duration: .45s; }
@keyframes mq-in { from { opacity: 0; transform: translateY(calc(var(--u)*3)); } }
.app-shell.hd-motion .mq--home .mq-home > .hd-item:not([data-flown]), .app-shell.hd-motion .mq--home > .mq-row { animation: mq-in .5s var(--mq-ease) both; }
.app-shell.hd-motion .mq--home.screen--editing .mq-home > .hd-item { animation: hd-jiggle .34s ease-in-out infinite; }
.app-shell .mq-model { display: grid; gap: calc(var(--u)*1); padding: calc(var(--u)*2); border-radius: calc(var(--u)*2.8*var(--hd-r,1)); background: var(--mq-card); }
.app-shell .mq-model label { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u)*2); font: 600 calc(var(--u)*1.9)/1.2 var(--f-body); }
.app-shell .mq-model p { color: var(--ink-2); font: 500 calc(var(--u)*1.6)/1.35 var(--f-body); }
.app-shell .mq .mq-grid { grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*17.5), 1fr)); gap: calc(var(--u)*1.5); }
.app-shell .mq--room .mq-grid { grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*16.5), 1fr)); }
.app-shell .mq-plan { flex: 1; min-height: calc(var(--hd-vh, 1vh)*70); display: flex; flex-direction: column; }
.app-shell .mq-plan > .fp { flex: 1 1 auto; }

/* ---------- day ---------- */
.app-shell .mq--day :is(.device-tile__icon, .widget-card__icon, .device-tile__power) { background: rgba(42,37,32,.08); }
.app-shell .mq--day .device-tile--active .device-tile__icon { background: var(--lc, var(--on)); }
.app-shell[data-mq="day"] > .navigation-dock :is(button.navigation-dock__active, .navigation-dock__pill), .app-shell[data-mq="day"] > .edit-fab--on { background: #2a2520 !important; color: #fff; }
.app-shell[data-mq="day"].hd-motion > .navigation-dock button.navigation-dock__active { background: transparent !important; color: #fff; }
.app-shell[data-mq="day"] > :is(.navigation-dock, .edit-fab) { box-shadow: 0 calc(var(--u)*1.2) calc(var(--u)*3.4) rgba(92,72,46,.26); }
.app-shell .mq--day .hd-notice { border-color: transparent; background: color-mix(in oklab, #ffb52e 34%, transparent); color: #5b3a00; }
.app-shell .mq--day .hd-notice--confirm { background: #2a2520; color: #fff; }
.app-shell .mq--day .hd-notice__icon { color: inherit; }
.app-shell .mq--day .spotify-card__source { color: var(--ink-2); }
.app-shell .mq--day .p3-zoom, .app-shell .mq--day .p3-zoom button { color: rgba(42,37,32,.7) !important; }

/* What the shared controls paint in translucent white has to be ink here. */
.app-shell .mq--day :is(.device-dimmer--off, .device-controls button, .tile-buttons button, .tile-chips button, .tile-target button, .climate-quick-control > div button, .hdx-select, .hd-section__input, .room-options__icons button, .room-options__auto, .hd-add-tile) { border-color: transparent; background: rgba(42,37,32,.08); color: var(--ink); }
.app-shell .mq--day .room-options { border-color: rgba(42,37,32,.2); background: rgba(255,255,255,.35); }
.app-shell .mq--day .room-options__icons button[aria-checked="true"] { background: var(--on); }
.app-shell .mq--day .hd-add-tile { border-color: rgba(42,37,32,.25); }
.app-shell .mq--day .st-switch:not(:checked) { background: rgba(42,37,32,.2); }
.app-shell .mq--day .light-pip:not(.light-pip--active) { background: rgba(42,37,32,.18); }
.app-shell .mq--day .hdx-segmented { background: rgba(42,37,32,.1); }
.app-shell .mq--day .hdx-segmented button:not([aria-checked="true"]) { color: rgba(42,37,32,.7); }
/* The marker of the page is not drawn while editing: its button keeps the ink of the others. */
.app-shell:is(.view-maquette, .view-showcase, .view-horizon, .view-minimal) > .navigation-dock--editing button.navigation-dock__active { color: var(--ink) !important; }

/* ---------- tablets standing up and phones ---------- */
@media (max-width: 720px), (orientation: portrait) {
  .app-shell .mq-room { grid-template-columns: minmax(0, 1fr); gap: calc(var(--u)*2.6); }
  .app-shell .mq-room__side { position: relative; top: 0; height: auto; }
  .app-shell .mq-stage { flex: none; height: min(calc(var(--hd-vh, 1vh)*40), 74vw); min-height: 0; }
}
/* A card standing up is as tall as its room needs, not as the screen allows. */
@media (min-width: 721px) and (orientation: portrait) { .app-shell .mq .home-grid.mq-home { grid-auto-rows: minmax(calc(var(--u)*7.2), auto); flex: none; } }
@media (max-width: 720px), (orientation: portrait) {
  .app-shell .mq-head { flex-wrap: wrap; gap: calc(var(--u)*1.4); }
  .app-shell .mq-say, .app-shell .mq-title { flex: 1; }
  .app-shell .mq-status { flex: 1 1 100%; margin: 0 calc(var(--u)*-.4); padding: calc(var(--u)*.8) calc(var(--u)*.4) 0; overflow-x: auto; scrollbar-width: none; }
  .app-shell .mq-status .context-header { flex: 1; order: -1; }
  .app-shell .mq-status .context-header__right { width: 100%; flex-wrap: nowrap; }
  .app-shell .mq-status :is(.presence-stack, .weather-chip, .round-action, .mq-look) { flex: none; }
  .app-shell .mq-status .weather-chip { margin-right: auto; }
}
@media (max-width: 720px) {
  .app-shell .mq-status .weather-chip small { display: none; }
  .app-shell .mq-status, .app-shell .mq-status .context-header__right, .app-shell .mq-status .hd-agenda { gap: calc(var(--u)*.8); }
  .app-shell .mq-status :is(.round-action, .hd-agenda__button) { width: 38px; height: 38px; min-width: 0; min-height: 0; }
  .app-shell .mq-status .weather-chip { padding-inline: calc(var(--u)*1.6); }
  .app-shell .mq-row { flex-wrap: wrap; }
  .app-shell .mq-scenes { flex: 1 1 100%; }
  .app-shell .mq-pill { flex: 1; justify-content: center; }
  .app-shell .mq .home-grid.mq-home { grid-auto-rows: minmax(calc(var(--u)*10.1), auto); }
  .app-shell .mq .mq-home > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8):has(> .mq-card) { grid-row: span 5; }
}
/* A phone lying down, a low screen. */
@media (max-height: 520px) and (orientation: landscape) { .app-shell .mq-strip { display: none; }
  .app-shell .mq .mq-home > :is(.hd-item--tall, .hd-item--x6, .hd-item--x8):has(> .mq-card) { grid-row: span 4; }
  .app-shell .mq-status :is(.round-action, .hd-agenda__button) { width: 32px; height: 32px; min-width: 0; min-height: 0; }
  .app-shell .mq-status .weather-chip { min-height: 0; height: 32px; padding-block: 0; box-sizing: border-box; }
  .app-shell .mq--room .mq-grid { grid-template-columns: repeat(auto-fill, minmax(116px, 1fr)); } }
.app-shell .mq :is(.mq-strip, .mq-notices, .mq-status, .scene-strip)::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { .app-shell .mq *, .app-shell .mq { transition-duration: .01ms !important; animation-duration: .01ms !important; } }
`;
