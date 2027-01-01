// The 3D plan seen from outside (plan3d/world) and the map that marks the home (components/PlaceMap.tsx).
export const themeWorld = String.raw`
.app-shell .st-place .st-row { border: 0; padding: 0; }
.app-shell .st-place.st-quality--sub { margin-top: calc(var(--u)*2.4); }
.app-shell .st-place > p { margin-top: calc(var(--u)*1); }
.app-shell .st-place__now { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u)*1.4); margin-top: calc(var(--u)*1.2); }
.app-shell .st-place__now .hd-pill { border-color: transparent; }
.app-shell .st-place__now span { display: flex; align-items: center; gap: calc(var(--u)*.9); font: 600 calc(var(--u)*1.8)/1.3 var(--f-body); }

.app-shell .hd-place { --k: clamp(7.4px, .95vh, 8px); position: fixed; inset: 0; z-index: 110; overflow: hidden; background: #3d463c; color: #1f2430; font: 500 calc(var(--k)*2)/1.3 var(--f-body); }
.app-shell .hd-place > canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: grab; font-family: var(--f-body); }
.app-shell .hd-place :where(button) { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.app-shell .hd-place p { margin: 0; }
.app-shell .hd-place__pin { position: absolute; left: 50%; top: 50%; width: 48px; height: 60px; margin: -58px 0 0 -24px; pointer-events: none; filter: drop-shadow(0 6px 8px rgba(0,0,0,.4)); }
.app-shell :is(.hd-place__top form, .hd-place__hits, .hd-place__near, .hd-place__blank, .hd-place__end) { background: rgba(255,255,255,.94); box-shadow: 0 8px 30px rgba(20,24,40,.24); }
.app-shell .hd-place__top { position: absolute; z-index: 2; left: 50%; top: max(16px, env(safe-area-inset-top)); transform: translateX(-50%); width: min(560px, calc(100% - 28px)); }
.app-shell .hd-place__top form { display: flex; gap: 6px; padding: 6px; border-radius: 30px; }
.app-shell .hd-place__top input { flex: 1; min-width: 0; height: 46px; padding: 0 18px; border: 0; border-radius: 23px; background: none; color: inherit; font: 500 16px/1.2 var(--f-body); outline: none; -webkit-appearance: none; appearance: none; }
.app-shell .hd-place__top input::placeholder { color: rgba(31,36,48,.6); }
.app-shell .hd-place__top form button, .app-shell .hd-place__blank button, .app-shell .hd-place__ok { min-height: 46px; padding: 0 22px; border-radius: 23px; background: #ffb84d; color: #3a2403; font-weight: 600; }
.app-shell .hd-place__hits { max-height: 44vh; margin-top: 8px; padding: 10px 18px; border-radius: 22px; overflow-y: auto; }
.app-shell .hd-place__hits p { padding: 6px 0; }
.app-shell .hd-place__hits button { display: block; width: 100%; min-height: 46px; padding: 6px 0; text-align: left; }
.app-shell .hd-place__near { position: absolute; right: max(16px, env(safe-area-inset-right)); top: 50%; display: grid; border-radius: 26px; transform: translateY(-70%); }
.app-shell .hd-place__near button { display: grid; place-items: center; width: 50px; height: 52px; }
.app-shell .hd-place__blank { position: absolute; z-index: 1; left: 50%; top: 44%; width: min(400px, calc(100% - 40px)); padding: 22px; border-radius: 26px; text-align: center; transform: translate(-50%, -50%); }
.app-shell .hd-place__blank button { margin-top: 14px; }
.app-shell .hd-place__end { position: absolute; left: 50%; bottom: max(26px, env(safe-area-inset-bottom)); display: grid; gap: 12px; width: min(560px, calc(100% - 28px)); padding: 16px; border-radius: 28px; transform: translateX(-50%); }
.app-shell .hd-place__end > p { text-align: center; }
.app-shell .hd-place .hdx-segmented { display: flex; gap: 4px; padding: 4px; border: 0; border-radius: 26px; background: rgba(110,116,140,.14); box-shadow: none; }
.app-shell .hd-place .hdx-segmented button { flex: 1; min-height: 44px; border-radius: 22px; background: none; color: inherit; font-weight: 600; box-shadow: none; }
.app-shell .hd-place .hdx-segmented button[aria-checked="true"] { background: #fff; color: #1f2430; box-shadow: 0 2px 8px rgba(20,24,40,.16); }
.app-shell .hd-place__floors { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.app-shell .hd-place__floors > div { padding: 10px; border-radius: 22px; background: rgba(110,116,140,.1); text-align: center; }
.app-shell .hd-place__floors small { color: rgba(31,36,48,.72); font-size: calc(var(--k)*1.75); }
.app-shell .hd-place__floors span { display: grid; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; margin-top: 4px; }
.app-shell .hd-place__floors b { font-weight: 600; font-size: calc(var(--k)*2.2); }
.app-shell .hd-place__floors button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: rgba(110,116,140,.16); touch-action: manipulation; user-select: none; -webkit-user-select: none; }
.app-shell .hd-place__top input { text-overflow: ellipsis; }
@media (max-width: 520px) {
  .app-shell .hd-place > canvas { height: calc(100% - var(--end, 0px) + 40px); }
  .app-shell .hd-place__pin { top: calc((100% - var(--end, 0px) + 40px) / 2); }
  .app-shell .hd-place__near { top: calc((100% - var(--end, 0px)) / 2); transform: translateY(-34%); }
  .app-shell .hd-place__blank { top: calc((100% - var(--end, 0px)) / 2); }
}
@media (max-width: 520px), (max-height: 560px) {
  .app-shell .hd-place__floors span { grid-template-columns: 1fr 1fr; justify-items: center; gap: 6px 0; }
  .app-shell .hd-place__floors b { grid-column: 1 / -1; order: -1; }
}
.app-shell .hd-place__go { display: flex; gap: 10px; }
.app-shell .hd-place__go button { flex: 1; min-height: 48px; border-radius: 24px; background: rgba(110,116,140,.16); font-weight: 600; }
.app-shell .hd-place__go .hd-place__ok { background: #ffb84d; }
.app-shell .hd-place :is(button, input):focus-visible { outline: 2px solid #b86500; outline-offset: 2px; }
.app-shell .hd-place__credit { position: absolute; left: 10px; right: 10px; bottom: 4px; color: #fff; font-size: 10px; text-align: center; text-shadow: 0 0 3px #000, 0 1px 3px #000; pointer-events: none; }

@media (max-height: 560px) and (min-width: 521px) {
  .app-shell .hd-place__end { left: auto; right: max(14px, env(safe-area-inset-right)); width: min(330px, 40%); max-height: calc(100% - 40px); overflow-y: auto; transform: none; }
  .app-shell .hd-place__top { left: max(14px, env(safe-area-inset-left)); width: 44%; transform: none; }
  .app-shell .hd-place__near { left: max(14px, env(safe-area-inset-left)); right: auto; }
}

/* ---------- outside ---------- */
.app-shell .p3 :is(.p3-pins, .p3-panel, .p3-corner) { transition: opacity .35s ease, visibility 0s; }
.app-shell .p3-pins--shut, .app-shell .p3--outside :is(.p3-pins, .p3-panel, .p3-corner, .p3-invite) { opacity: 0 !important; visibility: hidden; pointer-events: none; transition: opacity .35s ease, visibility 0s .35s; }
.app-shell .p3--outside .p3-tools :is(.p3-floors, .p3-edit) { display: none; }
.app-shell .p3--outside .p3-zoom { right: calc(var(--p)*34); }
.app-shell .p3 .p3-shade::after { content: ""; position: absolute; left: 0; top: 0; width: 218%; height: 62%; background: linear-gradient(rgba(16,18,38,.62), rgba(16,18,38,.3) 52%, transparent); opacity: 0; transition: opacity .6s; }
.app-shell .p3--outside .p3-shade::after { opacity: 1; }
.app-shell .p3--around .p3-shade::after { opacity: .85; }
.app-shell .p3--around:not(.p3--outside) .p3-tools > * { background: rgba(28,24,48,.58); color: #fff; }
.app-shell .p3--around .p3-tools :is(button, span, small, b) { color: #fff; }
.app-shell .p3--around .p3-corner .p3-edit { color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,.75); }
.app-shell .p3--around .p3-corner { filter: drop-shadow(0 0 3px rgba(0,0,0,.45)); }
.app-shell .p3--around .p3-pin:not(.p3-pin--chip, .p3-pin--alert, .p3-pin--open, .p3-pin--on) .p3-pin__dot { background-color: rgba(28,24,48,.5); }
.app-shell .p3--around .p3-pin--on:not(.p3-pin--chip, .p3-pin--alert, .p3-pin--open) .p3-pin__dot { background: color-mix(in srgb, var(--c, #ffb84d) 82%, #7a4a00); }
.app-shell .p3.p3--embed .p3-view { isolation: isolate; }
.app-shell .p3.p3--embed .p3-view::before { content: ""; position: absolute; z-index: 1; left: 0; right: 0; top: 0; height: calc(var(--bt,0px) + var(--p)*90); background: linear-gradient(rgba(16,18,38,.62), rgba(16,18,38,.34) 55%, transparent); opacity: 0; pointer-events: none; transition: opacity .6s; }
.app-shell .p3.p3--embed:is(.p3--around, .p3--outside) .p3-view::before { opacity: 1; }
.app-shell .p3.p3--embed .p3-view::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: calc(var(--bb,0px) + var(--p)*70); background: linear-gradient(transparent, rgba(16,18,38,.66)); opacity: 0; pointer-events: none; transition: opacity .6s; }
.app-shell .p3.p3--embed:is(.p3--around, .p3--outside) .p3-view::after { opacity: 1; }
.app-shell :is(.p3--outside, .p3--around) .p3-zoom { color: #fff; filter: drop-shadow(0 1px 5px rgba(0,0,0,.6)); }
/* ---------- the plan page of any layout: the house on the whole screen, and the page over it ---------- */
.app-shell[data-plan-past], .app-shell.app-shell[data-plan] :is(.fp-screen, .ph-panel, .ph-scroll--plan, .pz-main) { overflow: visible; }
.app-shell[data-plan] .fp--house { z-index: 0; }
.app-shell[data-plan] :is(.fp-screen > .context-header, .sb-layout > .context-header, .mq-head, .mb-top, .mb-title, .mb-bubbles, .ph-bar, .pz-head, .pz-title, .pz-foot, .pz-slot:not(.pz-slot--open)) { position: relative; z-index: 2; }
.app-shell[data-plan] .sb-side { z-index: 2; }
.app-shell[data-plan] .ph-side { z-index: 3; }
/* In Stage the clock and the people are on the stage, and the page of the plan lies over it. */
.app-shell[data-plan] .stg > .p3-stage > :is(.p3-hello, .p3-sky) { z-index: 6; }
.app-shell[data-plan] .stg > .p3-stage > .p3-sky { pointer-events: none; }
.app-shell[data-plan] .stg > .p3-stage > .p3-sky :is(button, a, [role="button"]) { pointer-events: auto; }
/* Between their buttons the finger is on the house. */
.app-shell[data-plan] :is(.fp-screen > .context-header, .sb-layout > .context-header, .mq-head, .mb-top, .mb-title, .mb-bubbles, .ph-side, .ph-bar, .pz-head, .pz-title, .pz-foot) { pointer-events: none; }
.app-shell[data-plan] :is(.fp-screen > .context-header, .sb-layout > .context-header, .mq-head, .mb-top, .mb-title, .mb-bubbles, .ph-side, .ph-bar, .pz-head, .pz-title, .pz-foot) :is(button, a, input, [role="button"], [tabindex]) { pointer-events: auto; }
/* In Photo the house takes the place of the picture. */
.app-shell[data-plan] .ph-photo { visibility: hidden; }
.app-shell[data-plan] .ph-panel { background: none; box-shadow: none; border-color: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell[data-plan] .hz-plan { background: none; border-color: transparent; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
/* Over the street the words with nothing behind them are white, on any theme. */
.app-shell.app-shell[data-plan="out"] :is(.fp-screen > .context-header .context-header__clock, .mq-title, .mb-title, .ph-side__title, .pz-clock, .pz-say, .pz-title h2) { --ink: #fff; --ink-2: rgba(255,255,255,.86); --ink-3: rgba(255,255,255,.8); color: #fff; text-shadow: 0 1px 5px rgba(0,0,0,.5); }
.app-shell.view-kids[data-plan="out"] .context-header__clock :is(span, strong) { color: #fff; text-shadow: 0 2px 6px rgba(0,0,0,.6); }
/* The buttons of Minimal have no shape of their own. */
.app-shell.view-minimal[data-plan="out"] .mq-head :is(.mq-back, .round-action, .weather-chip) { background: rgba(28,24,48,.5); color: #fff; }
.app-shell.view-minimal[data-plan="out"] .mq-head .weather-chip :is(b, small, svg) { color: #fff; }
.app-shell.app-shell[data-plan="out"] .fp--house .p3-zoom, .app-shell.app-shell[data-plan="out"] .fp--house .p3-zoom button { color: #fff !important; }
.app-shell[data-plan="out"] > .screen.pz { --chip: rgba(28,24,48,.62); }
.app-shell[data-plan="out"] .p3-sheet--plan > .p3-sheet__bar .p3-edit { background: rgba(28,24,48,.58); color: #fff; }
.app-shell[data-plan="out"] .fp--house > .fp-bar .hdx-segmented { background: rgba(28,24,48,.58); }
.app-shell[data-plan="out"] .fp--house > .fp-bar .hdx-segmented button:not([aria-checked="true"]) { color: #fff; }
@media (max-width: 720px) {
  /* The menu, then the house in what is left of the screen. */
  .app-shell.view-sidebar[data-plan] > .screen.sb-layout { box-sizing: border-box; height: max(calc(var(--hd-vh, 1vh)*100), calc(var(--u)*120)); min-height: 0; }
  .app-shell[data-plan] .sb-main .fp { height: auto; }
}
.app-shell .p3-marks { position: absolute; inset: 0; z-index: 1; pointer-events: none; overflow: hidden; }
.app-shell .p3-marks svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.app-shell .p3-marks path { fill: none; stroke-width: calc(var(--p)*2.6); stroke-linecap: round; stroke-dasharray: calc(var(--p)*3) calc(var(--p)*10); }
.app-shell.hd-motion .p3--outside .p3-marks path { animation: p3-flow 1s linear infinite; }
.app-shell .p3-marks path.p3-flow--back { animation-direction: reverse !important; }
@keyframes p3-flow { to { stroke-dashoffset: calc(var(--p)*-13); } }
.app-shell .p3-marks > :is(button, span) { position: absolute; left: 0; top: 0; opacity: 0; visibility: hidden; will-change: transform, opacity; }
.app-shell .p3-mark { padding: calc(var(--p)*10) calc(var(--p)*18); border: 0; border-radius: calc(var(--p)*22*var(--hd-r,1)); background: rgba(255,255,255,.95); color: #262b36; font: 600 calc(var(--p)*16)/1.2 var(--f-display); white-space: nowrap; text-align: left; box-shadow: 0 6px 22px rgba(0,0,0,.28); cursor: pointer; pointer-events: auto; }
.app-shell .p3-mark small { display: block; color: rgba(38,43,54,.74); font-size: calc(var(--p)*14); font-weight: 500; }
.app-shell .p3-marks .p3-mark--pin { display: flex; align-items: center; gap: calc(var(--p)*10); }
.app-shell .p3-mark--pin i { width: calc(var(--p)*12); height: calc(var(--p)*12); border-radius: 50%; background: #ff9d2e; }
.app-shell .p3-watt { display: flex; align-items: center; gap: calc(var(--p)*8); padding: calc(var(--p)*7) calc(var(--p)*13); border-radius: calc(var(--p)*18*var(--hd-r,1)); background: rgba(22,24,46,.78); color: #fff; font: 600 calc(var(--p)*16)/1.1 var(--f-display); font-variant-numeric: tabular-nums; white-space: nowrap; }
.app-shell .p3-watt small { font-size: calc(var(--p)*13); font-weight: 500; color: rgba(255,255,255,.8); }
.app-shell .p3-credit { position: absolute; z-index: 1; left: calc(var(--p)*30); right: calc(var(--p)*30); bottom: calc(var(--p)*7); color: #fff; font: 500 calc(var(--p)*10)/1.2 var(--f-body); text-align: center; text-shadow: 0 0 3px #000, 0 1px 3px #000; opacity: 0; pointer-events: none; transition: opacity .4s; }
.app-shell :is(.p3--outside, .p3--around) .p3-credit { opacity: .9; }
.app-shell .p3.p3--embed .p3-credit { left: calc(var(--bl,0px) + var(--p)*30); right: calc(var(--br,0px) + var(--p)*30); bottom: calc(var(--bb,0px) + var(--p)*7); }
/* Standing up, Stage has its bar at the bottom: what the plan writes there stays over it. */
.app-shell .p3--phone > .p3-sheet--plan { --bar: calc(var(--p)*84 + env(safe-area-inset-bottom)); }
.app-shell .p3--phone > .p3-sheet--plan .p3.p3--embed :is(.p3-credit, .p3-invite) { bottom: calc(var(--bb,0px) + var(--bar)); }
.app-shell .p3--phone > .p3-sheet--plan .p3.p3--embed.p3--compact .p3-zoom { bottom: calc(var(--bb,0px) + var(--bar)); }
.app-shell .p3.p3--embed .p3-news { bottom: calc(var(--bb,0px) + var(--p)*60); }
.app-shell .p3-news { position: absolute; z-index: 5; left: 50%; bottom: calc(var(--p)*60); max-width: calc(100% - var(--p)*40); padding: calc(var(--p)*13) calc(var(--p)*22); border-radius: calc(var(--p)*24*var(--hd-r,1)); background: rgba(22,24,46,.86); color: #fff; font: 500 calc(var(--p)*16)/1.3 var(--f-display); text-align: center; transform: translateX(-50%); pointer-events: none; }
.app-shell.hd-motion .p3-news { animation: p3-fade .4s ease backwards; }
.app-shell .p3--phone.p3--outside .p3-rail { opacity: 0; visibility: hidden; pointer-events: none; }
/* A phone shows the magnifiers only where there is an outside to go to: over the menu, and in the corner once there. */
.app-shell .p3--phone.p3--reach:not(.p3--embed) .p3-zoom { display: flex; right: calc(var(--p)*20); bottom: calc(46% + var(--p)*84); animation: none; }
.app-shell .p3--phone.p3--reach:not(.p3--embed) .p3-zoom button:not(.p3-zoom__turn) { display: block; }
.app-shell .p3--phone.p3--outside:not(.p3--embed) .p3-zoom { bottom: calc(var(--p)*30 + env(safe-area-inset-bottom)); }
.app-shell .p3--phone .p3-credit { font-size: calc(var(--p)*7.5); left: calc(var(--p)*10); right: calc(var(--p)*10); bottom: calc(var(--p)*6 + env(safe-area-inset-bottom)); }
.app-shell .p3--phone .p3-news { bottom: calc(46% + var(--p)*150); width: max-content; }
`;
