// The Stage layout (Pro, screens/layouts/StageLayout.tsx): what it adds to the stage, rail and panel of the 3D plan (theme-plan3d.ts).
export const themeStage = String.raw`
.app-shell .stg :where(.stg-head__room, .stg-kinds button) { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
/* The more lamps are on, the warmer the floor of the stage. */
.app-shell .stg-glow { position: absolute; inset: 35% 20% -30% -10%; background: radial-gradient(50% 50% at 50% 50%, rgba(255,196,120,.16), transparent 100%); opacity: var(--lit); transition: opacity 1.2s; pointer-events: none; }
/* scroll-padding-top tells StageLayout how large the unit is, to count the columns. */
.app-shell .stg-scroll { --u: var(--card-u); scroll-padding-top: var(--u); position: absolute; inset: var(--p3-under, 150px) calc(var(--p)*352) 0 calc(var(--p)*92); padding: calc(var(--p)*14) calc(var(--p)*14) calc(var(--p)*44); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); -webkit-mask: linear-gradient(transparent, #000 calc(var(--p)*16), #000 calc(100% - var(--p)*44), transparent); mask: linear-gradient(transparent, #000 calc(var(--p)*16), #000 calc(100% - var(--p)*44), transparent); }
.app-shell .stg-scroll::-webkit-scrollbar { display: none; }
.app-shell .stg-scroll .scene-section { margin: 0 0 calc(var(--p)*18); }
.app-shell .stg-scroll .scene-section > :not(.scene-strip) { display: none; }
.app-shell .stg-scroll .scene-strip { flex-wrap: nowrap; margin-inline: calc(var(--p)*-14); padding-inline: calc(var(--p)*14); overflow-x: auto; scrollbar-width: none; }
.app-shell .stg-scroll .scene-strip > * { flex: none; }
.app-shell .stg-scroll .scene-strip button { border-color: transparent; background: rgba(255,255,255,.1); box-shadow: none; transition: background .2s, transform .25s var(--pop); }
.app-shell .stg-scroll .scene-strip button:hover { background: rgba(255,255,255,.17); }
.app-shell .stg-scroll .scene-strip button:active { transform: scale(.94); }
.app-shell .stg .p3-hello { left: calc(var(--p)*106); }
.app-shell .stg-look button { display: grid !important; place-items: center; width: calc(var(--p)*44); padding: 0 !important; }
.app-shell .stg-look svg { width: calc(var(--p)*18); height: calc(var(--p)*18); }

.app-shell .stg-floor { position: relative; }
.app-shell .stg-floor--cards { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: calc(var(--p)*22) calc(var(--p)*13); align-items: start; }
.app-shell .stg-room { grid-column: span var(--span); position: relative; min-width: 0; }
.app-shell .stg-cards { display: grid; grid-auto-flow: dense; grid-template-columns: repeat(var(--span), minmax(0, 1fr)); grid-auto-rows: minmax(calc(var(--u)*16.5), auto); gap: calc(var(--p)*13); }
.app-shell .stg-cards:not(.hd-grid--editing) > .hd-item > .device-tile { transition: background .45s, color .35s, box-shadow .45s, transform .25s var(--soft); }
.app-shell .stg-cards:not(.hd-grid--editing) > .hd-item:active > :first-child { transform: scale(.975); }
.app-shell .stg-cards > .hd-item[data-here] { z-index: 1; }
.app-shell .stg-cards > .hd-item[data-here] > :first-child { box-shadow: 0 calc(var(--p)*14) calc(var(--p)*34) rgba(var(--q43),.6); transform: translateY(calc(var(--p)*-3)); }

/* The plate of light behind the room the panel is about. */
.app-shell .stg-plate { position: absolute; z-index: 0; left: 0; top: 0; pointer-events: none; opacity: 0; transition: transform .6s var(--soft), width .6s var(--soft), height .6s var(--soft), opacity .4s; }
.app-shell .stg-plate::before { content: ""; position: absolute; inset: calc(var(--p)*-10) calc(var(--p)*-7); border-radius: calc(var(--p)*30*var(--hd-r,1)); background: linear-gradient(150deg, rgba(var(--q32),.3), rgba(var(--q44),.12)); }
.app-shell .stg-floor--list .stg-plate::before { inset: calc(var(--p)*-6); background: linear-gradient(150deg, rgba(var(--q32),.5), rgba(var(--q44),.25)); }

.app-shell .stg-head { position: relative; display: flex; align-items: center; gap: calc(var(--p)*8); min-height: calc(var(--p)*40); margin-bottom: calc(var(--p)*8); padding: 0 calc(var(--p)*4); }
.app-shell .stg-head__room { flex: 1; min-width: 0; min-height: calc(var(--p)*40); display: flex; align-items: center; gap: calc(var(--p)*10); text-align: left; }
.app-shell .stg-head__room i { flex: none; display: grid; place-items: center; width: calc(var(--p)*34); height: calc(var(--p)*34); border-radius: calc(var(--p)*11*var(--hd-r,1)); background: rgba(var(--q26),.28); color: rgba(255,255,255,.8); }
.app-shell .stg-head__room i svg { width: calc(var(--p)*18); height: calc(var(--p)*18); }
.app-shell .stg-head__room span { min-width: 0; display: flex; flex-direction: column; }
.app-shell .stg-head__room :is(b, small) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .stg-head__room b { font: 600 calc(var(--p)*15.5)/1.25 var(--f-display); }
.app-shell .stg-head__room small { color: var(--ink-2); font: 500 calc(var(--p)*12)/1.3 var(--f-body); }
.app-shell .stg .ls-switch { width: calc(var(--p)*42); height: calc(var(--p)*25); }
.app-shell .stg .ls-switch i { width: calc(var(--p)*25 - 6px); height: calc(var(--p)*25 - 6px); }
.app-shell .stg .ls-switch--on i { transform: translateX(calc(var(--p)*17)); }
.app-shell .stg .ls-switch { transition: background .35s; }
.app-shell .stg .ls-switch i { transition: transform .4s var(--pop); }
.app-shell .stg-head > .ls-switch::after { content: ""; position: absolute; inset: calc(var(--p)*-10); }

/* As a list: HomeDeck's own groups and rows. */
.app-shell .stg-floor--list:not(.stg-floor--one) { columns: 2; column-gap: calc(var(--p)*16); }
.app-shell .stg-floor--list .stg-group { position: relative; break-inside: avoid; margin: 0 0 calc(var(--p)*16); background: linear-gradient(140deg, rgba(var(--q46),.82), rgba(var(--q47),.86)); border-color: transparent; backdrop-filter: none; -webkit-backdrop-filter: none; box-shadow: none; overflow: hidden; }
.app-shell .stg-group .stg-head { margin: 0; padding: calc(var(--p)*8) calc(var(--p)*14) calc(var(--p)*8) calc(var(--p)*12); }
.app-shell .stg-group .ls-row { position: relative; min-height: calc(var(--p)*50); transition: background .35s; }
.app-shell .ls-rows > .hd-item[data-here] { background: rgba(var(--q32),.2); }

/* Light from the finger. */
.app-shell .stg-bloom__mask { position: absolute; inset: 0; z-index: 3; overflow: hidden; border-radius: inherit; pointer-events: none; flex: none !important; }
.app-shell .stg-bloom { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.95), rgba(255,222,150,.75) 38%, rgba(255,205,110,0) 70%); }
.app-shell .stg--wave .stg-cards > .hd-item > .device-tile { transition-delay: calc(var(--i)*38ms); }
.app-shell .stg--wave .stg-head .ls-switch { transition-delay: calc(var(--i)*38ms); }

.app-shell.hd-motion .stg .stg-plate::before { animation: p3-fade .8s 1.3s ease backwards; }

.app-shell .stg-line { display: flex; align-items: flex-end; justify-content: space-between; gap: calc(var(--p)*10); margin-right: calc(var(--p)*14); }
.app-shell .stg-line .p3-lines { flex: 1; min-width: 0; margin-right: 0; }
.app-shell .stg-kinds { flex: none; display: flex; gap: calc(var(--p)*3); padding: calc(var(--p)*3); border-radius: calc(var(--p)*12*var(--hd-r,1)); background: rgba(var(--q45),.42); }
.app-shell .stg-kinds button { display: grid; place-items: center; width: calc(var(--p)*36); height: calc(var(--p)*34); border-radius: calc(var(--p)*9*var(--hd-r,1)); color: var(--ink-3); transition: background .3s, color .3s; }
.app-shell .stg-kinds button[aria-pressed="true"] { background: rgba(var(--q32),.42); color: #fff; }

/* With many kinds of device only the first reading fits beside their buttons. */
.app-shell .stg-line:has(.stg-kinds button:nth-child(3)) .p3-panel__power ~ .p3-panel__power { display: none; }

/* Another screen takes the place of the cards and the panel, as in the 3D plan. */
.app-shell .stg .stg-scroll { transition: opacity .4s .1s, transform .6s .06s var(--soft), visibility 0s; }
.app-shell .stg.p3--sheet .stg-scroll { opacity: 0; visibility: hidden; transform: scale(.95) translateY(calc(var(--p)*20)); transition: opacity .25s, transform .35s ease-in, visibility 0s .35s; }

.app-shell .p3--compact .stg-scroll { inset: var(--p3-under, 150px) calc(var(--p)*402) 0 calc(var(--p)*60); }
.app-shell .stg.p3--compact .p3-hello { left: calc(var(--p)*74); }
/* All five filters and the home button fit a lower rail. */
.app-shell .stg.p3--lite .stg-plate { transition: none; }

/* ---------- phone: cards on the whole screen; the panel comes up when it is called ---------- */
.app-shell .p3--phone .stg-scroll { inset: var(--p3-under, 150px) 0 0; padding: calc(var(--p)*14) calc(var(--p)*16) calc(var(--p)*104 + env(safe-area-inset-bottom)); }
.app-shell .stg.p3--phone .p3-hello { left: calc(var(--p)*20); }
.app-shell .p3--phone .p3-hello .stg-look button { display: grid; width: calc(var(--p)*38); min-height: calc(var(--p)*36); }
.app-shell .p3--phone .stg-floor--cards { gap: calc(var(--p)*22) calc(var(--p)*12); }
.app-shell .p3--phone .stg-cards { gap: calc(var(--p)*12); }
.app-shell .p3--phone .stg-floor--list { columns: 1 !important; }
.app-shell .stg.p3--phone .p3-rail { z-index: 6; bottom: calc(var(--p)*14 + env(safe-area-inset-bottom)); background: rgba(var(--q37),.94); backdrop-filter: none; -webkit-backdrop-filter: none; }
.app-shell .stg.p3--phone .p3-panel { z-index: 8; height: auto; min-height: 0; max-height: 72%; transform: translateY(110%); visibility: hidden; transition: transform .45s var(--soft), visibility 0s .45s; background: linear-gradient(115deg, rgba(var(--q37),.98), rgba(var(--q38),.97) 55%, rgba(var(--q39),.95)); }
.app-shell .stg.stg--up .p3-panel { transform: none; visibility: visible; transition: transform .55s var(--soft), visibility 0s; }
.app-shell.view-stage.hd-motion > .screen.stg.p3--phone.p3 > .p3-panel { animation: none; }
.app-shell .stg-pull { position: absolute; left: 50%; top: calc(var(--p)*8); width: calc(var(--p)*38); height: calc(var(--p)*4); margin-left: calc(var(--p)*-19); border-radius: 9px; background: rgba(255,255,255,.3); }
.app-shell .p3--phone .p3-panel__body { flex: 1 0 auto; }
.app-shell .stg.stg--up .stg-scroll { padding-bottom: 54vh; }
.app-shell .stg.p3--phone .p3-menu--pages { bottom: calc(var(--p)*84 + env(safe-area-inset-bottom)); max-height: 70%; z-index: 7; }
.app-shell .stg.p3--phone .p3-panel__head { touch-action: none; }
.app-shell .p3--phone .stg-line { align-items: center; margin-top: calc(var(--p)*8); }
.app-shell .p3--phone .stg-line .p3-lines { margin-top: 0; }
/* A lamp with nothing but on and off has its button in the middle. */
.app-shell .p3--phone .p3-card:not(:has(.p3-bar, .p3-dots, .p3-steps, .p3-range)) { display: flex; min-height: calc(var(--p)*200); }
/* Rooms arranged by hand: small cards, separators, sections side by side. */
.app-shell .stg-cards.hd-grid--halves { grid-auto-rows: minmax(calc(var(--u)*7), auto); }
.app-shell .stg-room .hd-sections__col .stg-cards { grid-template-columns: repeat(auto-fill, minmax(calc(var(--u)*19), 1fr)); }
.app-shell .stg-room :is(.sensor-strip, .scene-section) { margin-bottom: calc(var(--p)*12); }

/* ---------- Edit mode: the room of the panel is the one being changed ---------- */
.app-shell .stg.screen--editing .stg-plate { display: none; }
.app-shell .stg-room--edit { padding: calc(var(--p)*4) 0 calc(var(--p)*14); }
.app-shell .stg-order { display: flex; flex-wrap: wrap; gap: calc(var(--p)*10); margin: 0 0 calc(var(--p)*20); }
.app-shell .stg-order > .hd-item { border-radius: var(--hd-pill,99px); }
.app-shell .stg-order .stg-chip { display: flex; align-items: center; gap: calc(var(--p)*8); min-height: calc(var(--p)*42); padding: 0 calc(var(--p)*17); border-radius: var(--hd-pill,99px); background: rgba(255,255,255,.1); color: #fff; font: 500 calc(var(--p)*14)/1.2 var(--f-body); white-space: nowrap; }
.app-shell .stg-order .stg-chip--here { background: rgba(var(--q32),.6); }
.app-shell .stg-order .stg-chip svg { width: calc(var(--p)*16); height: calc(var(--p)*16); }
.app-shell .stg-scroll .edit-hint { margin: 0 0 calc(var(--p)*14); }
.app-shell .stg .p3-tools .p3-edit { min-height: calc(var(--p)*48); }
.app-shell .stg .p3-panel { transition: opacity .3s; }
.app-shell .p3--phone .stg-tools { flex-wrap: wrap; }
.app-shell .p3--phone .stg-tools .home-status { flex: 1 1 calc(var(--p)*150); justify-content: space-between; }
.app-shell .p3--phone .stg-tools .home-status > div:first-child { flex: 1; min-width: 0; }
.app-shell .p3--phone .stg-tools .home-status h1 { font-size: calc(var(--p)*12.5); line-height: 1.2; white-space: normal; }
.app-shell .p3--phone.screen--editing.stg .p3-rail { display: flex; }
.app-shell .stg-order .stg-chip { padding-left: calc(var(--p)*44); }
.app-shell .stg-order > .hd-item > .hd-item__badge--remove { top: 50%; left: calc(var(--p)*8); translate: 0 -50%; width: calc(var(--p)*28); height: calc(var(--p)*28); min-width: 0; min-height: 0; }
.app-shell .stg.screen--editing .stg-scroll .scene-strip { padding-top: calc(var(--p)*12); padding-left: calc(var(--p)*10); }
.app-shell .stg.screen--editing .stg-scroll .scene-strip .hd-item__badge--remove { background: #d9534f; color: #fff; opacity: 1; }
/* Only the cards scroll: a field that gets the focus never moves the stage itself. */
.app-shell .stg > .p3-stage { overflow: clip; }
.app-shell .p3--phone .stg-tools .p3-floors:not(.stg-look) { order: 2; max-width: 100%; overflow-x: auto; scrollbar-width: none; }
/* The scenes are already above the cards. */
.app-shell .stg .p3-panel .scene-section { display: none; }
/* A device touched in the whole house says which room it is in; tapping it goes there. */
.app-shell .stg-where { flex: none; display: flex; align-items: center; gap: calc(var(--p)*6); max-width: 58%; min-height: calc(var(--p)*38); padding: 0 calc(var(--p)*11); border: 0; border-radius: calc(var(--p)*12*var(--hd-r,1)); background: rgba(var(--q45),.42); color: inherit; font: 500 calc(var(--p)*13)/1.2 var(--f-body); cursor: pointer; }
.app-shell .stg-where span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .stg-where svg { flex: none; }
/* The layout moves its own cards: the entrance every other screen gives them would run on top of it and blink. */
.app-shell.view-stage.hd-motion:not(.view-kids) .screen.stg:not(.screen--editing) .stg-floor .hd-item { animation: none; }
/* Pressed, every button lights up in its own shape; a bare name has none, so only its icon (or the name itself) answers. */
.app-shell .stg .stg-head__room:is(:hover, :focus, :active):not(:disabled), .app-shell .screen.p3 .p3-panel__room:active:not(:disabled) { background: none; box-shadow: none; }
.app-shell .stg .stg-head__room:active:not(:disabled) i { background: rgba(var(--q26),.7); transform: scale(.94); }
.app-shell .screen.p3 .p3-panel__room:active:not(:disabled) { opacity: .75; }
.app-shell .stg .stg-head__room { -webkit-tap-highlight-color: transparent; }
.app-shell .stg .stg-head__room i { transition: background .25s, transform .25s var(--pop); }
.app-shell .stg .stg-head__room:hover i { background: rgba(var(--q26),.5); }
.app-shell .screen.p3 :is(.p3-rail__menu, .p3-rail__list button):active:not(:disabled) { box-shadow: none; }
.app-shell .screen.p3 :is(.p3-rail__menu, .p3-rail__list button):active:not(:disabled) svg { scale: .88; }
`;
