// The family cards (components/FamilyCards.tsx): points, tasks and calendar. They use the theme's own
// colors (--on for the highlight, --ink for text), so they fit every background and style.
export const themeFamily = `
.app-shell .fam { position: relative; overflow: hidden; gap: calc(var(--u)*1); cursor: pointer; text-align: left; font: inherit; color: var(--ink, #f4f1f8); isolation: isolate; }
.app-shell button.fam { width: 100%; }
.app-shell .fam-head { display: flex; align-items: center; gap: calc(var(--u)*.9); min-width: 0; }
.app-shell .fam-head strong { flex: 1; min-width: 0; font: 600 calc(var(--u)*2)/1.2 var(--f-display); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .fam-head em { flex: none; font-style: normal; font-size: calc(var(--u)*1.5); font-weight: 700; color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .fam-head__name { flex: 1; min-width: 0; padding: 0; border: 0; background: none; color: inherit; text-align: left; cursor: pointer; display: flex; }
.app-shell .fam-icon { flex: none; width: calc(var(--u)*3.6); height: calc(var(--u)*3.6); display: grid; place-items: center; border-radius: calc(var(--u)*1.2); background: color-mix(in srgb, var(--on, #ffc94d) 22%, transparent); color: var(--on, #ffc94d); }

/* In the details sheet its own header already names the card: only the count stays. */
.app-shell .hd-detail .fam-head :is(.fam-icon, strong, .fam-head__name) { display: none; }
.app-shell .hd-detail .fam-head { justify-content: flex-end; }

/* rings */
.app-shell .fam-ring { position: relative; flex: none; width: calc(var(--u)*11); height: calc(var(--u)*11); }
.app-shell .fam-ring--small { width: calc(var(--u)*7.6); height: calc(var(--u)*7.6); }
.app-shell .fam-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
.app-shell .fam-ring__track { fill: none; stroke: color-mix(in srgb, var(--ink, #fff) 12%, transparent); stroke-width: 9; }
.app-shell .fam-ring__bar { fill: none; stroke: var(--on, #ffc94d); stroke-width: 9; stroke-linecap: round; transition: stroke-dashoffset .9s cubic-bezier(.2,.85,.25,1); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--on, #ffc94d) 60%, transparent)); }
.app-shell .fam-ring__value { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; }
.app-shell .fam-ring__value b { font: 800 calc(var(--u)*3.6)/1 var(--f-display); letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.app-shell .fam-ring--small .fam-ring__value b { font-size: calc(var(--u)*2.8); }
.app-shell .fam-ring__value small { margin-top: 2px; font-size: calc(var(--u)*1.25); font-weight: 600; color: var(--ink-2, rgba(255,255,255,.7)); text-transform: uppercase; letter-spacing: .06em; }
.app-shell.hd-motion .fam-ring__value b { animation: fam-pop .55s cubic-bezier(.2,.9,.25,1.5) backwards; }

/* points */
.app-shell .fam-points { display: flex; flex-direction: column; gap: calc(var(--u)*1.2); height: 100%; min-height: 0; }
.app-shell .fam-points__main { flex: 1; display: flex; align-items: center; justify-content: center; gap: calc(var(--u)*2); min-height: 0; }
.app-shell .fam--wide .fam-points__main { justify-content: flex-start; }
.app-shell .fam-points__side { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: calc(var(--u)*1); }
.app-shell .fam-points__goal { margin: 0; font-size: calc(var(--u)*1.55); font-weight: 600; color: var(--ink-2, rgba(255,255,255,.75)); }
.app-shell .fam-points--reached .fam-points__goal { color: var(--on, #ffc94d); }
.app-shell .fam-stars { display: flex; gap: calc(var(--u)*.6); flex-wrap: wrap; }
.app-shell .fam-star { display: flex; flex-direction: column; align-items: center; gap: 2px; color: color-mix(in srgb, var(--ink, #fff) 25%, transparent); transition: color .4s ease, transform .4s ease; }
.app-shell .fam-star small { font-size: calc(var(--u)*1.1); font-weight: 700; color: var(--ink-3, rgba(255,255,255,.5)); }
.app-shell .fam-star--on { color: var(--on, #ffc94d); filter: drop-shadow(0 0 8px color-mix(in srgb, var(--on, #ffc94d) 70%, transparent)); }
.app-shell.hd-motion .fam-star--on svg { animation: fam-star-in .7s cubic-bezier(.2,.9,.25,1.6) backwards; }
.app-shell .fam-number { display: flex; flex-direction: column; justify-content: space-between; gap: calc(var(--u)*1.2); height: 100%; min-height: 0; }
.app-shell .fam-number__main { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u)*.8); }
.app-shell .fam-number__value { flex: 1; min-width: 0; display: flex; align-items: baseline; justify-content: center; gap: 3px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.app-shell .fam-number__value b { font: 300 calc(var(--u)*3)/1 var(--f-display); letter-spacing: -.02em; }
.app-shell .fam-number__value small { color: var(--ink-2); font: 600 calc(var(--u)*1.4)/1 var(--f-body); }
.app-shell .fam--wide .fam-number__value b { font-size: calc(var(--u)*4.4); }
.app-shell .fam--tall .fam-number__value b { font-size: calc(var(--u)*6); }
.app-shell .fam-number__main button { flex: none; width: calc(var(--u)*4.2); height: calc(var(--u)*4.2); min-width: 34px; min-height: 34px; display: grid; place-items: center; padding: 0; border: 0; border-radius: var(--hd-round, 50%); background: rgba(255,255,255,.14); color: inherit; cursor: pointer; transition: transform .15s ease, background .2s ease; }
.app-shell .fam-number__main button:active:not(:disabled) { transform: scale(.9); }
.app-shell .fam-number__main button:disabled { opacity: .35; cursor: default; }
.app-shell .fam-number--big { height: auto; gap: calc(var(--u)*2.4); padding: calc(var(--u)*1) 0; }
.app-shell .fam-number--big .fam-number__value b { font-size: calc(var(--u)*7); }
.app-shell .fam-number--big .fam-number__value small { font-size: calc(var(--u)*2.2); }
.app-shell .fam-number--big .fam-number__main button { width: calc(var(--u)*6.4); height: calc(var(--u)*6.4); min-width: 48px; min-height: 48px; }
.app-shell .fam-number__range { width: 100%; height: 28px; margin: 0; appearance: none; -webkit-appearance: none; background: none; cursor: pointer; }
.app-shell .fam-number__range::-webkit-slider-runnable-track { height: 10px; border-radius: 99px; background: linear-gradient(90deg, var(--on, #ffc94d) var(--at, 0%), rgba(255,255,255,.16) var(--at, 0%)); }
.app-shell .fam-number__range::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -7px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.35); }
.app-shell .fam-number__range::-moz-range-track { height: 10px; border-radius: 99px; background: linear-gradient(90deg, var(--on, #ffc94d) var(--at, 0%), rgba(255,255,255,.16) var(--at, 0%)); }
.app-shell .fam-number__range::-moz-range-thumb { width: 24px; height: 24px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.35); }
.app-shell .fam-points__buttons { display: flex; gap: calc(var(--u)*.8); }
.app-shell .fam-points__buttons button { flex: 1; height: calc(var(--u)*4.4); display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 0; border-radius: calc(var(--u)*1.6); cursor: pointer; font: 700 calc(var(--u)*1.5) var(--f-body);
  background: color-mix(in srgb, var(--ink, #fff) 12%, transparent); color: var(--ink, #fff); transition: transform .15s ease, background .2s ease; }
.app-shell .fam-points__buttons button:active:not(:disabled) { transform: scale(.92); }
.app-shell .fam-points__buttons button:disabled { opacity: .35; cursor: default; }
.app-shell .fam-points__buttons .fam-plus { background: var(--on, #ffc94d); color: var(--on-ink, #2a2110); box-shadow: 0 6px 18px color-mix(in srgb, var(--on, #ffc94d) 40%, transparent); }
.app-shell .fam-points--big .fam-ring { width: calc(var(--u)*18); height: calc(var(--u)*18); }
.app-shell .fam-points--big .fam-ring__value b { font-size: calc(var(--u)*6); }
.app-shell .fam-points--big .fam-points__main { flex-direction: column; padding: calc(var(--u)*1) 0; }
.app-shell .fam-points--big .fam-points__side { align-items: center; text-align: center; }
.app-shell .fam-points--big .fam-points__buttons button { height: calc(var(--u)*6); border-radius: calc(var(--u)*2); }
.app-shell .fam-points--big .fam-reset { flex: 0 0 auto !important; padding: 0 calc(var(--u)*1.8); }
.app-shell .fam-points--reached .fam-ring__bar { stroke: var(--on, #ffc94d); animation: fam-glow 2s ease-in-out infinite; }

/* tasks */
.app-shell .fam-tasks { display: flex; flex-direction: column; gap: calc(var(--u)*1); height: 100%; min-height: 0; position: relative; }
.app-shell .fam-tasks__small { flex: 1; display: flex; align-items: center; gap: calc(var(--u)*1.4); min-width: 0; }
.app-shell .fam-tasks__next { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.app-shell .fam-tasks__next b { font-weight: 600; font-size: calc(var(--u)*1.7); line-height: 1.25; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
.app-shell .fam-tasks__next small { font-size: calc(var(--u)*1.35); font-weight: 600; color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .fam--done .fam-ring__bar { stroke: var(--ok, #6fe3a0); }
.app-shell .fam-progress { height: 6px; border-radius: 6px; background: color-mix(in srgb, var(--ink, #fff) 12%, transparent); overflow: hidden; flex: none; }
.app-shell .fam-progress i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, var(--on, #ffc94d), color-mix(in srgb, var(--on, #ffc94d) 60%, #ff7ab8)); transition: width .7s cubic-bezier(.2,.85,.25,1); }
.app-shell .fam-items { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: calc(var(--u)*.6); min-height: 0; overflow: hidden; }
.app-shell .fam-tasks--full .fam-items { overflow: visible; }
.app-shell .fam-item { display: flex; align-items: center; gap: calc(var(--u)*1.1); padding: calc(var(--u)*.7) calc(var(--u)*.9); border-radius: calc(var(--u)*1.4); background: color-mix(in srgb, var(--ink, #fff) 6%, transparent); transition: opacity .35s ease, transform .45s cubic-bezier(.2,.85,.25,1), max-height .45s ease, padding .45s ease, margin .45s ease; max-height: calc(var(--u)*9); }
.app-shell.hd-motion .fam-item { animation: fam-in .45s cubic-bezier(.2,.85,.25,1) backwards; }
.app-shell .fam-item--leaving { opacity: 0; transform: translateX(30%) scale(.96); max-height: 0; padding-top: 0; padding-bottom: 0; margin-bottom: calc(var(--u)*-.6); transition-delay: .45s; }
.app-shell .fam-item__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: calc(var(--u)*1.65); font-weight: 600; line-height: 1.25; overflow-wrap: anywhere; }
.app-shell .fam-item__text small { font-size: calc(var(--u)*1.25); font-weight: 600; color: var(--ink-2, rgba(255,255,255,.65)); }
.app-shell .fam-item--done .fam-item__text { color: var(--ink-3, rgba(255,255,255,.5)); text-decoration: line-through; text-decoration-thickness: 2px; }
.app-shell .fam-check { flex: none; width: calc(var(--u)*3.6); height: calc(var(--u)*3.6); padding: 0; display: grid; place-items: center; border-radius: 50%; cursor: pointer;
  border: 2.5px solid color-mix(in srgb, var(--ink, #fff) 40%, transparent); background: transparent; color: var(--on-ink, #2a2110); transition: background .25s ease, border-color .25s ease, transform .15s ease; }
.app-shell .fam-check:active { transform: scale(.85); }
.app-shell .fam-check svg { width: 70%; height: 70%; fill: none; stroke: currentColor; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 24; stroke-dashoffset: 24; transition: stroke-dashoffset .35s ease .05s; }
.app-shell .fam-check[aria-pressed="true"] { background: var(--on, #ffc94d); border-color: var(--on, #ffc94d); box-shadow: 0 0 14px color-mix(in srgb, var(--on, #ffc94d) 55%, transparent); }
.app-shell .fam-check[aria-pressed="true"] svg { stroke-dashoffset: 0; }
.app-shell.hd-motion .fam-check[aria-pressed="true"] { animation: fam-check .45s cubic-bezier(.2,.9,.25,1.6); }
.app-shell .fam-more { align-self: flex-start; padding: 4px 12px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--ink, #fff) 10%, transparent); color: inherit; font-weight: 700; cursor: pointer; }
.app-shell .fam-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-align: center; color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .fam-empty b { font: 700 calc(var(--u)*1.8) var(--f-display); color: var(--ink, #fff); }
.app-shell .fam-empty small { font-size: calc(var(--u)*1.35); }
.app-shell .fam-empty--done svg { color: var(--ok, #6fe3a0); }
.app-shell.hd-motion .fam-empty--done svg { animation: fam-pop .7s cubic-bezier(.2,.9,.25,1.6) backwards; }
.app-shell .fam-add { display: flex; gap: 8px; margin-top: calc(var(--u)*.6); }
.app-shell .fam-add--card { margin-top: auto; }
.app-shell .fam-add input { flex: 1; min-width: 0; height: calc(var(--u)*4.6); padding: 0 calc(var(--u)*1.6); border-radius: 99px; border: 1px solid color-mix(in srgb, var(--ink, #fff) 18%, transparent); background: color-mix(in srgb, var(--ink, #fff) 7%, transparent); color: inherit; font: inherit; font-size: calc(var(--u)*1.65); outline: none; }
.app-shell .fam-add input:focus { border-color: var(--on, #ffc94d); }
.app-shell .fam-add button { width: calc(var(--u)*4.6); height: calc(var(--u)*4.6); border: 0; border-radius: 50%; display: grid; place-items: center; background: var(--on, #ffc94d); color: var(--on-ink, #2a2110); cursor: pointer; }
.app-shell .fam-add button:disabled { opacity: .4; cursor: default; }
.app-shell .fam-done { margin-top: calc(var(--u)*.6); }
.app-shell .fam-done summary { cursor: pointer; font-weight: 700; font-size: calc(var(--u)*1.5); color: var(--ink-2, rgba(255,255,255,.7)); margin-bottom: calc(var(--u)*.8); }
.app-shell .fam-clear { margin-top: calc(var(--u)*.8); display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border: 0; border-radius: 99px; background: color-mix(in srgb, var(--ink, #fff) 9%, transparent); color: inherit; font-weight: 600; cursor: pointer; }
.app-shell .fam-cheer { position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; border-radius: inherit; pointer-events: none;
  background: radial-gradient(circle, color-mix(in srgb, var(--on, #ffc94d) 35%, transparent), transparent 70%); color: var(--ink, #fff); animation: fam-cheer 2.6s ease both; }
.app-shell .fam-cheer svg { color: var(--on, #ffc94d); filter: drop-shadow(0 0 12px var(--on, #ffc94d)); }
.app-shell .fam-cheer b { font: 800 calc(var(--u)*2.8) var(--f-display); text-shadow: 0 4px 20px rgba(0,0,0,.35); }

/* calendar */
.app-shell .fam--calendar { --cal: #4fa3ff; }
.app-shell .fam--calendar.fam--wide::before { display: none; }
.app-shell .fam--calendar::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--cal); opacity: .9; }
.app-shell .fam-cal__next { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; min-width: 0; }
.app-shell .fam-cal__next b { font: 700 calc(var(--u)*1.9)/1.2 var(--f-display); overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.app-shell .fam-cal__next small { font-size: calc(var(--u)*1.45); font-weight: 600; color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .fam-live { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px; border-radius: 99px; font-style: normal; font-size: calc(var(--u)*1.2); font-weight: 800; letter-spacing: .06em; text-transform: uppercase; background: color-mix(in srgb, var(--cal, #4fa3ff) 28%, transparent); color: var(--ink, #fff); }
.app-shell .fam-live i { width: 7px; height: 7px; border-radius: 50%; background: var(--cal, #4fa3ff); box-shadow: 0 0 8px var(--cal, #4fa3ff); }
.app-shell.hd-motion .fam-live i { animation: fam-blink 1.4s ease-in-out infinite; }
.app-shell .fam-cal { display: flex; flex-direction: column; gap: calc(var(--u)*1); height: 100%; min-height: 0; }
.app-shell .fam-days { display: flex; flex-direction: column; gap: calc(var(--u)*1); min-height: 0; overflow: hidden; }
.app-shell .hd-detail .fam-days { overflow: visible; }
.app-shell .fam-day { display: flex; flex-direction: column; gap: calc(var(--u)*.5); }
.app-shell.hd-motion .fam-day { animation: fam-in .5s cubic-bezier(.2,.85,.25,1) backwards; animation-delay: calc(var(--i) * 70ms); }
.app-shell .fam-day__label { font-size: calc(var(--u)*1.2); font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--ink-3, rgba(255,255,255,.55)); }
.app-shell .fam-event { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: calc(var(--u)*1); padding: calc(var(--u)*.6) calc(var(--u)*1) calc(var(--u)*.6) calc(var(--u)*1.4); border-radius: calc(var(--u)*1.2); background: color-mix(in srgb, var(--ink, #fff) 6%, transparent); overflow: hidden; }
.app-shell .fam-event__bar { position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--cal); }
.app-shell .fam-event__time { font-size: calc(var(--u)*1.35); font-weight: 700; color: var(--ink-2, rgba(255,255,255,.7)); font-variant-numeric: tabular-nums; white-space: nowrap; }
.app-shell .fam-event__title { min-width: 0; display: flex; flex-direction: column; gap: 2px; font-size: calc(var(--u)*1.6); font-weight: 600; line-height: 1.25; overflow-wrap: anywhere; }
.app-shell .fam-event__title small { font-size: calc(var(--u)*1.25); color: var(--ink-3, rgba(255,255,255,.55)); font-weight: 500; }
.app-shell .fam-event--live { background: color-mix(in srgb, var(--cal) 22%, transparent); }
.app-shell .fam-event__progress { display: block; height: 4px; margin-top: 4px; border-radius: 4px; background: color-mix(in srgb, var(--ink, #fff) 15%, transparent); overflow: hidden; }
.app-shell .fam-event__progress b { display: block; height: 100%; background: var(--cal); border-radius: 4px; }

/* effects: stars, confetti and "+1" */
.app-shell .fam-fx { position: absolute; inset: 0; pointer-events: none; z-index: 4; overflow: visible; }
.app-shell .fam-burst { position: absolute; width: 0; height: 0; }
.app-shell .fam-burst i { position: absolute; left: -5px; top: -5px; width: 10px; height: 10px; transform: rotate(var(--a)) translateY(0) scale(.2); opacity: 0; }
.app-shell .fam-burst--stars i { background: var(--on, #ffc94d); clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); animation: fam-star 0.95s cubic-bezier(.15,.8,.3,1) forwards; }
.app-shell .fam-burst--confetti i { width: 8px; height: 12px; left: -4px; top: -6px; border-radius: 2px; animation: fam-confetti 2.1s cubic-bezier(.15,.75,.3,1) forwards; }
.app-shell .fam-burst--confetti i:nth-child(5n) { background: #ff5ca8; } .app-shell .fam-burst--confetti i:nth-child(5n+1) { background: #ffc94d; } .app-shell .fam-burst--confetti i:nth-child(5n+2) { background: #5cd8ff; } .app-shell .fam-burst--confetti i:nth-child(5n+3) { background: #7cf0a0; } .app-shell .fam-burst--confetti i:nth-child(5n+4) { background: #b38cff; }
.app-shell .fam-float { position: absolute; z-index: 5; translate: -50% -50%; padding: 4px 10px; border-radius: 99px; font: 800 calc(var(--u)*1.9) var(--f-display); background: var(--on, #ffc94d); color: var(--on-ink, #2a2110); box-shadow: 0 8px 20px rgba(0,0,0,.25); animation: fam-float 1.1s cubic-bezier(.2,.8,.3,1) forwards; pointer-events: none; }
.app-shell .fam-float--bad { background: rgba(255,255,255,.85); color: #3a2030; }

@keyframes fam-pop { 0% { transform: scale(.6); opacity: .2; } 60% { transform: scale(1.18); } 100% { transform: scale(1); } }
@keyframes fam-star-in { 0% { transform: scale(0) rotate(-90deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes fam-check { 0% { transform: scale(.7); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
@keyframes fam-in { from { opacity: 0; transform: translateY(10px); } }
@keyframes fam-glow { 50% { filter: drop-shadow(0 0 14px var(--on, #ffc94d)); } }
@keyframes fam-blink { 50% { opacity: .35; } }
@keyframes fam-star { 0% { opacity: 1; transform: rotate(var(--a)) translateY(0) scale(.3); } 70% { opacity: 1; } 100% { opacity: 0; transform: rotate(calc(var(--a) + 40deg)) translateY(calc(var(--d) * -1)) scale(1.1); } }
@keyframes fam-confetti { 0% { opacity: 1; transform: rotate(var(--a)) translateY(0) rotate(0) scale(.6); } 60% { opacity: 1; } 100% { opacity: 0; transform: rotate(var(--a)) translateY(calc(var(--d) * -1.6)) rotate(var(--r)) scale(1); } }
@keyframes fam-float { 0% { opacity: 0; transform: translateY(10px) scale(.6); } 20% { opacity: 1; transform: translateY(0) scale(1.1); } 100% { opacity: 0; transform: translateY(-46px) scale(1); } }
@keyframes fam-cheer { 0% { opacity: 0; transform: scale(.7); } 15% { opacity: 1; transform: scale(1.05); } 25% { transform: scale(1); } 80% { opacity: 1; } 100% { opacity: 0; } }

/* options */
.app-shell .fam-opt__num { width: 7.5em; text-align: center; }
.app-shell .fam-opt__row { display: flex; flex-wrap: wrap; gap: 8px; align-items: flex-end; }
.app-shell .fam-opt__row select { min-width: 12em; }
.app-shell .fam-opt__each { display: flex; flex-direction: column; gap: 4px; }
.app-shell .fam-opt__each small { font-size: .8em; opacity: .75; }
@media (prefers-reduced-motion: reduce) { .app-shell .fam *, .app-shell .fam-fx * { animation: none !important; transition: none !important; } }

/* People: the header's avatars open the person's sheet; the person card. */
.app-shell button.presence-avatar { padding: 0; cursor: pointer; transition: transform .15s ease; }
.app-shell button.presence-avatar:active { transform: scale(.92); }
.app-shell .pc-avatar { position: relative; flex: none; display: grid; place-items: center; border-radius: 50%; background: color-mix(in srgb, var(--on, #ffc94d) 70%, #ff8a5c); color: #2a1408; box-shadow: 0 0 0 3px rgba(0,0,0,.18); }
.app-shell .pc-avatar img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.app-shell .pc-avatar b { font-family: var(--f-display); font-weight: 700; }
.app-shell .pc-avatar::after { content: ""; position: absolute; right: 2%; bottom: 2%; width: 24%; height: 24%; border-radius: 50%; background: #8c8c8c; border: 2px solid #1b1514; }
.app-shell .pc-avatar--home::after { background: var(--ok, #6fe3a0); }
.app-shell .pc-where { display: inline-flex; align-items: center; gap: 6px; margin: 0; flex-wrap: wrap; }
.app-shell .pc-where i { width: 8px; height: 8px; border-radius: 50%; background: #9a9a9a; flex: none; }
.app-shell .pc-where--home i { background: var(--ok, #6fe3a0); box-shadow: 0 0 8px var(--ok, #6fe3a0); }
.app-shell .pc-where small { opacity: .7; font-weight: 500; }
.app-shell .pc-sheet { width: min(100%, 520px); display: flex; flex-direction: column; gap: calc(var(--u)*1.4); }
.app-shell .pc-sheet__head { display: flex; align-items: center; gap: calc(var(--u)*1.6); }
.app-shell .pc-sheet__head > div { flex: 1; min-width: 0; }
.app-shell .pc-sheet__head h2 { margin: 0 0 4px; font: 700 calc(var(--u)*2.6)/1.1 var(--f-display); }
.app-shell .pc-sheet__head .pc-where { font-size: calc(var(--u)*1.7); font-weight: 600; }
.app-shell .pc-map { border-radius: calc(var(--u)*1.8); overflow: hidden; min-height: 200px; background: rgba(255,255,255,.05); }
.app-shell .pc-map > * { display: block; --ha-card-border-radius: 0; --ha-card-border-width: 0; }
.app-shell .pc-nomap { display: flex; align-items: center; gap: 8px; margin: 0; padding: calc(var(--u)*1.6); border-radius: calc(var(--u)*1.6); background: rgba(255,255,255,.05); color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .pc-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; color: var(--ink-2, rgba(255,255,255,.7)); }
.app-shell .pc-maps { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 99px; background: rgba(255,255,255,.1); color: inherit; font-weight: 600; text-decoration: none; }
.app-shell .pc-title { margin: calc(var(--u)*.6) 0 0; font-size: calc(var(--u)*1.25); font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-3, rgba(255,255,255,.55)); }
.app-shell .pc-sensors { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.app-shell .pc-sensor { position: relative; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: calc(var(--u)*1.4); background: rgba(255,255,255,.06); overflow: hidden; }
.app-shell .pc-sensor > svg { flex: none; color: var(--on, #ffc94d); }
.app-shell .pc-sensor span { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.app-shell .pc-sensor small { font-size: calc(var(--u)*1.2); color: var(--ink-3, rgba(255,255,255,.55)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .pc-sensor b { font-size: calc(var(--u)*1.6); overflow-wrap: anywhere; }
.app-shell .pc-bar { position: absolute; left: 0; bottom: 0; height: 3px; width: var(--lvl); background: var(--ok, #6fe3a0); }
.app-shell .pc-bar--low { background: var(--bad, #ff6b6b); }
.app-shell .pc-card { cursor: pointer; text-align: left; font: inherit; color: inherit; width: 100%; }
.app-shell .pc-card__top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.app-shell .pc-card .pc-where { font-size: calc(var(--u)*1.5); color: var(--ink-2, rgba(255,255,255,.75)); }
.app-shell .pc-card--home { border-color: color-mix(in srgb, var(--ok, #6fe3a0) 35%, transparent); }
.app-shell .pc-battery { position: relative; display: inline-flex; align-items: center; gap: 3px; min-width: 52px; height: 22px; padding: 0 8px; border-radius: 99px; background: rgba(255,255,255,.12); overflow: hidden; font-size: calc(var(--u)*1.25); }
.app-shell .pc-battery i { position: absolute; left: 0; top: 0; bottom: 0; background: color-mix(in srgb, var(--ok, #6fe3a0) 45%, transparent); }
.app-shell .pc-battery--low i { background: color-mix(in srgb, var(--bad, #ff6b6b) 55%, transparent); }
.app-shell .pc-battery b, .app-shell .pc-battery svg { position: relative; }
.app-shell .pc-card__line { display: flex; align-items: center; gap: 6px; font-size: calc(var(--u)*1.4); color: var(--ink-2, rgba(255,255,255,.75)); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.app-shell .pc-card__line svg { flex: none; color: var(--on, #ffc94d); }
`;
