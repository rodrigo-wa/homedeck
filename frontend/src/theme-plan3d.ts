// The 3D plan layout (Pro, screens/layouts/Plan3DLayout.tsx): a dark rounded stage with the house in 3D on a
// pastel sky, a glass rail on the left and the glass panel of the room on the right. Its colors
// come from the background chosen in Settings (plan3d/tint.ts), and its corners from Settings → Cards. Every size is a multiple of --p, which the layout works out from the screen.
export const themePlan3d = String.raw`
.app-shell:is(.view-plan3d, .view-stage) > .screen.p3 {
  display: block; height: calc(var(--hd-vh, 1vh)*100); min-height: 0; max-width: none; margin: 0; padding: 0; z-index: 1;
  --soft: cubic-bezier(.2,.8,.2,1); --pop: cubic-bezier(.3,1.5,.5,1); --ink-2: rgba(255,255,255,.62); --ink-3: rgba(255,255,255,.5);
  color: #fff; font: 500 calc(var(--p)*16)/1.3 var(--f-display);
}
.app-shell:is(.view-plan3d, .view-stage) :is(.edit-fab, .rc-fab) { display: none; }
/* Only this layout's own buttons and text start from nothing; the cards of HomeDeck keep theirs. */
.app-shell :where(.p3-tools, .p3-corner, .p3-note, .p3-zoom, .p3-rail, .p3-pins, .p3-panel__head, .p3-menu, .p3-tabs, .p3-head, .p3-dial, .p3-dots, .p3-steps, .p3-sum, .p3-sheet__bar) button, .app-shell button.p3-mini { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.app-shell :where(.p3-hello h1, .p3-panel p, .p3-panel ul, .p3-menu p, .p3-menu ul, .p3-sheet h2, .p3-sheet__head p, .p3-note, .p3-failed) { margin: 0; padding: 0; }
.app-shell .p3 :is(.p3-rail, .p3-panel, .p3-pins, .p3-menu) button:disabled { opacity: .35; cursor: default; }

/* ---------- as in the picture ---------- */
.app-shell .p3 { position: relative; height: 100%; overflow: hidden; background:
  radial-gradient(60% 55% at 92% 88%, rgb(var(--pg0)) 0, transparent 70%), radial-gradient(50% 60% at 100% 55%, rgb(var(--pg1)) 0, transparent 70%),
  radial-gradient(60% 60% at 5% 95%, rgb(var(--pg2)) 0, transparent 70%), linear-gradient(160deg, rgb(var(--pg3)), rgb(var(--pg4)) 45%, rgb(var(--pg5))); }
.app-shell .p3-stage { position: absolute; inset: calc(var(--p)*106) calc(var(--p)*84) calc(var(--p)*103); border-radius: calc(var(--p)*56*var(--hd-r,1)); overflow: hidden; background: radial-gradient(70% 75% at 42% 62%, rgb(var(--q6)) 0, rgb(var(--q7)) 48%, transparent 100%), linear-gradient(195deg, rgb(var(--q8)), rgb(var(--q9)) 42%, rgb(var(--q10))); box-shadow: 0 calc(var(--p)*30) calc(var(--p)*80) rgba(var(--q24),.35); }
.app-shell .p3-view, .app-shell .p3-view canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.app-shell .p3-view { touch-action: none; }
.app-shell .p3-view canvas { display: block; touch-action: none; cursor: grab; outline: none; }
.app-shell .p3-view canvas:active { cursor: grabbing; }
.app-shell .p3-failed { position: absolute; inset: 0; display: grid; place-items: center; }
.app-shell .p3-shade { position: absolute; left: 0; top: 0; width: 46%; height: 42%; pointer-events: none; background: radial-gradient(100% 100% at 12% 0, rgba(var(--q25),.82), transparent 75%); }
.app-shell .p3-hello { position: absolute; left: calc(var(--p)*144); top: calc(var(--p)*46); pointer-events: none; }
.app-shell .p3-hello h1 { font: 600 calc(var(--p)*38)/1.35 var(--f-display); letter-spacing: -.01em; }
.app-shell .p3-hello button { pointer-events: auto; display: flex; align-items: center; gap: calc(var(--p)*17); margin-top: calc(var(--p)*27); padding: calc(var(--p)*9) calc(var(--p)*15) calc(var(--p)*9) calc(var(--p)*9); border: 0; background: rgba(255,255,255,.09); border-radius: calc(var(--p)*11*var(--hd-r,1)); color: var(--ink-3); font-size: calc(var(--p)*14); transition: color .25s, background .25s; }
.app-shell .p3-hello button:hover { color: #fff; background: rgba(255,255,255,.15); }
.app-shell .p3-hello i { display: grid; place-items: center; width: calc(var(--p)*30); height: calc(var(--p)*30); border-radius: calc(var(--p)*7*var(--hd-r,1)); background: rgba(var(--q26),.3); }
.app-shell .p3-sky { position: absolute; right: calc(var(--p)*90); top: calc(var(--p)*44); display: flex; align-items: center; gap: calc(var(--p)*14); font-size: calc(var(--p)*14.5); pointer-events: none; }
.app-shell .p3-sky b { font-weight: 500; }
.app-shell .p3-sky i { width: 1px; height: calc(var(--p)*18); background: rgba(255,255,255,.35); }
.app-shell .p3-corner { position: absolute; left: calc(var(--p)*136); bottom: calc(var(--p)*48); display: flex; align-items: flex-end; gap: calc(var(--p)*20); pointer-events: none; }
.app-shell .p3-corner button { pointer-events: auto; }
.app-shell .p3-mini { flex: none; width: calc(var(--p)*118); opacity: .85; transition: opacity .25s; }
.app-shell .p3-mini:hover { opacity: 1; }
.app-shell .p3-mini svg { display: block; overflow: visible; }
.app-shell .p3-mini rect { fill: rgba(255,255,255,.02); transition: fill .4s; }
.app-shell .p3-mini rect.p3-on { fill: rgba(var(--q27),.3); }
.app-shell .p3-mini line { stroke: rgba(255,255,255,.42); stroke-width: .14; stroke-linecap: round; }
.app-shell .p3-mini path { fill: rgba(255,255,255,.16); }
.app-shell .p3-mini circle { fill: #fff; }
/* Beside the small plan, as quiet as the zoom across from it. */
.app-shell .p3-corner .p3-edit { display: flex; align-items: center; gap: calc(var(--p)*11); min-height: calc(var(--p)*40); color: rgba(255,255,255,.6); font-size: calc(var(--p)*14); white-space: nowrap; transition: color .2s; }
.app-shell .p3-corner .p3-edit:hover { color: #fff; }
.app-shell .p3-corner .p3-edit i { display: grid; place-items: center; width: calc(var(--p)*34); height: calc(var(--p)*34); border-radius: calc(var(--p)*9*var(--hd-r,1)); background: rgba(var(--q26),.3); transition: background .2s, transform .2s; }
.app-shell .p3-corner .p3-edit:hover i { background: rgba(var(--q26),.5); }
.app-shell .p3-corner .p3-edit:active i { transform: scale(.9); }
.app-shell .p3-zoom { position: absolute; right: calc(var(--p)*374 + var(--wide, 0px)); bottom: calc(var(--p)*50); display: flex; gap: calc(var(--p)*26); color: rgba(255,255,255,.6); }
.app-shell .p3-zoom button { transition: color .2s, transform .2s; }
.app-shell .p3-zoom button:hover { color: #fff; }
.app-shell .p3-zoom button:active { transform: scale(.88); }
.app-shell .p3-rail { position: absolute; left: calc(var(--p)*44); top: calc(var(--p)*157); bottom: calc(var(--p)*153); width: calc(var(--p)*106); display: flex; flex-direction: column; align-items: center; padding: calc(var(--p)*52) 0; border: 1px solid var(--hd-frame,rgba(255,255,255,.18)); border-radius: calc(var(--p)*38*var(--hd-r,1)); background: linear-gradient(100deg, rgba(var(--q28),.62), rgba(var(--q29),.72) 60%, rgba(var(--q30),.6)); backdrop-filter: blur(var(--hd-blur,22px)) saturate(1.2); -webkit-backdrop-filter: blur(var(--hd-blur,22px)) saturate(1.2); box-shadow: 0 calc(var(--p)*20) calc(var(--p)*50) rgba(var(--q31),.3); }
.app-shell .p3-rail__list { position: relative; display: flex; flex-direction: column; gap: calc(var(--p)*28); margin-top: calc(var(--p)*82); }
.app-shell .p3-rail__list button { position: relative; display: grid; place-items: center; width: calc(var(--p)*46); height: calc(var(--p)*46); color: rgba(255,255,255,.55); transition: color .3s, transform .2s; }
.app-shell .p3-rail__list button:hover, .app-shell .p3-rail__list button[aria-pressed="true"] { color: #fff; }
.app-shell .p3-rail__list button:active { transform: scale(.88); }
.app-shell .p3-rail__foot { display: flex; flex-direction: column; align-items: center; gap: calc(var(--p)*16); margin-top: auto; }
.app-shell .p3-rail__home { display: grid; place-items: center; width: calc(var(--p)*46); height: calc(var(--p)*46); border-radius: calc(var(--p)*13*var(--hd-r,1)); background: rgba(var(--q32),.42); color: #fff; transition: background .25s, transform .25s var(--soft); }
.app-shell .p3-rail__home:hover { background: rgba(var(--q32),.65); }
.app-shell .p3-rail__home:active { transform: scale(.88); }
.app-shell .p3-rail__mark { position: absolute; left: 0; top: 0; width: calc(var(--p)*46); height: calc(var(--p)*46); border-radius: calc(var(--p)*13*var(--hd-r,1)); background: rgba(var(--q32),.42); transform: translateY(calc(var(--at) * var(--p) * 74)); transition: transform .55s var(--soft); }
.app-shell .p3-rail__mark::before { content: ""; position: absolute; left: calc(var(--p)*-27); top: 30%; width: calc(var(--p)*5); height: 40%; border-radius: 9px; background: #ff9a55; }
.app-shell .p3-pins { position: absolute; inset: 0; pointer-events: none; }
.app-shell .p3-pin { position: absolute; left: 0; top: 0; width: 0; height: 0; transition: opacity .35s, visibility .35s; will-change: transform; }
.app-shell .p3-pin--gone { opacity: 0; visibility: hidden; }
.app-shell .p3-pin--open { z-index: 5; }
.app-shell .p3-pin button { pointer-events: auto; }
.app-shell .p3-pin__dot { position: absolute; display: grid; place-items: center; width: calc(var(--p)*27); height: calc(var(--p)*27); border: 1.5px solid rgba(255,255,255,.75); border-radius: var(--hd-round,50%); background: rgba(var(--q33),.3); color: rgba(255,255,255,.75); transform: translate(-50%,-50%); transition: width .45s var(--pop), height .45s var(--pop), background .3s, color .3s, border-color .3s, box-shadow .4s; }
.app-shell .p3-pin__dot::after { content: ""; position: absolute; inset: calc(var(--p)*-10); border-radius: var(--hd-round,50%); }
.app-shell .p3-pin--on .p3-pin__dot { border-color: #fff; color: #fff; background: color-mix(in srgb, var(--c) 34%, transparent); box-shadow: 0 0 calc(var(--p)*22) color-mix(in srgb, var(--c) 60%, transparent); }
.app-shell .p3-pin__dot:hover { width: calc(var(--p)*33); height: calc(var(--p)*33); }
.app-shell .p3-pin--open .p3-pin__dot { width: calc(var(--p)*36); height: calc(var(--p)*36); border-width: 2.5px; border-color: #fff; color: #fff; }
.app-shell .p3-pin--chip button { position: absolute; display: flex; align-items: center; gap: calc(var(--p)*7); padding: calc(var(--p)*7) calc(var(--p)*13) calc(var(--p)*7) calc(var(--p)*9); border: 1px solid rgba(255,255,255,.28); border-radius: var(--hd-pill,99px); background: rgba(var(--q34),.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); color: rgba(255,255,255,.75); font-size: calc(var(--p)*14); font-weight: 600; white-space: nowrap; transform: translate(-50%,-50%); transition: background .3s, color .3s, scale .35s var(--pop); }
.app-shell .p3-pin--chip.p3-pin--on button { color: #fff; background: rgba(var(--q35),.78); }
.app-shell .p3-pin--chip.p3-pin--here button { background: #fff; color: rgb(var(--q11)); scale: 1.1; }
.app-shell .p3-pin--beat::before { content: ""; position: absolute; width: calc(var(--p)*120); height: calc(var(--p)*120); margin: calc(var(--p)*-60); border: 1.5px solid rgba(255,255,255,.5); border-radius: 50%; animation: p3-beat 2.6s ease-out infinite; }
.app-shell .p3-panel { position: absolute; right: calc(var(--p)*36); top: calc(var(--p)*256); bottom: calc(var(--p)*48); width: calc(var(--p)*382 + var(--wide, 0px)); display: flex; flex-direction: column; padding: calc(var(--p)*36) calc(var(--p)*21) calc(var(--p)*21); border: 1px solid var(--hd-frame,rgba(255,255,255,.2)); border-radius: calc(var(--p)*42*var(--hd-r,1)); background: linear-gradient(115deg, rgba(var(--q37),.86), rgba(var(--q38),.8) 55%, rgba(var(--q39),.6)); backdrop-filter: blur(var(--hd-blur,22px)) saturate(1.25); -webkit-backdrop-filter: blur(var(--hd-blur,22px)) saturate(1.25); box-shadow: 0 calc(var(--p)*30) calc(var(--p)*80) rgba(var(--q40),.42); }
.app-shell .p3-panel__head { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; padding: 0 calc(var(--p)*14); }
.app-shell .p3-panel__room { display: flex; align-items: center; gap: calc(var(--p)*9); font-size: calc(var(--p)*23); }
.app-shell .p3-panel__room svg { transition: transform .35s var(--soft); }
.app-shell .p3-panel__room[aria-expanded="true"] svg { transform: rotate(180deg); }
.app-shell .p3-panel__gear { display: grid; place-items: center; width: calc(var(--p)*36); height: calc(var(--p)*36); border-radius: var(--hd-round,50%); background: rgba(var(--q41),.75); transition: transform .5s var(--soft); }
.app-shell .p3-panel__gear:hover { transform: rotate(60deg); }
.app-shell .p3-menu { position: absolute; left: 0; right: 0; top: calc(var(--p)*46); padding: calc(var(--p)*8); border: 1px solid rgba(255,255,255,.18); border-radius: calc(var(--p)*22*var(--hd-r,1)); background: rgba(var(--q42),.96); list-style: none; box-shadow: 0 calc(var(--p)*20) calc(var(--p)*50) rgba(var(--q43),.5); transform-origin: 20% 0; }
.app-shell .p3-menu button { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: calc(var(--p)*13) calc(var(--p)*14); border-radius: calc(var(--p)*15*var(--hd-r,1)); font-size: calc(var(--p)*17); text-align: left; transition: background .2s; }
.app-shell .p3-menu button:hover, .app-shell .p3-menu button[aria-current="true"] { background: rgba(var(--q44),.28); }
.app-shell .p3-menu small { color: var(--ink-2); font-size: calc(var(--p)*13); }
.app-shell .p3-panel__power { display: flex; align-items: center; gap: calc(var(--p)*8); margin: calc(var(--p)*18) calc(var(--p)*14) 0; }
.app-shell .p3-panel__power span { display: flex; flex-direction: column; font-size: calc(var(--p)*13.5); line-height: 1.25; }
.app-shell .p3-panel__power b { font-weight: 600; }
.app-shell .p3-panel__power small { color: var(--ink-3); font-size: inherit; }
.app-shell .p3-panel__body { flex: 1; min-height: 0; display: flex; flex-direction: column; margin-top: calc(var(--p)*32); }
.app-shell .p3-tabs { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--p)*14); margin: 0 calc(var(--p)*13) calc(var(--p)*20); }
.app-shell .p3-tabs > i { position: absolute; top: 0; bottom: 0; left: 0; width: calc(50% - var(--p)*7); border-radius: calc(var(--p)*7*var(--hd-r,1)); background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); transform: translateX(calc(var(--at) * (100% + var(--p)*14))); transition: transform .5s var(--soft); }
.app-shell .p3-tabs button { position: relative; height: calc(var(--p)*35); border-radius: calc(var(--p)*7*var(--hd-r,1)); background: rgba(var(--q45),.42); color: var(--ink-3); font-size: calc(var(--p)*15); transition: color .3s, background .3s; }
.app-shell .p3-tabs button[aria-pressed="true"] { color: #fff; background: transparent; }
.app-shell .p3-card { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-evenly; padding: calc(var(--p)*26) calc(var(--p)*28) calc(var(--p)*18); border-radius: calc(var(--p)*28*var(--hd-r,1)); background: linear-gradient(140deg, rgba(var(--q46),.9), rgba(var(--q47),.92)); }
.app-shell .p3-none { margin: auto; color: var(--ink-2); }
.app-shell .p3-card__name { align-self: stretch; display: flex; flex-direction: column; gap: 2px; }
.app-shell .p3-card__name b { font-size: calc(var(--p)*18); font-weight: 600; }
.app-shell .p3-card__name small { color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-card__name--mid { text-align: center; }
.app-shell .p3-dial { position: relative; flex: none; width: calc(var(--p)*238); height: calc(var(--p)*238); }
.app-shell .p3-dial__glow, .app-shell .p3-dial__ring, .app-shell .p3-dial__grip { position: absolute; inset: 0; border-radius: 50%; }
.app-shell .p3-dial__glow { inset: 6%; filter: blur(calc(var(--p)*17)); opacity: .95; transition: opacity .5s; background: conic-gradient(from 225deg, #6ea2ff, #7f9cf0 50deg, rgb(var(--q15)) 120deg, rgb(var(--q16)) 150deg, #8d6a86 190deg, #e2925c 250deg, #c98a6c 285deg, #7e93d8 330deg, #6ea2ff); }
.app-shell .p3-dial--color .p3-dial__glow { background: conic-gradient(from 225deg, hsl(0,90%,66%), hsl(60,90%,62%) 45deg, hsl(120,70%,60%) 90deg, hsl(180,80%,60%) 135deg, hsl(240,92%,70%) 180deg, hsl(300,90%,66%) 225deg, hsl(359,90%,66%) 270deg); opacity: .8; }
.app-shell .p3-dial--media .p3-dial__glow { background: conic-gradient(#ff9d6c, #ff5fa2, #7d6bff, #ff9d6c); animation: p3-turn 9s linear infinite; }
.app-shell .p3-dial__ring { border: 1px solid rgba(var(--q48),.28); }
.app-shell .p3-dial--off .p3-dial__glow { opacity: .12; animation-play-state: paused; }
.app-shell .p3-dial__grip { touch-action: none; cursor: grab; }
.app-shell .p3-dial__grip b { position: absolute; width: calc(var(--p)*13); height: calc(var(--p)*13); border-radius: 50%; background: var(--c, #9dbdff); box-shadow: 0 0 calc(var(--p)*14) var(--c, #9dbdff); transform: translate(-50%,-50%); transition: width .3s var(--pop), height .3s var(--pop), background .3s; }
.app-shell .p3-dial__grip b::after { content: ""; position: absolute; inset: calc(var(--p)*-14); border-radius: 50%; }
.app-shell .p3-dial--held .p3-dial__grip b, .app-shell .p3-dial__grip:hover b { width: calc(var(--p)*20); height: calc(var(--p)*20); }
.app-shell .p3-dial__core { position: absolute; inset: 15.5%; display: grid; place-items: center; border-radius: 50%; background: rgb(var(--q17)); color: #fff; box-shadow: 0 calc(var(--p)*6) calc(var(--p)*24) rgba(var(--q36),.4); transition: transform .3s var(--pop), color .3s; }
.app-shell button.p3-dial__core:active { transform: scale(.94); }
.app-shell .p3-dial--off .p3-dial__core { color: rgba(255,255,255,.42); }
.app-shell .p3-dial__core--text { align-content: center; gap: calc(var(--p)*4); }
.app-shell .p3-dial__core--text b { font: 300 calc(var(--p)*56)/1 var(--f-display); }
.app-shell .p3-dial__art { background: radial-gradient(circle at 32% 26%, #ffd08a 0 12%, transparent 13%), linear-gradient(170deg, #ff9d6c, #e2608f 48%, #5a3d9c 49%, #33276e); }
.app-shell .p3-dots { display: flex; justify-content: space-between; width: calc(var(--p)*206); }
.app-shell .p3-dots button { position: relative; width: calc(var(--p)*22); height: calc(var(--p)*22); border-radius: 50%; background: var(--c); transition: transform .3s var(--pop), box-shadow .3s; }
.app-shell .p3-dots button::after { content: ""; position: absolute; inset: 50%; border-radius: 50%; background: rgb(var(--q11)); transition: inset .3s var(--pop); }
.app-shell .p3-dots button[aria-pressed="true"] { box-shadow: 0 0 calc(var(--p)*16) var(--c); transform: scale(1.1); }
.app-shell .p3-dots button[aria-pressed="true"]::after { inset: 32%; }
.app-shell .p3-bar { align-self: stretch; display: flex; align-items: center; gap: calc(var(--p)*14); }
.app-shell .p3-bar span { flex: none; display: grid; place-items: center; width: calc(var(--p)*35); height: calc(var(--p)*35); border-radius: 50%; background: rgba(var(--q49),.65); }
.app-shell .p3-bar input { flex: 1; min-width: 0; height: calc(var(--p)*30); margin: 0; appearance: none; -webkit-appearance: none; background: none; cursor: pointer; }
.app-shell .p3-bar input::-webkit-slider-runnable-track { height: calc(var(--p)*7); border-radius: 9px; background: linear-gradient(90deg, #fff var(--at), rgba(var(--q50),.7) var(--at)); }
.app-shell .p3-bar input::-webkit-slider-thumb { -webkit-appearance: none; width: calc(var(--p)*15); height: calc(var(--p)*15); margin-top: calc(var(--p)*-4); border-radius: 50%; background: #fff; transition: transform .2s; }
.app-shell .p3-bar input:active::-webkit-slider-thumb { transform: scale(1.35); }
.app-shell .p3-bar input::-moz-range-track { height: calc(var(--p)*7); border-radius: 9px; background: linear-gradient(90deg, #fff var(--at), rgba(var(--q50),.7) var(--at)); }
.app-shell .p3-bar input::-moz-range-thumb { width: calc(var(--p)*15); height: calc(var(--p)*15); border: 0; border-radius: 50%; background: #fff; }
.app-shell .p3-steps { display: flex; align-items: center; gap: calc(var(--p)*26); }
.app-shell .p3-steps button { display: grid; place-items: center; width: calc(var(--p)*52); height: calc(var(--p)*52); border-radius: var(--hd-round,50%); background: rgba(var(--q51),.32); transition: transform .2s var(--pop), background .2s; }
.app-shell .p3-steps button:hover { background: rgba(var(--q44),.5); }
.app-shell .p3-steps button:active { transform: scale(.88); }
.app-shell .p3-steps .p3-steps__main { width: calc(var(--p)*66); height: calc(var(--p)*66); background: #fff; color: rgb(var(--q11)); }
.app-shell .p3-flip svg { transform: scaleX(-1); }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-stage { animation: p3-rise 1s var(--soft) backwards; }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-rail { animation: p3-from-left .9s .35s var(--soft) backwards; }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-panel { animation: p3-from-right 1s .5s var(--soft) backwards; }
.app-shell.hd-motion :is(.p3-hello, .p3-sky, .p3-corner, .p3-zoom) { animation: p3-fade .9s 1s ease backwards; }
.app-shell.hd-motion .p3-pin__dot { animation: p3-pop .5s calc(1.8s + var(--i)*.09s) var(--pop) backwards; }
.app-shell.hd-motion .p3-panel__body { animation: p3-swap .5s var(--soft); }
.app-shell.hd-motion .p3-panel__room span { animation: p3-swap .45s var(--soft); }
.app-shell.hd-motion .p3-menu { animation: p3-unfold .3s var(--soft); }
.app-shell.hd-motion .p3-menu li { animation: p3-swap .35s calc(var(--i)*35ms) var(--soft) backwards; }
.app-shell.hd-motion .p3-dial__core--text b { animation: p3-swap .25s var(--soft); }
@keyframes p3-rise { from { opacity: 0; transform: translateY(calc(var(--p)*40)) scale(.96); } }
@keyframes p3-from-left { from { opacity: 0; transform: translateX(calc(var(--p)*-90)); } }
@keyframes p3-from-right { from { opacity: 0; transform: translateX(calc(var(--p)*120)); } }
@keyframes p3-fade { from { opacity: 0; } }
@keyframes p3-pop { from { opacity: 0; transform: translate(-50%,-50%) scale(.2); } }
@keyframes p3-swap { from { opacity: 0; transform: translateY(calc(var(--p)*12)); } }
@keyframes p3-unfold { from { opacity: 0; transform: scale(.9); } }
@keyframes p3-turn { to { rotate: 1turn; } }
@keyframes p3-beat { from { opacity: .9; transform: scale(.35); } to { opacity: 0; transform: scale(1.2); } }

/* ---------- the real house: floors, editing, other screens ---------- */
.app-shell .p3-view { transition: opacity .5s; }
.app-shell .p3-view--away { opacity: 0; pointer-events: none; visibility: hidden; transition: opacity .4s, visibility .4s; }
.app-shell .p3-failed { color: var(--ink-2); text-align: center; pointer-events: none; }
.app-shell .p3-shade { z-index: 1; }
.app-shell :is(.p3-hello, .p3-sky, .p3-corner, .p3-zoom) { z-index: 2; }
.app-shell .p3-hello h1 { max-width: calc(var(--p)*420); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .p3-clock { display: flex; align-items: center; gap: calc(var(--p)*16); }
.app-shell .p3-clock h1 { font-variant-numeric: tabular-nums; }
.app-shell .p3-hello .hd-agenda { margin: 0; gap: calc(var(--p)*8); }
.app-shell .p3-hello .hd-agenda__button { display: grid; place-items: center; width: calc(var(--p)*40); height: calc(var(--p)*40); min-width: 0; min-height: 0; margin: 0; padding: 0; border: 0; border-radius: calc(var(--p)*12*var(--hd-r,1)); background: rgba(255,255,255,.09); color: #fff; }
/* The state of the home and its two switches, as one pill in the row of the floors. */
.app-shell .p3-hello .hd-agenda__button b { top: calc(var(--p)*-5); right: calc(var(--p)*-5); min-width: calc(var(--p)*19); height: calc(var(--p)*19); padding: 0 calc(var(--p)*4); font-size: calc(var(--p)*11); }
.app-shell .p3-hello .home-status { display: flex; flex-direction: row; align-items: center; gap: calc(var(--p)*10); width: auto; min-height: calc(var(--p)*48); height: auto; margin: 0; padding: calc(var(--p)*4) calc(var(--p)*4) calc(var(--p)*4) calc(var(--p)*16); border: 0; border-radius: calc(var(--p)*13*var(--hd-r,1)); background: rgba(255,255,255,.09); }
.app-shell .p3-hello .home-status :is(.eyebrow, p) { display: none; }
.app-shell .p3-hello .home-status h1 { margin: 0; max-width: calc(var(--p)*220); font: 500 calc(var(--p)*14)/1.35 var(--f-body); letter-spacing: 0; color: var(--ink-2); }
.app-shell .p3-hello .global-actions { display: flex; width: auto; gap: calc(var(--p)*4); margin: 0; padding: 0; }
.app-shell .p3-hello .global-actions > button { display: flex; flex: none; align-items: center; justify-content: center; line-height: 0; width: calc(var(--p)*40); height: calc(var(--p)*40); min-width: 0; min-height: 0; margin: 0; padding: 0; gap: 0; border: 0; border-radius: calc(var(--p)*9*var(--hd-r,1)); background: rgba(var(--q26),.3); box-shadow: none; color: #fff; font-size: 0; }
.app-shell .p3-hello .global-actions > button:hover { background: rgba(var(--q44),.45); }
.app-shell .p3-hello .global-actions > button svg { width: calc(var(--p)*18); height: calc(var(--p)*18); }
.app-shell .p3 .hd-notices { flex-wrap: nowrap; justify-content: flex-start; gap: calc(var(--p)*8); overflow-x: auto; pointer-events: auto; }
.app-shell .p3-sky .hd-notices { max-width: calc(var(--p)*470); }
.app-shell .p3--short .p3-sky .hd-notices { max-width: calc(var(--p)*360); }
.app-shell .p3 .hd-notice { flex: none; display: inline-flex; margin: 0; min-height: calc(var(--p)*36); max-width: calc(var(--p)*220); padding: calc(var(--p)*6) calc(var(--p)*13); gap: calc(var(--p)*7); border-radius: var(--hd-pill,99px); color: #fff; font-size: calc(var(--p)*13); }
.app-shell .p3 .hd-notice--icon { padding: calc(var(--p)*6) calc(var(--p)*9); }
.app-shell .p3-tools { display: flex; align-items: center; flex-wrap: wrap; gap: calc(var(--p)*12); margin-top: calc(var(--p)*22); }
.app-shell .p3-tools button, .app-shell .p3-sheet__bar .p3-edit { margin: 0; }
.app-shell .p3-sheet__bar .p3-edit { display: flex; align-items: center; gap: calc(var(--p)*12); padding: calc(var(--p)*7) calc(var(--p)*14) calc(var(--p)*7) calc(var(--p)*8); border: 0; background: rgba(255,255,255,.09); border-radius: calc(var(--p)*11); color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-sheet__bar .p3-edit i { display: grid; place-items: center; width: calc(var(--p)*30); height: calc(var(--p)*30); border-radius: calc(var(--p)*7); background: rgba(var(--q26),.3); }
.app-shell :is(.p3-tools, .p3-sheet__bar) .p3-edit--on { color: #fff; background: rgba(var(--q44),.5); }
.app-shell .p3-floors { display: flex; gap: calc(var(--p)*4); padding: calc(var(--p)*4); border: 0; border-radius: calc(var(--p)*13*var(--hd-r,1)); background: rgba(255,255,255,.09); pointer-events: auto; }
.app-shell .p3-hello .p3-floors button { display: block; min-height: calc(var(--p)*40); padding: 0 calc(var(--p)*14); border: 0; background: none; border-radius: calc(var(--p)*9*var(--hd-r,1)); color: var(--ink-2); transition: background .3s, color .3s; }
.app-shell .p3-hello .p3-floors button[aria-pressed="true"] { background: rgba(var(--q44),.45); color: #fff; }
.app-shell .p3-sky { --u: calc(var(--p)*5.4); pointer-events: auto; }
.app-shell .p3-sky .context-header { padding: 0; margin: 0; min-height: 0; }
/* The gear is on the panel. */
.app-shell .p3-sky .context-header__right > button.round-action:last-child { display: none; }
/* As in the picture, everything up here is plain text and thin icons, the same size as the date. */
.app-shell .p3-sky .context-header__right { flex-wrap: nowrap; gap: calc(var(--p)*14); }
.app-shell .p3-sky .context-header__right :is(.weather-chip, .round-action) { width: auto; min-width: 0; min-height: calc(var(--p)*40); height: auto; padding: 0; border: 0; border-radius: calc(var(--p)*8*var(--hd-r,1)); background: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; color: rgba(255,255,255,.9); transition: color .2s; }
.app-shell .p3-sky .context-header__right :is(.weather-chip, .round-action):hover { color: #fff; }
.app-shell .p3-sky .context-header__right .round-action { min-width: calc(var(--p)*28); display: grid; place-items: center; }
.app-shell .p3-sky .context-header__right .weather-chip { gap: calc(var(--p)*7); }
.app-shell .p3-sky .context-header__right :is(.weather-chip, .round-action) > svg { width: calc(var(--p)*21); height: calc(var(--p)*21); }
.app-shell .p3-sky .context-header__right .weather-chip > b { font: 600 calc(var(--p)*14.5)/1.3 var(--f-display); }
.app-shell .p3-sky .context-header__right .weather-chip > small { font: 500 calc(var(--p)*14.5)/1.3 var(--f-display); color: var(--ink-2); }
.app-shell .p3-sky .presence-avatar { width: calc(var(--p)*30); height: calc(var(--p)*30); border-color: rgb(var(--q9)); color: #2b2440; font-size: calc(var(--p)*12); }
.app-shell .p3-sky .presence-avatar--more { color: #fff; }
.app-shell .p3--phone .p3-sky .presence-stack--many .presence-avatar { width: calc(var(--p)*26); height: calc(var(--p)*26); }
.app-shell .p3--phone .p3-sky .presence-stack--many .presence-avatar:not(:first-child) { margin-left: calc(var(--p)*-10); }
.app-shell .p3-sky .presence-avatar::after { border-color: rgb(var(--q9)); }
/* The next days (Settings → Weather), when they were asked for. */
.app-shell .p3-sky .weather-chip__days { gap: calc(var(--p)*14); margin-left: calc(var(--p)*7); padding-left: calc(var(--p)*14); }
.app-shell .p3-sky .weather-chip__days > span { gap: calc(var(--p)*5); font: 500 calc(var(--p)*13)/1.3 var(--f-display); }
.app-shell .p3-sky .weather-chip__days :is(small, b, i) { font: inherit; }
.app-shell .p3-sky .weather-chip__days i { width: auto; height: auto; background: none; opacity: .6; }
.app-shell .p3-sky .weather-chip__days b { font-weight: 600; }
.app-shell .p3-sky .weather-chip__days svg { width: calc(var(--p)*18); height: calc(var(--p)*18); }
/* Where the greeting needs the room, the days stay in the forecast, one tap away. */
.app-shell :is(.p3--short, .p3--phone) .p3-sky .weather-chip__days { display: none; }
/* With the live sky as the background, the sky itself shows around the stage. */
.app-shell.bg-live-sky .p3 { background: none; }
.app-shell .p3-mini svg { width: 100%; height: auto; max-height: calc(var(--p)*130); }
.app-shell .p3-name { position: absolute; left: 0; top: 0; color: rgba(255,255,255,.75); font-size: calc(var(--p)*13); text-shadow: 0 1px 6px rgba(var(--q43),.8); white-space: nowrap; }

.app-shell .p3-pin--dot .p3-pin__dot { width: calc(var(--p)*32); height: calc(var(--p)*32); --c: rgb(var(--q18)); background: rgba(var(--q34),.6); }
.app-shell .p3-pin--dot.p3-pin--on .p3-pin__dot { background: rgba(var(--q52),.85); }
.app-shell .p3-pin.p3-pin--alert .p3-pin__dot { --c: #ff7a6b; border-color: #ffd0c8; background: rgba(226,74,66,.88); color: #fff; box-shadow: 0 0 calc(var(--p)*20) rgba(255,90,80,.6); }
.app-shell .p3-pin--chip span { max-width: calc(var(--p)*130); overflow: hidden; text-overflow: ellipsis; }

.app-shell .p3-rail { z-index: 4; }
.app-shell .p3-rail__list--none .p3-rail__mark { opacity: 0; }
.app-shell .p3-rail__mark { transition: transform .55s var(--soft), opacity .3s; }
.app-shell .p3-rail__menu { display: grid; place-items: center; width: calc(var(--p)*48); height: calc(var(--p)*48); }
.app-shell .p3-menu { z-index: 6; max-height: calc(var(--p)*520); overflow-y: auto; overscroll-behavior: contain; }
.app-shell .p3-menu ul { list-style: none; }
.app-shell .p3-menu p { padding: calc(var(--p)*10) calc(var(--p)*14) calc(var(--p)*4); color: var(--ink-3); font-size: calc(var(--p)*13); }
.app-shell .p3-menu span { display: flex; align-items: center; gap: calc(var(--p)*12); }
.app-shell .p3-menu small { display: flex; align-items: center; gap: calc(var(--p)*4); }
.app-shell .p3-menu small.p3-lit { color: #ffd48a; }
.app-shell .p3-menu--pages { left: calc(var(--p)*160); right: auto; top: calc(var(--p)*190); width: calc(var(--p)*300); max-height: calc(100% - var(--p)*250); }

.app-shell .p3-panel { z-index: 3; }
.app-shell .p3-panel[hidden] { display: none; }
.app-shell .p3-panel__room { min-width: 0; }
.app-shell .p3-panel__room span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .p3-panel__room svg, .app-shell .p3-panel__gear { flex: none; }
.app-shell .p3-lines { display: flex; gap: calc(var(--p)*22); margin: calc(var(--p)*18) calc(var(--p)*14) 0; min-height: calc(var(--p)*36); }
.app-shell .p3-lines .p3-panel__power { margin: 0; min-width: 0; }
.app-shell .p3-lines svg { flex: none; }
.app-shell .p3-lines b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .p3-panel__body { margin-top: calc(var(--p)*26); }
.app-shell .p3-card { gap: calc(var(--p)*14); padding: calc(var(--p)*24) calc(var(--p)*28) calc(var(--p)*18); overflow: hidden; }
.app-shell .p3-head { align-self: stretch; display: flex; align-items: center; gap: calc(var(--p)*8); }
.app-shell .p3-head .p3-card__name { flex: 1; min-width: 0; }
.app-shell .p3-head .p3-card__name > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .p3-head__more { flex: none; display: flex; align-items: center; justify-content: center; gap: calc(var(--p)*3); min-width: calc(var(--p)*38); height: calc(var(--p)*38); border-radius: var(--hd-pill,99px); background: rgba(var(--q51),.32); font-size: calc(var(--p)*13); }
.app-shell .p3-head__next { padding: 0 calc(var(--p)*10); }
.app-shell .p3-head__next svg { transform: rotate(-90deg); }
.app-shell .p3-dial--plain .p3-dial__glow { background: radial-gradient(circle, var(--c), color-mix(in srgb, var(--c) 40%, rgb(var(--q16)))); opacity: .8; }
.app-shell .p3-dial--plain.p3-dial--off .p3-dial__glow { opacity: .12; }
.app-shell .p3-dial__core--text b { font-size: calc(var(--p)*48); }
.app-shell .p3-dial__core--band b { font-size: calc(var(--p)*34); }
.app-shell .p3-dial__art--cover { background-position: center; background-size: cover; }
.app-shell .p3-range { --u: calc(var(--p)*5.8); align-self: stretch; }
.app-shell .p3-steps .is-asking { background: #f58b4c; }

.app-shell .p3-window { position: relative; width: calc(var(--p)*210); height: calc(var(--p)*210); flex: 0 1 auto; min-height: calc(var(--p)*90); overflow: hidden; border: calc(var(--p)*7) solid rgb(var(--q19)); border-radius: calc(var(--p)*18*var(--hd-r,1)); background: linear-gradient(#89a8ff, #ffc9a8 78%, #ffdcb8); touch-action: none; cursor: ns-resize; }
.app-shell .p3-window--fixed { cursor: default; }
.app-shell .p3-window__view { position: absolute; inset: auto 0 0; height: 30%; background: radial-gradient(60% 100% at 25% 100%, rgb(var(--q20)) 98%, transparent), radial-gradient(70% 80% at 80% 100%, rgb(var(--q21)) 98%, transparent); }
.app-shell .p3-window__shade { position: absolute; inset: 0 0 auto; min-height: calc(var(--p)*8); background: repeating-linear-gradient(rgb(var(--q22)) 0 calc(var(--p)*11), rgb(var(--q23)) calc(var(--p)*11) calc(var(--p)*13)); box-shadow: 0 calc(var(--p)*5) calc(var(--p)*14) rgba(var(--q36),.35); transition: height .7s var(--soft); }
.app-shell .p3-window--held .p3-window__shade { transition: none; }
.app-shell .p3-window b { position: absolute; left: 50%; bottom: calc(var(--p)*10); padding: calc(var(--p)*3) calc(var(--p)*11); border-radius: var(--hd-pill,99px); background: rgba(var(--q49),.75); font-size: calc(var(--p)*14); transform: translateX(-50%); }

.app-shell .p3-scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
.app-shell .p3-panel .p3-scroll { --u: var(--card-u); margin: 0 calc(var(--p)*-6); padding: calc(var(--p)*2) calc(var(--p)*6) calc(var(--p)*10); font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }
.app-shell .p3-panel .p3-grid { grid-template-columns: repeat(auto-fill, minmax(min(calc(50% - var(--u)*.9), calc(var(--u)*20)), 1fr)); }
/* With the cards of a room in it, the panel is as wide as two cards of Grid; what stands beside it moves along. */
.app-shell .p3--cards { --wide: clamp(0px, calc(var(--card-u)*41.8 + var(--p)*44 - var(--p)*382), 12vw); }
.app-shell .p3--compact.p3--cards { --wide: clamp(0px, calc(var(--card-u)*41.8 + var(--p)*44 - var(--p)*370), 12vw); }

/* The light version: pictures instead of 3D, and nothing around them that costs a slow device. */
.app-shell .p3--lite .p3-view { touch-action: none; cursor: grab; }
.app-shell .p3--lite :is(.p3-rail, .p3-panel, .p3-pin button, .p3-menu, .p3-sheet, .home-status, .p3-edit, .p3-floors) { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
.app-shell .p3--lite .p3-panel { background: linear-gradient(115deg, rgba(var(--q37),.97), rgba(var(--q38),.96) 55%, rgba(var(--q39),.94)); }
.app-shell .p3--lite .p3-rail { background: linear-gradient(100deg, rgba(var(--q28),.95), rgba(var(--q29),.96) 60%, rgba(var(--q30),.95)); }
.app-shell .p3--lite :is(.p3-pin--beat::before, .p3-dial__glow) { animation: none; }
.app-shell .p3--phone.p3--lite .p3-zoom { display: flex; right: calc(var(--p)*20); bottom: calc(46% + var(--p)*84); animation: none; }
.app-shell .p3--phone.p3--lite .p3-zoom button:not(.p3-zoom__turn) { display: none; }
.app-shell .p3--lite:not(.p3--phone) .p3-invite { bottom: calc(var(--p)*116); }
.app-shell .p3:not(.p3--phone) .p3-invite--slow { z-index: 6; bottom: calc(var(--p)*116); }
.app-shell .p3--phone .p3-invite--slow { z-index: 6; }

/* The whole house: one line for each kind of device, with what can be done to all of them. */
.app-shell .p3-panel .p3-house { font: 500 calc(var(--p)*16)/1.3 var(--f-display); scrollbar-width: none; }
.app-shell .p3-house::-webkit-scrollbar { display: none; }
.app-shell .p3-sum { display: grid; gap: calc(var(--p)*8); list-style: none; }
.app-shell .p3-sum__row { display: flex; align-items: center; min-height: calc(var(--p)*66); padding: 0 calc(var(--p)*10) 0 0; border-radius: calc(var(--p)*22*var(--hd-r,1)); background: linear-gradient(140deg, rgba(var(--q46),.9), rgba(var(--q47),.92)); }
.app-shell .p3-sum__main { flex: 1; min-width: 0; align-self: stretch; display: flex; align-items: center; gap: calc(var(--p)*12); text-align: left; border-radius: inherit; }
.app-shell .p3-panel .p3-sum__main { padding: calc(var(--p)*8) calc(var(--p)*8) calc(var(--p)*8) calc(var(--p)*12); }
.app-shell .p3-panel .p3-sum__main:disabled { opacity: 1; }
.app-shell .p3-sum__main i { flex: none; display: grid; place-items: center; width: calc(var(--p)*42); height: calc(var(--p)*42); border-radius: var(--hd-round,50%); background: rgba(var(--q51),.32); color: var(--ink-2); transition: background .3s, color .3s; }
.app-shell .p3-sum__row--on .p3-sum__main i { background: #fff; color: rgb(var(--q11)); }
.app-shell .p3-sum__row--alert .p3-sum__main i { background: #ff6b6b; color: #fff; }
.app-shell .p3-sum__main span { min-width: 0; display: flex; flex-direction: column; }
.app-shell .p3-sum__main :is(b, small) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .p3-sum__main b { font-size: calc(var(--p)*15.5); font-weight: 600; }
.app-shell .p3-sum__main small { color: var(--ink-2); font-size: calc(var(--p)*13); }
.app-shell .p3-sum__row > div { flex: none; display: flex; gap: calc(var(--p)*6); }
.app-shell .p3-sum__act { display: grid; place-items: center; width: calc(var(--p)*44); height: calc(var(--p)*44); border-radius: var(--hd-round,50%); background: rgba(var(--q51),.32); transition: transform .2s var(--pop), background .2s; }
.app-shell .p3-sum__act:hover { background: rgba(var(--q44),.5); }
.app-shell .p3-sum__act:active { transform: scale(.88); }
.app-shell .p3-house .scene-section { margin: calc(var(--p)*18) 0 0; font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }

/* Home Assistant's own icons come in a fixed size; here they follow the chip they sit in, like HomeDeck's. */
.app-shell .p3 .p3-scroll :is(.device-tile__icon, .room-card__icon, .widget-card__icon, .fam-icon) > .hd-ha-icon { --ha-icon-display: block; --mdc-icon-size: calc(var(--u)*2.9) !important; width: calc(var(--u)*2.9) !important; height: calc(var(--u)*2.9) !important; display: flex !important; align-items: center; justify-content: center; line-height: 0; }
.app-shell .p3 .p3-scroll .fam-icon > .hd-ha-icon { --mdc-icon-size: calc(var(--u)*2.1) !important; width: calc(var(--u)*2.1) !important; height: calc(var(--u)*2.1) !important; }
.app-shell .p3-pins .hd-ha-icon { --ha-icon-display: block; display: flex !important; align-items: center; justify-content: center; line-height: 0; }
.app-shell .p3 .p3-scroll .hd-item--small .device-tile__icon > .hd-ha-icon { --mdc-icon-size: calc(var(--u)*2.5) !important; width: calc(var(--u)*2.5) !important; height: calc(var(--u)*2.5) !important; }
/* --p3-under: where the buttons at the top end (measured), so the drawing's own buttons start below them. */
.app-shell .p3-flat { position: absolute; inset: max(calc(var(--p)*150), var(--p3-under, 0px)) calc(var(--p)*360 + var(--wide, 0px)) calc(var(--p)*40) calc(var(--p)*90); overflow: auto; z-index: 2; --u: calc(var(--p)*6.4); font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }
.app-shell .p3-flat { display: flex; flex-direction: column; }
.app-shell .p3-flat--editing .fp-overlay { box-sizing: border-box; padding-left: calc(var(--p)*54); }
.app-shell .p3--compact .p3-flat--editing .fp-overlay { padding-left: calc(var(--p)*12); }
.app-shell .p3--phone .p3-flat--editing .fp-overlay { padding-left: calc(var(--p)*10); }
.app-shell .p3-flat > .fp { flex: 1 0 auto; height: auto; }
.app-shell .p3-flat .fp-stage { flex: 1 0 calc(var(--p)*300); min-height: 0; }
.app-shell .p3-scroll--plan { display: flex; flex-direction: column; }
.app-shell .p3-scroll--plan > .fp { flex: 1 1 auto; min-height: 0; height: auto; }
.app-shell .p3 .edit-hint { margin: 0 0 calc(var(--u)*1.6); }
.app-shell .p3-sheet .scene-strip { margin-bottom: calc(var(--u)*1.8); }
.app-shell .p3-note { display: flex; align-items: center; gap: calc(var(--p)*14); margin-bottom: calc(var(--p)*12); color: var(--ink-2); font: 500 calc(var(--p)*14)/1.3 var(--f-display); }
.app-shell .p3-note button { flex: none; padding: calc(var(--p)*9) calc(var(--p)*15); border-radius: var(--hd-pill,99px); background: rgba(var(--q44),.4); color: #fff; }

/* Help for who has not drawn the house yet. */
.app-shell :where(.p3-invite, .p3-failed) button { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.app-shell :where(.p3-invite p, .p3-failed p) { margin: 0; }
.app-shell .p3-invite { position: absolute; z-index: 4; left: calc(var(--p)*285); right: calc(var(--p)*530 + var(--wide, 0px)); bottom: calc(var(--p)*44); display: flex; align-items: center; gap: calc(var(--p)*14); width: fit-content; max-width: calc(var(--p)*560); margin: 0 auto; padding: calc(var(--p)*13) calc(var(--p)*12) calc(var(--p)*13) calc(var(--p)*18); border: 1px solid rgba(255,255,255,.2); border-radius: calc(var(--p)*22*var(--hd-r,1)); background: rgba(var(--q42),.92); box-shadow: 0 calc(var(--p)*14) calc(var(--p)*34) rgba(var(--q43),.45); color: #fff; font-size: calc(var(--p)*13.5); line-height: 1.3; }
.app-shell.hd-motion .p3-invite { animation: p3-invite .7s 1.2s var(--soft) backwards; }
@keyframes p3-invite { from { opacity: 0; transform: translateY(22px) scale(.96); } }
.app-shell .p3-invite > div { flex: 1; min-width: 0; }
.app-shell .p3-invite b { display: block; font-weight: 600; font-size: calc(var(--p)*15); }
.app-shell .p3-invite p { color: var(--ink-2); }
.app-shell .p3-invite .p3-invite__go { flex: none; max-width: 42%; min-height: calc(var(--p)*44); padding: calc(var(--p)*6) calc(var(--p)*17); border-radius: var(--hd-pill,99px); background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); font-weight: 600; transition: transform .2s, filter .2s; }
.app-shell .p3-invite .p3-invite__go:hover { filter: brightness(1.15); }
.app-shell .p3-invite .p3-invite__go:active { transform: scale(.95); }
.app-shell .p3-invite--render { max-width: calc(var(--p)*520); }
.app-shell .p3-invite--render b { display: flex; justify-content: space-between; gap: 1em; }
.app-shell .p3-invite--render em { font-style: normal; font-variant-numeric: tabular-nums; }
.app-shell .p3-invite--render p { margin-top: .2em; }
.app-shell .p3-invite__two { display: flex; flex-wrap: wrap; gap: calc(var(--p)*8); margin-top: calc(var(--p)*11); }
.app-shell .p3.p3 .p3-invite .p3-invite__two .p3-invite__go { max-width: none; }
.app-shell .p3.p3 .p3-invite--slow { padding-right: calc(var(--p)*18); }
.app-shell .p3-invite .p3-invite__soft { flex: none; min-height: calc(var(--p)*44); padding: calc(var(--p)*6) calc(var(--p)*17); border-radius: var(--hd-pill,99px); background: rgba(255,255,255,.14); font-weight: 600; transition: background .2s, transform .2s; }
.app-shell .p3-invite .p3-invite__soft:hover { background: rgba(255,255,255,.22); }
.app-shell .p3-invite .p3-invite__soft:active { transform: scale(.95); }
.app-shell .p3-invite__bar { display: block; width: calc(var(--p)*300); max-width: 100%; height: calc(var(--p)*6); margin: calc(var(--p)*9) 0; border-radius: 99px; background: rgba(255,255,255,.2); overflow: hidden; }
.app-shell .p3-invite__bar::after { content: ""; display: block; height: 100%; border-radius: inherit; background: #fff; transform-origin: 0 50%; transform: scaleX(var(--done,0)); transition: transform .5s linear; }
.app-shell .p3-invite .p3-invite__close { flex: none; display: grid; place-items: center; width: calc(var(--p)*36); height: calc(var(--p)*40); color: var(--ink-2); }
.app-shell :is(.p3-invite--step, .p3-note--guide) > b { flex: none; display: grid; place-items: center; width: calc(var(--p)*30); height: calc(var(--p)*30); border-radius: 50%; background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); color: #fff; font-size: calc(var(--p)*15); }
.app-shell .p3-note--guide { flex: none; padding: calc(var(--p)*10) calc(var(--p)*12); border-radius: calc(var(--p)*18*var(--hd-r,1)); background: rgba(var(--q42),.7); }
.app-shell .p3-note--guide p { flex: 1; margin: 0; }
.app-shell .p3-failed--empty { align-content: center; gap: calc(var(--p)*16); }
.app-shell .p3-failed--empty button { min-height: calc(var(--p)*44); padding: 0 calc(var(--p)*20); border-radius: var(--hd-pill,99px); background: rgba(var(--q44),.4); color: #fff; font-size: calc(var(--p)*15); pointer-events: auto; }
.app-shell .p3-editor .p3-sub { margin: calc(var(--p)*6) 0 calc(var(--p)*10); font-size: calc(var(--p)*15); text-align: left; }
.app-shell .p3-ask { flex: none; margin: 0 0 calc(var(--p)*14); padding: calc(var(--p)*13) calc(var(--p)*14) calc(var(--p)*1); border-radius: calc(var(--p)*18*var(--hd-r,1)); background: linear-gradient(140deg, rgba(var(--q46),.8), rgba(var(--q47),.85)); overflow: hidden; }
.app-shell .p3-ask b { display: block; margin-bottom: calc(var(--p)*9); font-size: calc(var(--p)*15); font-weight: 600; }
.app-shell .p3-ask .p3-chips { margin-inline: calc(var(--p)*-14); padding-inline: calc(var(--p)*14); }
.app-shell.hd-motion .p3-ask { animation: p3-fade .4s ease backwards; }

/* Changing the 3D house. */
.app-shell .p3-view--building canvas { cursor: default; }
.app-shell .p3-sides button { white-space: nowrap; }
.app-shell .p3-panel__undo:hover { transform: none; }
.app-shell .p3-panel__undo:disabled { opacity: .35; cursor: default; }
.app-shell .p3-pieces { position: absolute; left: 0; top: 0; z-index: 5; will-change: transform; }
.app-shell .p3-pieces > div { position: absolute; left: 0; bottom: 0; display: flex; gap: calc(var(--p)*4); padding: calc(var(--p)*5); border: 1px solid rgba(255,255,255,.2); border-radius: calc(var(--p)*16*var(--hd-r,1)); background: rgba(var(--q42),.94); box-shadow: 0 calc(var(--p)*10) calc(var(--p)*26) rgba(var(--q43),.5); transform: translateX(-50%); pointer-events: auto; }
.app-shell.hd-motion .p3-pieces > div { animation: p3-tools .35s var(--soft) backwards; }
@keyframes p3-tools { from { opacity: 0; transform: translateX(-50%) translateY(8px) scale(.9); } }
.app-shell .p3-pieces button { display: grid; place-items: center; width: calc(var(--p)*42); height: calc(var(--p)*42); border-radius: calc(var(--p)*11*var(--hd-r,1)); transition: background .2s, transform .2s; }
.app-shell .p3-pieces button:hover { background: rgba(var(--q44),.45); }
.app-shell .p3-pieces button:active { transform: scale(.88); }
.app-shell :where(.p3-pieces, .p3-editor) button { padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.app-shell .p3-editor { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.app-shell .p3-editor .p3-scroll { flex: 1; min-height: 0; }
.app-shell .p3-tabs--three { grid-template-columns: repeat(3, 1fr); gap: calc(var(--p)*8); margin: 0 0 calc(var(--p)*16); }
.app-shell .p3-tabs--three > i { width: calc((100% - var(--p)*16)/3); transform: translateX(calc(var(--at) * (100% + var(--p)*8))); }
.app-shell .p3-chips { flex: none; display: flex; gap: calc(var(--p)*7); margin: 0 calc(var(--p)*-21) calc(var(--p)*14); padding: 0 calc(var(--p)*21); overflow-x: auto; scrollbar-width: none; }
.app-shell .p3-chips::-webkit-scrollbar { display: none; }
.app-shell .p3-chips--wrap { flex-wrap: wrap; margin: 0 0 calc(var(--p)*20); padding: 0; overflow: visible; }
.app-shell .p3-chips button { flex: none; min-height: calc(var(--p)*36); padding: 0 calc(var(--p)*14); border-radius: var(--hd-pill,99px); background: rgba(var(--q45),.42); color: var(--ink-2); font-size: calc(var(--p)*14); white-space: nowrap; transition: background .25s, color .25s; }
.app-shell .p3-chips button[aria-pressed="true"] { background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); color: #fff; }
.app-shell .p3-find { flex: none; display: flex; align-items: center; gap: calc(var(--p)*6); width: calc(var(--p)*118); min-height: calc(var(--p)*36); padding: 0 calc(var(--p)*12); border-radius: var(--hd-pill,99px); background: rgba(var(--q45),.42); color: var(--ink-2); cursor: text; transition: width .3s var(--soft); }
.app-shell .p3-find:is(:focus-within, :has(input:not(:placeholder-shown))) { width: calc(var(--p)*190); color: #fff; }
.app-shell .p3-find input { flex: 1; min-width: 0; padding: 0; border: 0; outline: 0; background: none; color: inherit; font: inherit; font-size: calc(var(--p)*14); appearance: none; -webkit-appearance: none; }
.app-shell .p3--phone .p3-find input { font-size: 16px; }
.app-shell .p3-find input::placeholder { color: inherit; opacity: 1; }
.app-shell .p3-find input::-webkit-search-cancel-button { display: none; }
.app-shell .p3-library { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: calc(var(--p)*9); margin: 0; padding: 0; list-style: none; }
.app-shell .p3-library button { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: calc(var(--p)*2); width: 100%; height: 100%; padding: calc(var(--p)*6) calc(var(--p)*4) calc(var(--p)*9); border-radius: calc(var(--p)*16*var(--hd-r,1)); background: linear-gradient(140deg, rgba(var(--q46),.8), rgba(var(--q47),.85)); touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; transition: transform .25s var(--soft), filter .25s; }
.app-shell .p3-library button:hover { filter: brightness(1.18); }
.app-shell .p3-library button:hover img { transform: scale(1.07) translateY(-2%); }
.app-shell .p3-library button:active { transform: scale(.95); }
.app-shell .p3-library :is(img, i) { width: 84%; aspect-ratio: 1; object-fit: contain; pointer-events: none; transition: transform .35s var(--soft); }
.app-shell .p3-library span { font-size: calc(var(--p)*12.5); line-height: 1.15; text-align: center; color: var(--ink-2); overflow-wrap: anywhere; }
.app-shell.hd-motion .p3-library li { animation: p3-fade .4s calc(var(--i)*22ms) ease backwards; }
.app-shell .p3-ghost { position: absolute; z-index: 30; width: calc(var(--p)*112); height: calc(var(--p)*112); margin: calc(var(--p)*-66) 0 0 calc(var(--p)*-56); pointer-events: none; filter: drop-shadow(0 calc(var(--p)*12) calc(var(--p)*14) rgba(0,0,0,.4)); }
.app-shell .p3-tip { flex: none; margin: calc(var(--p)*12) 0 0; color: var(--ink-3); font-size: calc(var(--p)*13); line-height: 1.35; }
.app-shell .p3-editor .p3-scroll > .p3-tip { margin: 0 0 calc(var(--p)*16); }
.app-shell .p3-editor h3 { margin: 0 0 calc(var(--p)*14); font: 600 calc(var(--p)*18)/1.2 var(--f-display); }
.app-shell .p3-back { display: flex; align-items: center; gap: calc(var(--p)*6); min-height: calc(var(--p)*36); margin: 0 0 calc(var(--p)*6); color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-back i { display: grid; transform: rotate(90deg); }
.app-shell .p3-picture { display: block; width: calc(var(--p)*108); height: calc(var(--p)*108); margin: 0 auto; }
.app-shell .p3-edited h3 { text-align: center; }
.app-shell .p3-car { margin: 0 0 calc(var(--p)*14); }
.app-shell .p3-car__row { display: grid; gap: calc(var(--p)*5); margin: 0 0 calc(var(--p)*10); }
.app-shell .p3-car__row > span { color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-car__row .hdx-select { width: 100%; min-height: calc(var(--p)*44); padding: 0 calc(var(--p)*14); border: 0; border-radius: calc(var(--p)*12); background: rgba(var(--q50),.42); font-size: calc(var(--p)*15); }
.app-shell .p3-car__colors { display: flex; flex-wrap: wrap; gap: calc(var(--p)*9); margin: calc(var(--p)*12) 0 0; }
.app-shell .p3-car__colors button { width: calc(var(--p)*32); height: calc(var(--p)*32); padding: 0; border: 0; border-radius: 50%; cursor: pointer; }
.app-shell .p3-car__colors :is(button[aria-checked="true"], .hd-car-color[data-on]) { box-shadow: 0 0 0 calc(var(--p)*3) #fff; }
.app-shell .p3-car__colors .hd-car-color { width: calc(var(--p)*32); height: calc(var(--p)*32); }
.app-shell .p3-paints { margin: 0 0 calc(var(--p)*16); }
.app-shell .p3-paints .p3-chips { margin-bottom: calc(var(--p)*12); }
.app-shell .p3-paints .p3-chips button { display: inline-flex; align-items: center; gap: calc(var(--p)*7); padding: 0 calc(var(--p)*13) 0 calc(var(--p)*9); }
.app-shell .p3-paints .p3-chips i { width: calc(var(--p)*17); height: calc(var(--p)*17); border-radius: 50%; }
.app-shell .p3-paints .p3-chips i[data-none] { background: rgba(255,255,255,.16); }
.app-shell .p3-paints__colors { margin: 0; }
.app-shell .p3-paints__colors .p3-paints__none { width: auto; padding: 0 calc(var(--p)*13); border-radius: 99px; background: rgba(var(--q45),.6); color: var(--ink-2); font-size: calc(var(--p)*13); }
.app-shell .p3-paints__colors .p3-paints__none[aria-checked="true"] { box-shadow: none; background: rgba(255,255,255,.9); color: #26232f; }
.app-shell .p3-paints__colors .p3-paints__none:has(i) { display: inline-flex; align-items: center; gap: calc(var(--p)*7); padding-left: calc(var(--p)*8); }
.app-shell .p3-paints__none i { width: calc(var(--p)*17); height: calc(var(--p)*17); border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.14); }
.app-shell .p3-paints > .p3-sub:not(:first-child) { margin-top: calc(var(--p)*16); }
.app-shell .p3-finishes { display: flex; flex-wrap: wrap; gap: calc(var(--p)*8); }
.app-shell .p3-finishes button { display: inline-flex; align-items: center; gap: calc(var(--p)*8); min-height: calc(var(--p)*38); padding: 0 calc(var(--p)*13) 0 calc(var(--p)*7); border: 0; border-radius: 99px; background: rgba(var(--q45),.42); color: var(--ink-2); font-size: calc(var(--p)*13.5); cursor: pointer; }
.app-shell .p3-finishes button:first-child { padding-left: calc(var(--p)*13); }
.app-shell .p3-finishes button[aria-checked="true"] { background: rgba(255,255,255,.9); color: #26232f; }
.app-shell .p3-finishes i { width: calc(var(--p)*25); height: calc(var(--p)*25); border-radius: 50%; background-color: var(--hue, #c39a6b); }
.app-shell .p3-finishes i[data-of="wood"] { background-image: repeating-linear-gradient(96deg, rgba(40,20,0,.34) 0 1px, transparent 1px 4px, rgba(40,20,0,.16) 4px 6px, transparent 6px 9px); }
.app-shell .p3-finishes i[data-of="metal"] { background-image: linear-gradient(125deg, rgba(0,0,0,.3), rgba(255,255,255,.75) 38%, rgba(0,0,0,.22) 58%, rgba(255,255,255,.4)); }
.app-shell .p3-finishes i[data-of="fabric"] { background-image: repeating-linear-gradient(0deg, rgba(0,0,0,.2) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,.3) 0 1px, transparent 1px 3px); }
.app-shell .p3-finishes i[data-of="boucle"] { background-image: radial-gradient(circle at 30% 30%, rgba(255,255,255,.5) 0 25%, transparent 50%), radial-gradient(circle at 70% 70%, rgba(0,0,0,.24) 0 25%, transparent 50%); background-size: 6px 6px; }
.app-shell .p3-finishes i[data-of="leather"] { background-image: radial-gradient(circle at 34% 28%, rgba(255,255,255,.42), transparent 42%), radial-gradient(circle, rgba(0,0,0,.2) 0 1px, transparent 1.4px); background-size: auto, 4px 4px; }
.app-shell .p3-finishes i[data-of="stone"] { background-image: linear-gradient(118deg, transparent 32%, rgba(70,70,80,.42) 35%, transparent 40%, transparent 62%, rgba(70,70,80,.28) 65%, transparent 69%); }
.app-shell .p3-finishes i[data-of="glass"] { background-image: linear-gradient(125deg, rgba(255,255,255,.75), rgba(255,255,255,.15) 45%, rgba(255,255,255,.6) 50%, rgba(255,255,255,.2)); }
.app-shell .p3-finishes i[data-of="tile"] { background-image: linear-gradient(rgba(0,0,0,.28) 0 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.28) 0 1px, transparent 1px); background-size: 9px 9px; background-position: 4px 4px; }
.app-shell .p3-finishes i[data-of="concrete"] { background-image: radial-gradient(circle at 30% 35%, rgba(255,255,255,.28), transparent 45%), radial-gradient(circle at 72% 68%, rgba(0,0,0,.2), transparent 50%); }
.app-shell .p3-finishes i:is([data-of="carpet"], [data-of="grass"]) { background-image: radial-gradient(circle at 30% 30%, rgba(255,255,255,.34) 0 22%, transparent 40%), radial-gradient(circle at 75% 70%, rgba(0,0,0,.24) 0 22%, transparent 40%); background-size: 4px 4px; }
.app-shell .p3-finishes i[data-of="grass"] { background-color: #6f8f42; }
.app-shell .p3-finishes i[data-of="deck"] { background-image: repeating-linear-gradient(0deg, rgba(20,10,0,.55) 0 1px, transparent 1px 6px); }
.app-shell .p3-finishes i[data-of="rock"] { background-image: linear-gradient(115deg, transparent 46%, rgba(0,0,0,.4) 48% 52%, transparent 54%), linear-gradient(20deg, transparent 38%, rgba(0,0,0,.36) 40% 44%, transparent 46%); }
.app-shell .p3-finishes i[data-of="gloss"] { background-image: radial-gradient(circle at 33% 27%, #fff 0 9%, rgba(255,255,255,.35) 20%, transparent 46%); }
.app-shell .p3-palettes { display: flex; flex-wrap: wrap; gap: calc(var(--p)*8); margin: 0 0 calc(var(--p)*4); }
.app-shell .p3-palettes button { display: inline-flex; align-items: center; gap: calc(var(--p)*8); min-height: calc(var(--p)*40); padding: 0 calc(var(--p)*14) 0 calc(var(--p)*8); border: 0; border-radius: 99px; background: rgba(var(--q45),.42); color: var(--ink-2); font-size: calc(var(--p)*14); cursor: pointer; }
.app-shell .p3-palettes button[aria-pressed="true"] { background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); color: #fff; }
.app-shell .p3-palettes i { width: calc(var(--p)*26); height: calc(var(--p)*26); border-radius: 50%; background: conic-gradient(var(--a) 0 25%, var(--b) 0 50%, var(--c) 0 75%, var(--d) 0); }
.app-shell .p3-editor .p3-tabs--scope { margin: 0 0 calc(var(--p)*14); }
.app-shell .p3-slide { display: block; margin: 0 0 calc(var(--p)*13); }
.app-shell .p3-slide span { display: flex; justify-content: space-between; color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-slide b { color: #fff; font-weight: 600; font-variant-numeric: tabular-nums; }
.app-shell .p3-slide input { width: 100%; height: calc(var(--p)*30); margin: 0; appearance: none; -webkit-appearance: none; background: none; cursor: pointer; }
.app-shell .p3-slide input::-webkit-slider-runnable-track { height: calc(var(--p)*7); border-radius: 9px; background: linear-gradient(90deg, #fff var(--at), rgba(var(--q50),.7) var(--at)); }
.app-shell .p3-slide input::-webkit-slider-thumb { -webkit-appearance: none; width: calc(var(--p)*19); height: calc(var(--p)*19); margin-top: calc(var(--p)*-6); border-radius: 50%; background: #fff; }
.app-shell .p3-slide input::-moz-range-track { height: calc(var(--p)*7); border-radius: 9px; background: linear-gradient(90deg, #fff var(--at), rgba(var(--q50),.7) var(--at)); }
.app-shell .p3-slide input::-moz-range-thumb { width: calc(var(--p)*19); height: calc(var(--p)*19); border: 0; border-radius: 50%; background: #fff; }
.app-shell .p3-acts { display: flex; gap: calc(var(--p)*9); margin-top: calc(var(--p)*18); }
.app-shell .p3-acts--tall { flex-direction: column; }
.app-shell .p3-editor .p3-act { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--p)*5); width: 100%; min-height: calc(var(--p)*62); padding: calc(var(--p)*8); border-radius: calc(var(--p)*15*var(--hd-r,1)); background: rgba(var(--q45),.42); color: var(--ink-2); font-size: calc(var(--p)*13); transition: background .2s, color .2s; }
.app-shell .p3-editor :is(.p3-acts--tall .p3-act, .p3-scroll > .p3-act) { flex: none; flex-direction: row; min-height: calc(var(--p)*48); gap: calc(var(--p)*9); font-size: calc(var(--p)*14); }
.app-shell .p3-editor .p3-act:hover { background: rgba(var(--q44),.4); color: #fff; }
/* What stands in the place of a wall. */
.app-shell .p3-looks { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--p)*7); margin-bottom: calc(var(--p)*20); }
.app-shell .p3-looks button { display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: calc(var(--p)*5); min-width: 0; min-height: calc(var(--p)*78); padding: calc(var(--p)*10) calc(var(--p)*3) calc(var(--p)*6); border-radius: calc(var(--p)*15*var(--hd-r,1)); background: rgba(var(--q45),.42); color: var(--ink-2); font-size: calc(var(--p)*12); line-height: 1.15; text-align: center; transition: background .25s, color .25s; }
.app-shell .p3-looks button span { max-width: 100%; overflow-wrap: break-word; hyphens: auto; }
.app-shell .p3-looks button[aria-pressed="true"] { background: linear-gradient(100deg, rgb(var(--q13)), rgb(var(--q14))); color: #fff; }
.app-shell .p3-adds { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--p)*9); margin-bottom: calc(var(--p)*22); }
.app-shell .p3-adds button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--p)*8); min-height: calc(var(--p)*92); border-radius: calc(var(--p)*18*var(--hd-r,1)); background: linear-gradient(140deg, rgba(var(--q46),.8), rgba(var(--q47),.85)); font-size: calc(var(--p)*14); transition: filter .2s, transform .2s; }
.app-shell .p3-adds button:hover { filter: brightness(1.18); }
.app-shell .p3-adds button:active { transform: scale(.96); }

/* Another screen, in the place of the house and its panel: same stage, same clock above it. */
.app-shell .p3-sheet { position: absolute; z-index: 3; inset: calc(var(--p)*222) calc(var(--p)*174) calc(var(--p)*103) calc(var(--p)*228); display: flex; flex-direction: column; }
.app-shell .p3-sheet > .p3-scroll { -webkit-mask: linear-gradient(#000 calc(100% - var(--p)*36), transparent); mask: linear-gradient(#000 calc(100% - var(--p)*36), transparent); }
/* Room at the sides for what sticks out of the cards (their edit buttons, their glow). */
.app-shell .p3-sheet > .p3-scroll { margin-inline: calc(var(--p)*-16); padding-inline: calc(var(--p)*16); }
.app-shell .p3--phone.p3--sheet .p3-hello > :not(.p3-clock) { opacity: 0; visibility: hidden; }
.app-shell .p3-sheet--out { pointer-events: none; }
.app-shell .p3--sheet :is(.p3-view, .p3-flat, .p3-tools, .p3-corner, .p3-zoom, .p3-invite, .p3-failed, .p3-panel) { opacity: 0; visibility: hidden; pointer-events: none; }
.app-shell .p3--sheet .p3-view { transform: scale(.92) translateY(calc(var(--p)*24)); }
.app-shell .p3--sheet .p3-panel { transform: translateX(calc(var(--p)*140)); }
.app-shell.hd-motion .p3-view:not(.p3-view--away) { transition: opacity .45s .12s, transform .7s .08s var(--soft), visibility 0s; }
.app-shell.hd-motion .p3-panel { transition: opacity .45s .14s, transform .7s .1s var(--soft), visibility 0s; }
.app-shell.hd-motion :is(.p3-tools, .p3-corner, .p3-zoom, .p3-invite) { transition: opacity .4s .2s, visibility 0s; }
.app-shell.hd-motion .p3--sheet.p3 :is(.p3-view, .p3-panel) { transition: opacity .28s, transform .4s ease-in, visibility 0s .4s; }
.app-shell.hd-motion .p3--sheet :is(.p3-tools, .p3-corner, .p3-zoom, .p3-invite) { transition: opacity .2s, visibility 0s .2s; }
.app-shell .p3-sheet__bar { position: absolute; z-index: 2; right: 0; top: calc(var(--p)*2); display: flex; align-items: center; gap: calc(var(--p)*12); }
.app-shell .p3-sheet__bar .p3-round { display: grid; place-items: center; width: calc(var(--p)*44); height: calc(var(--p)*44); border-radius: 50%; background: rgba(var(--q41),.75); }
.app-shell .p3-sheet__head { min-height: calc(var(--p)*48); margin-bottom: calc(var(--p)*18); padding-right: calc(var(--p)*260); }
.app-shell .p3-sheet__head h2 { font: 600 calc(var(--p)*28)/1.2 var(--f-display); }
.app-shell .p3-sheet__head p { color: var(--ink-2); font-size: calc(var(--p)*14); }
.app-shell .p3-sheet .p3-scroll { --u: var(--card-u); padding-bottom: calc(var(--p)*26); font: 400 calc(var(--u)*2.1)/1.3 var(--f-body); }
.app-shell .p3-sheet .p3-scroll--plan { padding-top: calc(var(--p)*52); }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-sheet { animation: p3-sheet .6s .18s var(--soft) backwards; }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-sheet--out { animation: p3-sheet-out .3s ease-in forwards; }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3 > .p3-menu { animation: p3-unfold .3s var(--soft); }
@keyframes p3-sheet { from { opacity: 0; transform: translateY(calc(var(--p)*46)) scale(.98); } }
@keyframes p3-sheet-out { to { opacity: 0; transform: translateY(calc(var(--p)*30)) scale(.98); } }

/* ---------- smaller screens keep the drawing and lose its margins ---------- */
.app-shell .p3--compact .p3-stage { inset: calc(var(--p)*16) calc(var(--p)*16) calc(var(--p)*16) calc(var(--p)*62); border-radius: calc(var(--p)*44*var(--hd-r,1)); }
.app-shell .p3--compact .p3-rail { left: calc(var(--p)*16); top: calc(var(--p)*96); bottom: calc(var(--p)*96); width: calc(var(--p)*92); padding: calc(var(--p)*28) 0; }
.app-shell .p3--compact .p3-rail__list { gap: calc(var(--p)*22); margin-top: calc(var(--p)*36); }
.app-shell .p3--compact .p3-rail__mark { transform: translateY(calc(var(--at) * var(--p) * 68)); }
.app-shell .p3--compact .p3-rail__mark::before { left: calc(var(--p)*-22); }
.app-shell .p3--compact .p3-hello { left: calc(var(--p)*84); top: calc(var(--p)*28); }
.app-shell .p3--compact .p3-tools { margin-top: calc(var(--p)*12); }
.app-shell .p3--compact .p3-sky { right: calc(var(--p)*34); top: calc(var(--p)*28); }
.app-shell .p3--compact .p3-panel { right: calc(var(--p)*34); top: calc(var(--p)*110); bottom: calc(var(--p)*34); width: calc(var(--p)*370 + var(--wide, 0px)); padding-top: calc(var(--p)*26); }
.app-shell .p3--compact .p3-panel__body { margin-top: calc(var(--p)*18); }
.app-shell .p3--compact .p3-corner { left: calc(var(--p)*84); bottom: calc(var(--p)*28); }
.app-shell .p3--compact .p3-zoom { right: calc(var(--p)*412 + var(--wide, 0px)); bottom: calc(var(--p)*30); }
.app-shell .p3--compact .p3-flat { inset: max(calc(var(--p)*154), var(--p3-under, 0px)) calc(var(--p)*406 + var(--wide, 0px)) calc(var(--p)*24) calc(var(--p)*72); }
.app-shell .p3--compact .p3-sheet { inset: calc(var(--p)*118) calc(var(--p)*50) calc(var(--p)*16) calc(var(--p)*146); }
.app-shell .p3--compact .p3-menu--pages { left: calc(var(--p)*118); top: calc(var(--p)*110); max-height: calc(100% - var(--p)*150); }

.app-shell .p3--short .p3-rail { top: calc(var(--p)*84); bottom: calc(var(--p)*30); padding: calc(var(--p)*16) 0; }
.app-shell .p3--short .p3-sky { top: calc(var(--p)*20); }
.app-shell .p3--short .p3-rail__list { margin-top: calc(var(--p)*14); gap: calc(var(--p)*18); }
.app-shell .p3--short .p3-rail__mark { transform: translateY(calc(var(--at) * var(--p) * 64)); }
.app-shell .p3--short .p3-tools { margin-top: calc(var(--p)*6); }
.app-shell .p3--short .p3-panel { top: calc(var(--p)*86); bottom: calc(var(--p)*26); padding-top: calc(var(--p)*16); }
.app-shell .p3--short .p3-lines { margin-top: calc(var(--p)*8); }
.app-shell .p3--short .p3-panel__body { margin-top: calc(var(--p)*10); }
.app-shell .p3--short .p3-tabs { margin-bottom: calc(var(--p)*10); }
.app-shell .p3--short .p3-card { gap: calc(var(--p)*9); padding: calc(var(--p)*14) calc(var(--p)*24) calc(var(--p)*12); }
.app-shell .p3--short .p3-dial { width: calc(var(--p)*168); height: calc(var(--p)*168); }
.app-shell .p3--short .p3-card--tall .p3-dial { width: calc(var(--p)*150); height: calc(var(--p)*150); }
.app-shell .p3--short .p3-dial__core--text { gap: 0; }
.app-shell .p3--short .p3-dial__core--text b { font-size: calc(var(--p)*34); }
.app-shell .p3--short .p3-dial__core--band b { font-size: calc(var(--p)*25); }
.app-shell .p3--short .p3-window { height: calc(var(--p)*170); }
.app-shell .p3--short .p3-range { --u: calc(var(--p)*4.6); }

/* ---------- its drawing in the layout picker ---------- */
:is(.app-shell, .onboarding-screen) :is(.lp-thumb--plan3d, .lp-thumb--stage) { padding: 0; background: linear-gradient(140deg, #a596fa, #cfcdfc 50%, #ee9fd6); }
/* In the lists of Settings the drawing sits beside the arrow, which has a size and a turn of its own. */
:is(.app-shell, .onboarding-screen) .lp-thumb:is(.lp-thumb--plan3d, .lp-thumb--stage) svg { display: block; flex: none; width: 100% !important; height: 100% !important; margin: 0; transform: none !important; rotate: none; opacity: 1; }

/* ---------- phone: the panel comes up from below ---------- */
.app-shell .p3--phone .p3-stage { inset: 0; border-radius: 0; box-shadow: none; }
.app-shell .p3--phone .p3-hello { left: calc(var(--p)*20); top: calc(var(--p)*22 + env(safe-area-inset-top)); }
.app-shell .p3--phone .p3-hello h1 { font-size: calc(var(--p)*27); }
.app-shell .p3--phone .p3-hello button, .app-shell .p3--phone .p3-corner, .app-shell .p3--phone .p3-zoom { display: none; }
.app-shell .p3--phone .p3-sky { right: calc(var(--p)*20); top: calc(var(--p)*30 + env(safe-area-inset-top)); gap: calc(var(--p)*8); font-size: calc(var(--p)*13); }
.app-shell .p3--phone .p3-sky b:last-child, .app-shell .p3--phone .p3-sky i { display: none; }
.app-shell .p3--phone .p3-rail { left: 50%; top: auto; bottom: calc(46% + var(--p)*12); width: auto; padding: calc(var(--p)*6); border-radius: var(--hd-pill,99px); transform: translateX(-50%); }
.app-shell .p3--phone .p3-rail__list { flex-direction: row; gap: calc(var(--p)*8); margin: 0; }
.app-shell .p3--phone .p3-rail__mark { border-radius: var(--hd-pill,99px); transform: translateX(calc(var(--at) * var(--p) * 54)); }
.app-shell .p3--phone .p3-rail__mark::before { display: none; }
.app-shell .p3--phone .p3-panel { left: 0; right: 0; top: auto; bottom: 0; width: auto; height: 46%; padding: calc(var(--p)*18) calc(var(--p)*14) calc(var(--p)*12 + env(safe-area-inset-bottom)); border-radius: calc(var(--p)*32*var(--hd-r,1)) calc(var(--p)*32*var(--hd-r,1)) 0 0; border-width: 1px 0 0; }
.app-shell .p3--phone .p3-panel__power { display: none; }
.app-shell .p3--phone .p3-panel__body { margin-top: calc(var(--p)*12); }
.app-shell .p3--phone .p3-tabs { margin-bottom: calc(var(--p)*10); }
.app-shell .p3--phone .p3-card { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: calc(var(--p)*8) calc(var(--p)*22); align-content: center; padding: calc(var(--p)*12) calc(var(--p)*18); }
.app-shell .p3--phone .p3-card > .p3-dial { grid-row: 1 / span 3; align-self: center; width: calc(var(--p)*150); height: calc(var(--p)*150); }
.app-shell .p3--phone .p3-dial .p3-dial__core:not(.p3-dial__core--text) svg { width: 42%; height: 42%; }
.app-shell .p3--phone .p3-dial__core--text b { font-size: calc(var(--p)*36); }
.app-shell .p3--phone .p3-card > .p3-dots { align-self: end; margin-bottom: calc(var(--p)*10); }
.app-shell .p3--phone .p3-card > .p3-bar { align-self: start; }
.app-shell .p3--phone .p3-card--tall > :not(.p3-dial) { align-self: center; }
.app-shell .p3--phone .p3-dots { width: auto; }
.app-shell .p3--phone .p3-bar { gap: calc(var(--p)*7); }
.app-shell .p3--phone .p3-bar span { width: calc(var(--p)*26); height: calc(var(--p)*26); }
.app-shell .p3--phone .p3-steps { justify-content: center; gap: calc(var(--p)*14); }
.app-shell .p3--phone .p3-steps button { width: calc(var(--p)*42); height: calc(var(--p)*42); }
.app-shell .p3--phone .p3-steps .p3-steps__main { width: calc(var(--p)*50); height: calc(var(--p)*50); }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3--phone.p3 > .p3-rail { animation: p3-fade .8s .6s ease backwards; }
.app-shell:is(.view-plan3d, .view-stage).hd-motion > .screen.p3--phone.p3 > .p3-panel { animation: p3-from-below .9s .4s var(--soft) backwards; }
@keyframes p3-from-below { from { transform: translateY(100%); } }
.app-shell .p3--phone .p3-hello { right: calc(var(--p)*20); }
.app-shell .p3--phone .p3-hello h1 { max-width: calc(var(--p)*190); }
.app-shell .p3--phone .p3-tools { margin-top: calc(var(--p)*16); gap: calc(var(--p)*8); }
.app-shell .p3--phone .p3-hello .p3-tools button { display: flex; }
.app-shell .p3--phone .p3-hello .p3-edit { padding: calc(var(--p)*6); gap: calc(var(--p)*8); }
.app-shell .p3--phone .p3-hello .p3-edit:not(.p3-edit--on) { font-size: 0; gap: 0; }
.app-shell .p3--phone .p3-sky { --u: calc(var(--p)*5); right: calc(var(--p)*14); top: calc(var(--p)*22 + env(safe-area-inset-top)); }
.app-shell .p3--phone .p3-sky .weather-chip small { display: none; }
.app-shell .p3--phone .p3-rail { display: flex; flex-direction: row; gap: calc(var(--p)*8); height: auto; }
.app-shell .p3--phone .p3-rail__menu { display: grid; width: calc(var(--p)*44); height: calc(var(--p)*44); color: rgba(255,255,255,.75); }
.app-shell .p3--phone .p3-rail__menu svg, .app-shell .p3--phone .p3-rail__list button svg { width: calc(var(--p)*25); height: calc(var(--p)*25); }
.app-shell .p3--phone .p3-menu { max-height: calc(var(--p)*280); }
.app-shell .p3--phone .p3-menu--pages { left: calc(var(--p)*16); right: calc(var(--p)*16); top: auto; bottom: calc(46% + var(--p)*78); width: auto; max-height: calc(54% - var(--p)*100); transform-origin: 20% 100%; }
.app-shell .p3--phone .p3-lines { margin-top: calc(var(--p)*6); min-height: 0; }
.app-shell .p3--phone .p3-lines .p3-panel__power { display: flex; gap: calc(var(--p)*6); }
.app-shell .p3--phone .p3-lines svg { width: calc(var(--p)*18); height: calc(var(--p)*18); }
.app-shell .p3--phone .p3-lines span { flex-direction: row; gap: calc(var(--p)*6); }
.app-shell .p3--phone .p3-card--tall { grid-template-rows: auto minmax(0, 1fr) auto; }
.app-shell .p3--phone .p3-card--tall > .p3-head { grid-column: 1 / -1; grid-row: 1; }
.app-shell .p3--phone .p3-card--tall > :is(.p3-dial, .p3-window) { grid-column: 1; grid-row: 2 / span 2; align-self: center; }
.app-shell .p3--phone .p3-card--tall > .p3-dial { width: calc(var(--p)*136); height: calc(var(--p)*136); }
.app-shell .p3--phone .p3-card--tall > .p3-dial .p3-dial__core--band b { font-size: calc(var(--p)*24); }
.app-shell .p3--phone .p3-card--tall > .p3-window { width: calc(var(--p)*136); height: calc(var(--p)*136); }
.app-shell .p3--phone .p3-card--tall > :is(.p3-steps, .p3-range) { grid-column: 2; grid-row: 2; align-self: center; }
.app-shell .p3--phone .p3-card--tall > .p3-bar { grid-column: 2; grid-row: 3; }
.app-shell .p3--phone .p3-card--tall > .p3-steps:last-child, .app-shell .p3--phone .p3-card--tall > .p3-range:last-child { grid-row: 2 / span 2; }
.app-shell .p3--phone .p3-library { display: flex; gap: calc(var(--p)*8); width: max-content; padding-bottom: calc(var(--p)*4); }
.app-shell .p3--phone .p3-library li { width: calc(var(--p)*96); }
.app-shell .p3--phone .p3-library button { touch-action: pan-x; }
.app-shell .p3--phone .p3-editor .p3-scroll:has(> .p3-library) { flex: none; overflow: auto hidden; scrollbar-width: none; }
.app-shell .p3--phone .p3-tabs--three { margin-bottom: calc(var(--p)*11); }
.app-shell .p3--phone .p3-chips { margin-bottom: calc(var(--p)*10); }
.app-shell .p3--phone .p3-picture { display: none; }
.app-shell .p3--phone .p3-edited { display: grid; grid-template-columns: auto 1fr; align-content: start; column-gap: calc(var(--p)*12); }
.app-shell .p3--phone .p3-edited h3 { align-self: center; margin: 0; text-align: right; }
.app-shell .p3--phone .p3-edited .p3-paints > .p3-sub { margin: 0 0 calc(var(--p)*9); text-align: left; }
.app-shell .p3--phone .p3-edited .p3-paints > .p3-sub:not(:first-child) { margin-top: calc(var(--p)*15); }
/* The editor scrolls inside the panel, however long it is. */
.app-shell .p3--phone .p3-panel__body:has(> .p3-editor) { flex: 1 1 0; }
.app-shell .p3--phone .p3-edited :is(.p3-slide, .p3-acts, .p3-car, .p3-paints, .p3-sub) { grid-column: 1 / -1; margin: 0 0 calc(var(--p)*5); }
.app-shell .p3--phone .p3-pieces, .app-shell .p3--short.screen--editing .p3-corner { display: none; }
.app-shell .p3--phone .p3-edited .p3-acts { order: 1; margin: calc(var(--p)*6) 0 calc(var(--p)*12); }
.app-shell .p3--phone .p3-edited .p3-slide { order: 2; }
.app-shell .p3--phone .p3-editor .p3-acts:not(.p3-acts--tall) .p3-act { flex-direction: row; min-height: calc(var(--p)*44); }
.app-shell .p3--phone .p3-adds { grid-template-columns: repeat(3, 1fr); }
.app-shell .p3--phone .p3-adds button { min-height: calc(var(--p)*74); font-size: calc(var(--p)*13); }
.app-shell .p3--phone .p3-hello .p3-sides button { min-height: calc(var(--p)*34); padding: 0 calc(var(--p)*10); }
.app-shell .p3--compact .p3-invite { left: calc(var(--p)*206); right: calc(var(--p)*510 + var(--wide, 0px)); bottom: calc(var(--p)*22); max-width: calc(var(--p)*480); }
.app-shell .p3--phone .p3-invite { left: calc(var(--p)*14); right: calc(var(--p)*14); top: max(calc(var(--p)*72), var(--p3-under, 0px)); bottom: auto; width: auto; max-width: none; gap: calc(var(--p)*9); padding: calc(var(--p)*10) calc(var(--p)*6) calc(var(--p)*10) calc(var(--p)*14); font-size: calc(var(--p)*12.5); }
.app-shell .p3--phone .p3-invite .p3-invite__go { max-width: 36%; padding-inline: calc(var(--p)*13); }
/* With floors, their buttons keep their place and the invitation gets shorter. */
.app-shell .p3--phone.p3--floors .p3-invite { padding-block: calc(var(--p)*4); }
.app-shell .p3--phone.p3--floors .p3-invite:not(.p3-invite--step, .p3-invite--slow) p, .app-shell .p3--phone.p3--floors .p3-invite--step { display: none; }
.app-shell .p3--phone.p3--floors .p3-invite .p3-invite__go { max-width: 50%; min-height: calc(var(--p)*40); }
/* A phone gives the whole screen to the drawing, until the house is drawn. */
.app-shell .p3--phone.p3--drawing .p3-panel { display: none; }
.app-shell .p3--phone.p3--drawing .p3-flat { inset: max(calc(var(--p)*132), var(--p3-under, 0px)) calc(var(--p)*10) calc(var(--p)*12 + env(safe-area-inset-bottom)); }
.app-shell .p3--phone .p3-note--guide { font-size: calc(var(--p)*12.5); gap: calc(var(--p)*9); }
.app-shell .p3--phone .p3-flat { inset: max(calc(var(--p)*142), var(--p3-under, 0px)) calc(var(--p)*10) calc(46% + var(--p)*10) calc(var(--p)*10); }
.app-shell .p3--phone .p3-flat .fp-stage { flex-basis: calc(var(--p)*190); }
/* The simple plan as the home of this layout: its buttons have a row of their own, and on a phone it ends over the menu. */
.app-shell .p3:not(.p3--embed) .p3-flat:not(.p3-flat--editing) .fp-overlay { position: relative; flex: none; }
.app-shell .p3--phone:not(.p3--embed) .p3-flat:not(.p3-flat--editing) { bottom: calc(46% + var(--p)*82); }
.app-shell .p3--phone:not(.p3--embed) .p3-flat:not(.p3-flat--editing) .fp { gap: calc(var(--p)*8); }
.app-shell .p3--phone:not(.p3--embed) .p3-flat:not(.p3-flat--editing) .fp-stage { flex-basis: calc(var(--p)*150); }
.app-shell .p3--phone.screen--editing .p3-rail { display: none; }
.app-shell .p3--phone .p3-sheet { inset: calc(var(--p)*84 + env(safe-area-inset-top)) calc(var(--p)*16) 0; z-index: 5; }
.app-shell .p3--phone.p3--sheet .p3-panel { transform: translateY(100%); }
.app-shell .p3--phone .p3-sheet .p3-scroll { padding-bottom: calc(var(--p)*90); }
.app-shell .p3--phone .p3-sheet .p3-grid { grid-template-columns: repeat(auto-fill, minmax(min(calc(50% - var(--u)*.9), calc(var(--u)*20)), 1fr)); }
.app-shell .p3--phone .p3-sheet__head { padding-right: calc(var(--p)*130); }
.app-shell .p3--phone .p3-sheet__bar .p3-edit:not(.p3-edit--on) { font-size: 0; gap: 0; padding: calc(var(--p)*6); }
.app-shell .p3--phone.p3--sheet .p3-rail { z-index: 6; bottom: calc(var(--p)*14 + env(safe-area-inset-bottom)); background: rgba(var(--q37),.94); }
.app-shell .p3--phone.p3--sheet .p3-menu--pages { bottom: calc(var(--p)*84); max-height: 70%; z-index: 7; }
/* Only while a screen opens or closes: the house is placed by where the bar is, so the bar can't be on its way at the start. */
.app-shell.hd-motion .p3--phone.p3--sheet .p3-rail { transition: bottom .5s var(--soft); }
.app-shell.hd-motion .p3--phone .p3-sheet--out ~ .p3-rail { transition: bottom .4s var(--soft); }
.app-shell .p3--phone .p3-card:not(.p3-card--tall) > .p3-dial { grid-row: 1 / span 2; }
.app-shell .p3--phone .p3-sky .weather-chip svg { display: block; }
.app-shell .p3--phone .p3-clock { gap: calc(var(--p)*8); }
.app-shell .p3--phone .p3-hello .hd-agenda__button { display: grid; width: calc(var(--p)*34); height: calc(var(--p)*34); }
.app-shell .p3--phone .p3-hello .home-status { min-height: calc(var(--p)*44); padding-left: calc(var(--p)*12); }
.app-shell .p3--phone .p3-hello .home-status h1 { max-width: calc(var(--p)*190); font-size: calc(var(--p)*13); }
.app-shell .p3--phone .p3-tools .hd-agenda { order: 1; flex: none; }
.app-shell .p3--phone .p3-hello .p3-tools .hd-agenda__button { display: grid; width: calc(var(--p)*42); height: calc(var(--p)*42); }
.app-shell .p3--phone .p3-tools .hd-agenda ~ .home-status { flex: 1 1 calc(var(--p)*176); flex-wrap: nowrap; justify-content: space-between; }
.app-shell .p3--phone .p3-tools .hd-agenda ~ .home-status > div:first-child { flex: 1; min-width: 0; }
.app-shell .p3--phone .p3-tools .hd-agenda ~ .home-status h1 { font-size: calc(var(--p)*12.5); line-height: 1.2; white-space: normal; }
.app-shell .p3--phone .p3-hello .global-actions > button { display: flex; width: calc(var(--p)*34); height: calc(var(--p)*34); }
.app-shell .p3--phone .p3-hello .hd-notices { margin-top: calc(var(--p)*10); }
.app-shell .p3--phone .p3-hello .hd-notice { display: inline-flex; }
.app-shell .p3--phone .p3-rail__list { gap: calc(var(--p)*3); }
.app-shell .p3--phone .p3-rail__mark { transform: translateX(calc(var(--at) * var(--p) * 49)); }
.app-shell .p3--phone .p3-rail { gap: calc(var(--p)*4); }
.app-shell .p3--phone .p3-rail__foot { margin: 0; }
.app-shell .p3--phone .p3-rail__home { width: calc(var(--p)*44); height: calc(var(--p)*44); border-radius: var(--hd-pill,99px); background: none; color: rgba(255,255,255,.75); }
.app-shell .p3--phone .p3-rail__home svg { width: calc(var(--p)*25); height: calc(var(--p)*25); }

/* A pressed button answers by itself, without the light box the other layouts draw over it: most here have no shape. */
.app-shell .p3 :is(.p3-panel, .p3-hello, .p3-sheet__bar, .p3-corner, .p3-zoom, .p3-menu, .p3-pins, .p3-invite, .p3-rail) button { -webkit-tap-highlight-color: transparent; }
.app-shell .p3 :is(.p3-panel, .p3-hello, .p3-sheet__bar, .p3-corner, .p3-zoom, .p3-menu, .p3-pins, .p3-invite, .p3-rail) button:active:not(:disabled) { box-shadow: none; opacity: .72; }

/* ---------- the house alone, as the floor plan page of any layout ---------- */
.app-shell .fp-shows { display: flex; gap: calc(var(--u)*.8); --p: calc(var(--u)*.14); }
.app-shell .fp-shows .hd-pill svg { flex: none; }
.app-shell.view-kids .screen .fp-shows .hd-pill.hd-pill--on { background: #ffd43b; }
.app-shell .fp-shows .hd-pill { padding-inline: calc(var(--u)*1.5); }
.app-shell .fp--house .fp-bar { justify-content: flex-start; position: relative; z-index: 2; }
.app-shell .p3.p3--embed { flex: 1 1 auto; height: auto; min-height: calc(var(--u)*30); background: none; overflow: visible; color: #fff; font: 500 calc(var(--p)*16)/1.3 var(--f-display);
  --soft: cubic-bezier(.2,.8,.2,1); --pop: cubic-bezier(.3,1.5,.5,1); --ink-2: rgba(255,255,255,.62); --ink-3: rgba(255,255,255,.5); }
.app-shell .p3.p3--embed .p3-stage { inset: calc(var(--bt,0px)*-1) calc(var(--br,0px)*-1) calc(var(--bb,0px)*-1) calc(var(--bl,0px)*-1); border-radius: var(--round,0); background: none; box-shadow: none; overflow: hidden; }
/* The page of a layout that puts away its own house (Stage) must not put this one away, nor its touches. */
.app-shell .p3.p3--embed .p3-view { pointer-events: auto; }
.app-shell .p3.p3--embed .p3-view:not(.p3-view--away), .app-shell .p3.p3--embed :is(.p3-zoom, .p3-flat, .p3-panel, .p3-invite, .p3-failed) { opacity: 1; visibility: visible; }
.app-shell .p3.p3--embed .p3-zoom { display: flex; left: auto; right: calc(var(--br,0px) + var(--p)*16); top: calc(var(--bt,0px) + var(--p)*8); bottom: auto; gap: calc(var(--p)*20); pointer-events: auto; }
.app-shell .p3.p3--embed .p3-flat { inset: 0; --u: inherit; pointer-events: auto; }
.app-shell .p3.p3--embed .p3-flat--editing .fp-overlay { padding-left: 0; }
.app-shell .p3.p3--embed .p3-panel { display: flex; left: auto; right: 0; top: 0; bottom: 0; width: calc(var(--p)*350); height: auto; pointer-events: auto; transform: none; }
.app-shell .p3.p3--embed .p3-invite { left: calc(var(--bl,0px) + var(--p)*16); right: calc(var(--br,0px) + var(--p)*16); top: auto; bottom: calc(var(--bb,0px) + var(--p)*16); width: fit-content; max-width: calc(var(--p)*520); pointer-events: auto; }
.app-shell .p3.p3--embed.p3--building .p3-zoom { right: calc(var(--br,0px) + var(--p)*366); }
.app-shell .p3.p3--embed.p3--building .p3-invite { right: calc(var(--br,0px) + var(--p)*366); }
.app-shell .p3.p3--embed.p3--phone { min-height: calc(var(--u)*46); }
.app-shell .p3.p3--embed.p3--phone.p3--building { min-height: 0; }
.app-shell .p3.p3--embed.p3--phone.p3--building .p3-panel { height: 54%; }
.app-shell .p3.p3--embed.p3--phone .p3-panel { left: 0; top: auto; width: auto; height: 48%; }
.app-shell .p3.p3--embed.p3--phone.p3--building .p3-zoom { right: calc(var(--br,0px) + var(--p)*16); }
.app-shell .p3.p3--embed.p3--phone.p3--building .p3-invite { right: calc(var(--br,0px) + var(--p)*16); bottom: calc(54% + var(--p)*12); }
/* The buttons lie over the house, which takes the whole screen, under the header too (theme-world.ts). */
.app-shell .fp.fp--over > .fp-bar { position: absolute; top: 0; left: 0; z-index: 2; pointer-events: none; }
.app-shell .fp--over > .fp-bar > * { pointer-events: auto; }
.app-shell .p3.p3--embed .p3-view { transform: none; }
/* In Stage the house has the whole stage, and the buttons the line of the close button. */
.app-shell .p3-sheet--plan > .p3-scroll.p3-scroll--plan { padding-top: 0; padding-bottom: 0; overflow: visible; -webkit-mask: none; mask: none; }
.app-shell .p3-sheet--plan .p3--embed.p3--phone:not(.p3--building) .p3-zoom { top: calc(var(--bt,0px) + var(--p)*62); right: calc(var(--br,0px) + var(--p)*10); }
.app-shell .p3-sheet--plan .p3.p3--embed.p3--compact .p3-panel { bottom: calc(var(--p)*18); }
.app-shell .p3-sheet--plan .p3-scroll--plan > .fp > .fp-bar { min-height: calc(var(--p)*48); }
/* The page's own buttons stay on top, and what the plan puts on their line leaves them room (on a phone, a line). */
.app-shell .p3-sheet--plan > .p3-sheet__bar { z-index: 6; }
.app-shell .p3-sheet--plan .p3-scroll--plan > .fp:not(.fp--over) > .fp-bar { padding-right: calc(var(--p)*230); }
.app-shell .p3--phone .p3-sheet--plan .p3-scroll--plan > .fp:not(.fp--over) > .fp-bar { padding-right: 0; }
.app-shell .p3--phone .p3-sheet--plan .p3-scroll--plan > .fp:not(.fp--over) { margin-top: calc(var(--p)*52); }
.app-shell .p3--phone.p3--sheet .p3-sheet--plan .p3.p3--embed .p3-panel { inset: auto 0 calc(var(--p)*86 + env(safe-area-inset-bottom)); height: 46%; transform: none; opacity: 1; visibility: visible; pointer-events: auto; }
.app-shell .p3-sheet--plan .p3--embed.p3--compact:not(.p3--building) .p3-zoom { top: auto; bottom: calc(var(--bb,0px) + var(--p)*16); }
.app-shell.hd-motion .p3.p3--embed .p3-panel { animation: p3-from-right .6s var(--soft) backwards; }
.app-shell.hd-motion .p3.p3--embed.p3--phone .p3-panel { animation-name: p3-from-below; }
`;
