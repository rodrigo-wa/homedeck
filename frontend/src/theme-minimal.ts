// The Minimalist layout (Pro, screens/layouts/MinimalLayout.tsx): paper and ink, at night the other way round. No
// shadow, no line, no color but that of an alert. The ink of a capsule moves up while what is written on it moves down
// by the same amount, so the words stay still and only change color: two transforms, nothing drawn again.
export const themeMinimal = String.raw`
.app-shell.view-minimal { --mq-bg: #101010; --mq-card: #1f1f1e; --mq-card2: #2c2c2a; --mn-ink: #f3f2ee; --mn-dry: #131313; --mq-on: var(--mn-ink); --mq-drop: none; }
.app-shell.view-minimal.view-minimal[data-mq="day"] { --mq-bg: #f1f0ec; --mq-card: #e2e1dc; --mq-card2: #d6d4cd; --mn-ink: #141414; --mn-dry: #f6f5f1; --mq-drop: none; }
.app-shell.view-minimal.view-minimal[data-mq] > :is(.screen, .navigation-dock, .edit-fab, .rc-fab) { --ink: var(--mn-ink); --ink-2: color-mix(in srgb, var(--mn-ink) 68%, var(--mq-bg)); --ink-3: color-mix(in srgb, var(--mn-ink) 62%, var(--mq-bg)); --paper: var(--mn-ink); --paper-ink: var(--mn-dry); --paper-ink-2: color-mix(in srgb, var(--mn-dry) 74%, var(--mn-ink)); --on: var(--mn-ink); --on-ink: var(--mn-dry); --lc: var(--mn-ink); }
.app-shell .mn :is(.weather-chip, .round-action, .hd-agenda__button, .mq-back) { background: transparent; }
.app-shell.view-minimal > :is(.navigation-dock, .edit-fab) { box-shadow: none !important; background: var(--mq-card); }
.app-shell.view-minimal > .navigation-dock :is(button.navigation-dock__active, .navigation-dock__pill), .app-shell.view-minimal > .edit-fab--on { background: var(--mn-ink) !important; color: var(--mn-dry) !important; }
.app-shell.view-minimal.hd-motion > .navigation-dock button.navigation-dock__active { background: transparent !important; }
.app-shell.view-minimal.view-minimal > .navigation-dock--editing button.navigation-dock__active { background: transparent !important; color: var(--ink) !important; }
.app-shell .mn .presence-stack > * { border-color: var(--mq-bg); }

/* ---------- the first screen ---------- */
.app-shell .mn-home { flex: 1; display: grid; grid-template: "say side" auto "caps caps" minmax(calc(var(--u)*39), 1fr) "more more" auto / minmax(0, 1.05fr) minmax(0, 1fr); column-gap: calc(var(--u)*5); }
.app-shell .mn-say { grid-area: say; min-width: 0; display: flex; flex-direction: column; }
.app-shell .mn-side { grid-area: side; min-width: 0; }
.app-shell .mn-status { grid-area: status; display: flex; min-width: 0; justify-content: flex-end; }
.app-shell .mn-facts { grid-area: facts; min-width: 0; padding-top: calc(var(--u)*3); }
.app-shell .mn .mn-clock { font: 200 calc(var(--u)*28.5)/.8 var(--f-display); letter-spacing: -.055em; white-space: nowrap; margin: calc(var(--u)*2) 0 calc(var(--u)*3.4) calc(var(--u)*-1.2); }
.app-shell .mn .mn-clock--12 { font-size: calc(var(--u)*25); }
.app-shell .mn .mn-clock--date { font-size: calc(var(--u)*9); line-height: 1; letter-spacing: -.04em; white-space: normal; margin-left: 0; }
.app-shell .mn-clock > span { display: inline-flex; }
.app-shell .mn-clock :is(.mn-digit, .mn-colon) { display: inline-block; overflow: hidden; padding: .06em .012em .08em; margin: -.06em 0 -.08em; }
.app-shell .mn-clock b { display: inline-block; font-weight: inherit; }
.app-shell .mn-clock small { align-self: flex-end; margin-left: .25em; font-size: .2em; line-height: 1; letter-spacing: 0; }
.app-shell.hd-motion .mn-digit b { animation: mn-roll .8s var(--mq-ease) both; }
.app-shell.hd-motion .mn-clock span > span:nth-child(2) b { animation-duration: .9s; }
.app-shell.hd-motion .mn-clock span > span:nth-child(4) b { animation-duration: 1s; }
.app-shell.hd-motion .mn-clock span > span:nth-child(5) b { animation-duration: 1.1s; }
@keyframes mn-roll { from { transform: translateY(104%); } }
.app-shell.hd-anim .mn-colon b { animation: mn-beat 2s ease-in-out infinite; }
@keyframes mn-beat { 0%, 60%, 100% { opacity: 1; } 80% { opacity: .35; } }
.app-shell .mn-line { font: 300 calc(var(--u)*4)/1.28 var(--f-display); letter-spacing: -.02em; }
.app-shell .mn-line :is(b, span) { display: block; font-weight: 300; }
.app-shell .mn-line span { color: var(--ink-3); }
.app-shell .mn-date { margin-top: calc(var(--u)*1) !important; color: var(--ink-2); font: 500 calc(var(--u)*1.85)/1.35 var(--f-body); }
.app-shell .mn-date::first-letter { text-transform: uppercase; }
.app-shell .mn .mq-notices { margin-top: calc(var(--u)*1.4); }
/* The scenes are words. */
.app-shell .mn .mq-row { margin: calc(var(--u)*1.6) 0 0 calc(var(--u)*-1.6); flex-wrap: wrap; gap: 0; }
.app-shell .mn .mq-scenes { flex: 0 1 auto; }
.app-shell .mn .scene-strip { gap: 0; }
.app-shell .mn .scene-strip .hd-item > button:first-child, .app-shell .mn .mq-pill { height: calc(var(--u)*5); min-height: 0; padding: 0 calc(var(--u)*1.6); background: transparent; box-shadow: none; font: 500 calc(var(--u)*1.95)/1 var(--f-body); }
.app-shell .mn:not(.screen--editing) .scene-strip .hd-item > button:first-child svg { display: none; }
.app-shell .mn .scene-strip .hd-item > button.scene-strip__lit:first-child { background: var(--mn-ink); color: var(--mn-dry); }

/* ---------- what the house says: numbers without a card ---------- */
.app-shell .mn-figs.hd-grid, .app-shell .mn-figs .hd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*17.5), 1fr)); grid-auto-rows: calc(var(--u)*9); grid-auto-flow: row dense; gap: calc(var(--u)*1.6) calc(var(--u)*2.6); }
.app-shell .mn-figs .hd-item { min-width: 0; grid-column: auto; grid-row: auto; }
.app-shell .mn-figs :is(.hd-item--wide, .hd-item:has(> .spotify-card)) { grid-column: span 2; }
.app-shell .mn-figs .hd-item--wide { grid-row: span 2; }
.app-shell .mn-figs :is(.hd-item--tall, .hd-item--x6, .hd-item--x8) { grid-row: span 4; }
.app-shell .mn-figs :is(.hd-item--x6, .hd-item--x8) { grid-column: 1 / -1; }
.app-shell .mn-figs .hd-item > :first-child { height: 100%; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > :is(.device-tile, .widget-card) { position: relative; display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start; gap: 0; min-height: 0; padding: 0; border: 0; border-radius: calc(var(--u)*1*var(--hd-r,1)); background: none; color: var(--ink); overflow: visible; text-align: left; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .widget-card:not(.spotify-card) > :not(strong, p), .app-shell .mn-figs .hd-item:not(.hd-item--wide) > .device-tile > :not(.device-tile__copy, .device-tile__confirm, .device-tile__busy) { display: none; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) :is(.widget-card > strong, .device-tile__copy span, .device-tile__copy strong:only-child) { display: block; max-width: none; margin: 0; padding-bottom: .08em; color: var(--ink); font: 300 calc(var(--u)*3.7)/1.15 var(--f-display); letter-spacing: -.03em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) :is(.widget-card > p, .device-tile__copy strong) { margin: calc(var(--u)*.4) 0 0; color: var(--ink-2); font: 500 calc(var(--u)*1.75)/1.3 var(--f-body); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: block; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) .device-tile__copy { display: flex; flex-direction: column-reverse; justify-content: flex-end; margin: 0; min-width: 0; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .device-tile:not(.device-tile--active) .device-tile__copy span { color: var(--ink-3); }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .widget-card--alert > strong { color: var(--mn-red); }
.app-shell.view-minimal { --mn-red: #ff7a66; } .app-shell.view-minimal[data-mq="day"] { --mn-red: #b3261e; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > :is(.device-tile--active, .widget-card--playing) { --ink: var(--mn-ink); --ink-2: color-mix(in srgb, var(--mn-ink) 68%, var(--mq-bg)); }
.app-shell .mn-more:has(.hd-item) { grid-area: more; padding-top: calc(var(--u)*4); }
.app-shell .mn-more:not(:has(.hd-item)) { display: none; }
/* The player is a record: it turns while it plays, and pressing it stops it. */
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .spotify-card .spotify-card__meta { flex: 1; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: calc(var(--u)*2); }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .spotify-card .spotify-card__meta > :not(.spotify-card__line, .spotify-card__controls), .app-shell .mn-figs .hd-item:not(.hd-item--wide) .spotify-card__controls > button:not(.spotify-card__pp), .app-shell .mn-figs .hd-item:not(.hd-item--wide) .spotify-card__thumb { display: none; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) .spotify-card__controls { order: -1; margin: 0; }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) > .spotify-card--idle { flex-direction: row; align-items: center; gap: calc(var(--u)*2); }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) :is(.spotify-card__pp, .spotify-card--idle > .spotify-card__start) { position: relative; inset: auto; width: calc(var(--u)*8.6); height: calc(var(--u)*8.6); background: var(--mn-ink); color: var(--mn-ink); }
.app-shell .mn-figs :is(.spotify-card__pp, .spotify-card__start)::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle, var(--mq-bg) 0 27%, transparent 27.8%), repeating-radial-gradient(circle, transparent 0 calc(var(--u)*.34), color-mix(in srgb, var(--mn-dry) 13%, transparent) calc(var(--u)*.38) calc(var(--u)*.42)), conic-gradient(transparent 8%, color-mix(in srgb, var(--mn-dry) 30%, transparent) 14%, transparent 21% 58%, color-mix(in srgb, var(--mn-dry) 30%, transparent) 64%, transparent 71%); }
.app-shell .mn-figs :is(.spotify-card__pp, .spotify-card__start) svg { position: relative; width: 22%; height: 22%; }
.app-shell.hd-anim .mn-figs .spotify-card--playing .spotify-card__pp::before { animation: mn-turn 4s linear infinite; }
@keyframes mn-turn { to { transform: rotate(1turn); } }
.app-shell .mn-figs .hd-item:not(.hd-item--wide) :is(.spotify-card__copy strong, .spotify-card--idle > strong) { max-width: none; margin: 0; font: 300 calc(var(--u)*3.2)/1.2 var(--f-display); letter-spacing: -.02em; color: var(--ink); }
/* What was made larger, and what needs a card: flat, in the gray of the capsules. */
.app-shell .mn :is(.device-tile, .widget-card, .hd-section--list) { border-color: transparent; }

/* ---------- a capsule ---------- */
.app-shell .mn-caps { grid-area: caps; position: relative; display: flex; gap: calc(var(--u)*1.6); overflow: auto hidden; scrollbar-width: none; pointer-events: none; padding: calc(var(--u)*46) calc(var(--u)*4) calc(var(--u)*16); margin: calc(var(--u)*-42.4) calc(var(--u)*-4) calc(var(--u)*-16); scroll-padding: 0 calc(var(--u)*4); }
.app-shell .mn-caps::-webkit-scrollbar { display: none; }
.app-shell .mn-cap { position: relative; box-sizing: border-box; flex: 1 0 calc(var(--u)*13.6); max-width: calc(var(--u)*23); min-width: 0; pointer-events: auto; touch-action: pan-x; border-radius: 999px; color: var(--ink); cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
.app-shell .mn-cap--wide { flex-grow: 2; flex-basis: calc(var(--u)*28); max-width: calc(var(--u)*46); border-radius: calc(var(--u)*8); }
.app-shell .mn-cap--gone { opacity: .5; }
.app-shell .mn-cap.mq-fly { z-index: 12; }
.app-shell .mn-body { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; background: var(--mq-card); }
.app-shell .mn-ink, .app-shell .mn-dry { position: absolute; inset: 0; }
.app-shell .mn-ink { overflow: hidden; border-radius: inherit; background: var(--mn-ink); color: var(--mn-dry); transform: translateY(calc((1 - var(--v))*102%)); }
.app-shell .mn-dry { transform: translateY(calc((var(--v) - 1)*102%)); }
.app-shell.hd-motion .mn-cap:not(.mn-cap--held) :is(.mn-ink, .mn-dry) { transition: transform .7s cubic-bezier(.3,.8,.25,1); }
.app-shell .mn-face { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: calc(var(--u)*1.4) calc(var(--u)*1) calc(var(--u)*4.4); text-align: center; pointer-events: none; }
.app-shell .mn-icon { position: absolute; top: calc(var(--u)*4); left: 50%; width: calc(var(--u)*3); height: calc(var(--u)*3); margin-left: calc(var(--u)*-1.5); }
.app-shell .mn-icon svg { display: block; width: 100%; height: 100%; }
/* As tall as with a name of two lines, so that all the numbers stand on one line. */
.app-shell .mn-words { width: 100%; height: calc(var(--u)*14.4); }
.app-shell .mn-cap--hero .mn-words { height: auto; }
.app-shell .mn-words b { display: block; font: 200 calc(var(--u)*6.6)/1 var(--f-display); letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.app-shell .mn-words strong { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-top: calc(var(--u)*1.2); font: 600 calc(var(--u)*1.85)/1.2 var(--f-body); text-wrap: balance; }
.app-shell .mn-words small { display: block; font: 500 calc(var(--u)*1.65)/1.3 var(--f-body); opacity: .74; }
.app-shell .mn-cap .mq-eq { z-index: auto; position: relative; top: auto; right: auto; margin-bottom: calc(var(--u)*1.2); color: inherit; }
.app-shell .mn-open { position: absolute; inset: 0; padding: 0; border: 0; border-radius: inherit; background: none; cursor: inherit; touch-action: pan-x; }
.app-shell .mn .mn-open:active { box-shadow: none; }
.app-shell .mn-lamp { position: absolute; top: calc(var(--u)*1.4); left: 50%; width: calc(var(--u)*8.2); height: calc(var(--u)*8.2); margin-left: calc(var(--u)*-4.1); padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; touch-action: pan-x; }
.app-shell .mn .mn-lamp:active { box-shadow: inset 0 0 0 99px color-mix(in srgb, var(--mn-ink) 9%, transparent); }
.app-shell .mn :focus-visible { outline-color: var(--ink); }
.app-shell.hd-motion .mn-cap { transition: transform .4s var(--mq-ease); }
.app-shell.hd-motion .mn-cap--held { transform: scale(1.025); }
.app-shell .mn-links { position: absolute; left: calc(var(--u)*3); right: calc(var(--u)*3); top: calc(var(--u)*10); }
.app-shell .mn-links:empty { display: none; }
.app-shell .mn-links .hd-links { margin: 0; padding: calc(var(--u)*1); border-radius: calc(var(--u)*2.4*var(--hd-r,1)); background: var(--mq-bg); color: var(--ink); }

/* They come up from below, one after the other, and then fill. */
.app-shell.hd-motion .mn-caps > .mn-cap:not([data-flown]) { animation: mn-up .7s var(--mq-ease) both; }
.app-shell.hd-motion .mn-caps > .mn-cap:nth-child(2) { animation-duration: .8s; }
.app-shell.hd-motion .mn-caps > .mn-cap:nth-child(3) { animation-duration: .9s; }
.app-shell.hd-motion .mn-caps > .mn-cap:nth-child(4) { animation-duration: 1s; }
.app-shell.hd-motion .mn-caps > .mn-cap:nth-child(n+5) { animation-duration: 1.1s; }
@keyframes mn-up { from { transform: translateY(calc(100% + var(--u)*14)); } }
.app-shell.hd-motion .mn-cap:not([data-flown]) .mn-ink { animation: mn-fill 1.3s cubic-bezier(.4,0,.2,1); }
.app-shell.hd-motion .mn-cap:not([data-flown]) .mn-dry { animation: mn-hold 1.3s cubic-bezier(.4,0,.2,1); }
@keyframes mn-fill { from { transform: translateY(100%); } }
@keyframes mn-hold { from { transform: translateY(-100%); } }
.app-shell.hd-motion .mn:not(.screen--editing) :is(.mn-line, .mn-date, .mq-row, .mn-figs .hd-item) { animation: mq-in .7s var(--mq-ease) both; }
.app-shell .mn--away .mn-caps > .mn-cap:not(.mn-chosen) { transform: translateY(calc(100% + var(--u)*14)); transition: transform .3s cubic-bezier(.5,0,.8,.4); animation: none !important; }
.app-shell .mn--away .mn-chosen { animation: none !important; }
.app-shell .mn--away :is(.mn-say > *, .mn-figs) { opacity: 0; transition: opacity .18s; animation: none !important; }

/* ---------- arranging ---------- */
.app-shell .mn-home--edit { display: flex; flex-direction: column; gap: calc(var(--u)*1.6); }
.app-shell .mn-home--edit .mn-side { display: contents; }
.app-shell .mn-home--edit .mn-status { order: -1; }
.app-shell .mn-home--edit .mn-say > :not(.mq-row) { display: none; }
.app-shell .mn-home--edit .mn-facts { padding: 0; }
.app-shell .mn-home--edit .edit-hint { margin-bottom: calc(var(--u)*2.4); }
.app-shell .mn-tile { box-sizing: border-box; height: 100%; min-height: calc(var(--u)*16); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--u)*1.4); padding: calc(var(--u)*2); border-radius: calc(var(--u)*7*var(--hd-r,1)); background: var(--mq-card); text-align: center; }
.app-shell .mn-tile--lit { background: var(--mn-ink); color: var(--mn-dry); }
.app-shell .mn-tile strong { font: 600 calc(var(--u)*1.95)/1.2 var(--f-body); }
.app-shell .mn-tile svg { width: calc(var(--u)*3.4); height: calc(var(--u)*3.4); }

/* ---------- the open room ---------- */
.app-shell .mn-room { flex: 1; display: grid; grid-template-columns: calc(var(--u)*36) minmax(0, 1fr); gap: calc(var(--u)*5); align-items: start; }
.app-shell .mn-hero { position: sticky; top: calc(var(--u)*2); height: calc(var(--hd-vh, 1vh)*100 - var(--u)*21 - var(--dock-bottom) - var(--dock-height)); }
.app-shell .mn-cap--hero { height: 100%; max-width: none; cursor: default; }
.app-shell .mn-cap--hero.mn-cap--dims { cursor: ns-resize; }
.app-shell .mn-cap--hero .mn-face { padding-bottom: calc(var(--u)*9); }
.app-shell .mn-cap--hero .mn-words b { font-size: calc(var(--u)*17); }
.app-shell .mn-cap--hero .mn-words strong { margin-top: calc(var(--u)*2); min-height: 0; font: 300 calc(var(--u)*2.9)/1.2 var(--f-display); }
.app-shell .mn-cap--hero .mn-words small { font-size: calc(var(--u)*2.1); }
.app-shell .mn-cap--hero .mn-icon { top: calc(var(--u)*7); width: calc(var(--u)*5); height: calc(var(--u)*5); margin-left: calc(var(--u)*-2.5); }
.app-shell .mn-cap--hero .mn-lamp { top: calc(var(--u)*3.5); width: calc(var(--u)*12); height: calc(var(--u)*12); margin-left: calc(var(--u)*-6); }
.app-shell .mn-strip { display: flex; gap: calc(var(--u)*.4); margin-left: calc(var(--u)*-1.4); overflow-x: auto; scrollbar-width: none; }
.app-shell .mn-strip::-webkit-scrollbar { display: none; }
.app-shell .mn-strip > button { position: relative; flex: none; height: calc(var(--u)*5); padding: 0 calc(var(--u)*1.5); border: 0; background: none; color: var(--ink-3); font: 500 calc(var(--u)*1.95)/1 var(--f-body); white-space: nowrap; cursor: pointer; }
.app-shell .mn .mn-strip > button:active { box-shadow: none; }
.app-shell .mn-strip > button[aria-current="true"] { color: var(--ink); font-weight: 600; }
.app-shell .mn-strip > .mn-strip--lit::after { content: ""; position: absolute; left: calc(50% - var(--u)*.3); bottom: calc(var(--u)*.3); width: calc(var(--u)*.6); height: calc(var(--u)*.6); border-radius: 50%; background: var(--mn-ink); }
.app-shell.hd-motion .mn-strip { animation: mq-in .6s var(--mq-ease) both; }

.app-shell .mn .pc-avatar { background: var(--mq-card2); color: var(--ink); }

/* ---------- the devices: what is on is ink ---------- */
.app-shell .mn .device-tile__icon { background: color-mix(in srgb, currentColor 10%, transparent); color: inherit; box-shadow: none; }
.app-shell .mn .device-tile--active .device-tile__icon:not(.device-tile__icon--art) { background: color-mix(in srgb, currentColor 16%, transparent); box-shadow: none; }
.app-shell .mn :is(.device-tile--active, .widget-card--playing) { --ink: var(--mn-dry); --ink-2: var(--paper-ink-2); --ink-3: var(--paper-ink-2); background: var(--mn-ink); color: var(--mn-dry); }
.app-shell .mn .device-tile--active :is(.device-tile__copy span, .climate-quick-control span) { color: var(--paper-ink-2); }
.app-shell .mn .device-tile--active .device-dimmer { background: color-mix(in srgb, var(--mn-dry) 20%, transparent); }
.app-shell .mn .device-tile--active :is(.device-dimmer b, .tile-slider__track b) { background: var(--mn-dry); }
.app-shell .mn .device-tile--active :is(.device-dimmer b, .tile-slider__track b)::after { background: var(--mn-ink); }
.app-shell .mn .device-tile--active :is(.device-controls button, .tile-buttons button, .tile-chips button, .tile-target button, .climate-quick-control > div button, .hdx-select) { border-color: transparent; background: color-mix(in srgb, var(--mn-dry) 16%, transparent); color: var(--mn-dry); }
.app-shell .mn .widget-card--playing :is(.widget-card__label, p) { color: var(--ink-2); }
.app-shell .mn .widget-card--playing .widget-card__icon { background: color-mix(in srgb, var(--mn-dry) 16%, transparent); color: var(--mn-dry); }
.app-shell .mn .spotify-card__source, .app-shell .mn .spotify-card__source--other { color: var(--ink-2); }
.app-shell .mn .spotify-card__bar { background: color-mix(in srgb, var(--ink) 18%, transparent); }
.app-shell .mn .spotify-card__bar b { background: var(--ink); }
.app-shell .mn .spotify-card .spotify-card__pp { background: var(--ink); color: var(--mq-bg); }

/* ---------- squarer tablets ---------- */
@media (orientation: landscape) and (max-aspect-ratio: 3/2) {
  .app-shell .mn-home { grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); column-gap: calc(var(--u)*3); }
  .app-shell .mn .mn-clock { font-size: calc(var(--u)*21); }
  .app-shell .mn-home .weather-chip > :last-child:not(strong) { display: none; }
}
/* ---------- tablets standing up ---------- */
@media (orientation: portrait) {
  .app-shell .mn-side { display: contents; }
  .app-shell .mn-home { grid-template: "status" auto "say" auto "facts" auto "caps" minmax(calc(var(--u)*36), 1fr) "more" auto / minmax(0, 1fr); }
  .app-shell .mn .mn-status > .mq-status { flex: 1; margin: 0; }
  .app-shell .mn-say { padding-top: calc(var(--u)*3); }
  .app-shell .mn-room { grid-template-columns: calc(var(--u)*30) minmax(0, 1fr); gap: calc(var(--u)*3); }
  .app-shell .mn-cap--hero .mn-words b { font-size: calc(var(--u)*14); }
  .app-shell .mn-hero { max-height: calc(var(--u)*78); }
}
/* ---------- phones: the capsules lie down ---------- */
@media (max-width: 720px) {
  .app-shell .mn-home { grid-template: "status" auto "say" auto "caps" auto "facts" auto "more" auto / minmax(0, 1fr); }
  .app-shell .mn .mn-clock { font-size: min(calc(var(--u)*22), 36vw); }
  .app-shell .mn-caps { flex-direction: column; gap: calc(var(--u)*1.1); margin: calc(var(--u)*2.4) 0 0; padding: 0; overflow: visible; }
  .app-shell .mn-caps > .mn-cap { flex: none; width: 100%; max-width: none; height: calc(var(--u)*9.4); touch-action: pan-y; }
  .app-shell .mn-caps :is(.mn-open, .mn-lamp) { touch-action: pan-y; }
  .app-shell .mn-caps .mn-ink { transform: translateX(calc((var(--v) - 1)*102%)); }
  .app-shell .mn-caps .mn-dry { transform: translateX(calc((1 - var(--v))*102%)); }
  .app-shell.hd-motion .mn-caps .mn-cap:not([data-flown]) .mn-ink { animation-name: mn-fill-x; }
  .app-shell.hd-motion .mn-caps .mn-cap:not([data-flown]) .mn-dry { animation-name: mn-hold-x; }
  .app-shell.hd-motion .mn-caps > .mn-cap:not([data-flown]) { animation-name: mq-in; }
  .app-shell .mn--away .mn-caps > .mn-cap:not(.mn-chosen) { transform: none; opacity: 0; transition: opacity .18s; }
  .app-shell .mn-caps .mn-face { flex-direction: row; justify-content: flex-start; padding: 0 calc(var(--u)*3) 0 calc(var(--u)*9.4); }
  .app-shell .mn-caps .mn-icon { top: calc(var(--u)*3.2); left: calc(var(--u)*4.4); margin: 0; }
  .app-shell .mn-caps .mn-lamp { top: 0; left: calc(var(--u)*1); width: calc(var(--u)*9.4); height: calc(var(--u)*9.4); margin: 0; }
  .app-shell .mn-caps .mn-words { flex: 1; height: auto; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: calc(var(--u)*2); text-align: left; }
  .app-shell .mn-caps .mn-words b { grid-area: 1 / 2 / 3 / 3; font-size: calc(var(--u)*5); font-weight: 300; }
  .app-shell .mn-caps .mn-words strong { min-height: 0; margin: 0; display: block; white-space: nowrap; text-overflow: ellipsis; font-size: calc(var(--u)*2.1); }
  .app-shell .mn-caps .mn-words small { min-height: 0; }
  .app-shell .mn-caps .mq-eq { order: 2; margin: 0 0 0 calc(var(--u)*1.6); }
  .app-shell .mn-links { display: none; }
  .app-shell .mn-figs.hd-grid, .app-shell .mn-figs .hd-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .app-shell .mn-room { grid-template-columns: minmax(0, 1fr); }
  .app-shell .mn-hero { position: relative; top: 0; height: calc(var(--hd-vh, 1vh)*46); width: 60%; margin: 0 auto; }
}
@media (max-width: 720px) { @keyframes mn-fill-x { from { transform: translateX(-100%); } } @keyframes mn-hold-x { from { transform: translateX(100%); } } }
/* ---------- a phone lying down ---------- */
@media (max-height: 520px) and (orientation: landscape) { .app-shell .mn .mn-clock { font-size: calc(var(--u)*20); } .app-shell .mn-room { grid-template-columns: calc(var(--u)*30) minmax(0, 1fr); } .app-shell .mn-hero { min-height: calc(var(--u)*50); } }
@media (prefers-reduced-motion: reduce) { .app-shell .mn * { animation: none !important; transition: none !important; } }
`;
