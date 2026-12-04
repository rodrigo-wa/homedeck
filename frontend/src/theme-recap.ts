// The Recap: its floating button, the story (full-screen slides) and the dashboard. It keeps its own
// night look whatever the theme, like a stage, so the colors of each slide can shine.
export const themeRecap = `
/* ---------- floating button ---------- */
.app-shell .rc-fab {
  position: fixed; right: calc(var(--u)*4); bottom: calc(var(--dock-bottom) + var(--dock-height) + var(--u)*1.4); z-index: 21;
  width: var(--dock-height); height: var(--dock-height); padding: 0; border: 0; border-radius: 50%; cursor: pointer;
  display: inline-grid; place-items: center; color: #fff; isolation: isolate;
  background: radial-gradient(circle at 30% 25%, #9d7bff, #5b2fd6 60%, #2a1060);
  box-shadow: 0 calc(var(--u)*1.2) calc(var(--u)*4) rgba(91,47,214,.55), inset 0 1px 0 rgba(255,255,255,.35);
  transition: transform .2s ease;
}
.app-shell .rc-fab:hover { transform: scale(1.06); }
.app-shell .rc-fab:active { transform: scale(.94); }
.app-shell .rc-fab svg { filter: drop-shadow(0 0 6px rgba(255,255,255,.7)); }
.app-shell .rc-fab__ring { position: absolute; inset: -3px; z-index: -1; border-radius: 50%; background: conic-gradient(from 0deg, #ff5ca8, #ffb35c, #5cffc8, #5cb8ff, #b35cff, #ff5ca8); filter: blur(.5px); animation: rc-spin 4s linear infinite; }
.app-shell .rc-fab__ring::after { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: radial-gradient(circle at 30% 25%, #9d7bff, #5b2fd6 60%, #2a1060); }
.app-shell .rc-fab--new { animation: rc-beat 2.4s ease-in-out infinite; }
.app-shell .rc-fab__dot { position: absolute; top: 2px; right: 2px; width: 11px; height: 11px; border-radius: 50%; background: #ff3d7f; border: 2px solid #fff; }
.app-shell.view-mobile .rc-fab { right: 16px; bottom: calc(86px + env(safe-area-inset-bottom)); width: 50px; height: 50px; }
.app-shell:has(.hd-sheet-backdrop, .hd-player, .hd-saver, .mb-sheet, .rc) .rc-fab { visibility: hidden; }
@media (max-width: 720px) { .app-shell:not(.view-mobile) .rc-fab { right: var(--dock-side, calc(var(--u)*2.4)); } }

/* ---------- the stage ---------- */
.app-shell .rc {
  position: fixed; inset: 0; z-index: 1000; color: #f4f2fb; background: #0b0a14; overflow: hidden;
  font-family: var(--f-body); -webkit-font-smoothing: antialiased; text-shadow: none;
  --rc-c1: #8b6cff; --rc-ink2: rgba(244,242,251,.68); --rc-ink3: rgba(244,242,251,.45); --rc-line: rgba(255,255,255,.09); --rc-card: rgba(255,255,255,.045);
  animation: rc-fade .35s ease backwards;
}
.app-shell .rc * { box-sizing: border-box; }
.app-shell .rc :is(h1,h2,h3,h4,p) { margin: 0; color: inherit; }
.app-shell .rc button { font: inherit; color: inherit; }
.app-shell .rc-close { position: absolute; top: calc(14px + env(safe-area-inset-top)); right: 14px; z-index: 5; width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.08); display: grid; place-items: center; cursor: pointer; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.app-shell .rc-close--inline { position: static; flex: none; }
.app-shell .rc-chip { display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 99px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.08); font-weight: 600; font-size: 14px; cursor: pointer; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); white-space: nowrap; }
.app-shell .rc-chip--play { background: linear-gradient(135deg, #8b6cff, #ff5ca8); border-color: transparent; box-shadow: 0 6px 22px rgba(139,108,255,.4); }
.app-shell .rc-brand { display: inline-flex; align-items: center; gap: 7px; font: 700 13px/1 var(--f-display); letter-spacing: .14em; text-transform: uppercase; color: var(--rc-ink2); }
.app-shell .rc-brand svg { color: #c6b4ff; }

/* loading */
.app-shell .rc-loading { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 26px; text-align: center; padding: 24px; }
.app-shell .rc-loading p { font: 600 18px/1.4 var(--f-display); color: var(--rc-ink2); max-width: 320px; }
.app-shell .rc-loading__bar { width: 220px; height: 4px; border-radius: 4px; background: rgba(255,255,255,.1); overflow: hidden; }
.app-shell .rc-loading__bar span { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg, #8b6cff, #ff5ca8, #ffb35c); transition: width .4s ease; }
.app-shell .rc-orb { position: relative; width: 120px; height: 120px; }
.app-shell .rc-orb i { position: absolute; inset: 0; border-radius: 50%; mix-blend-mode: screen; filter: blur(10px); animation: rc-orbit 3s ease-in-out infinite; }
.app-shell .rc-orb i:nth-child(1) { background: #8b6cff; }
.app-shell .rc-orb i:nth-child(2) { background: #ff5ca8; animation-delay: -1s; }
.app-shell .rc-orb i:nth-child(3) { background: #ffb35c; animation-delay: -2s; }

/* ---------- the story ---------- */
.app-shell .rc-story { position: absolute; inset: 0; display: flex; flex-direction: column; user-select: none; -webkit-user-select: none; touch-action: manipulation; cursor: pointer;
  background: radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--h1) 38%, #0b0a14), #0b0a14 70%); transition: background 1s ease; }
.app-shell .rc-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.app-shell .rc-sky i { position: absolute; width: 70vmax; height: 70vmax; border-radius: 50%; filter: blur(70px); opacity: .55; mix-blend-mode: screen; transition: background 1.2s ease; }
.app-shell .rc-sky i:nth-child(1) { background: var(--h1); top: -30vmax; left: -20vmax; animation: rc-drift1 16s ease-in-out infinite alternate; }
.app-shell .rc-sky i:nth-child(2) { background: var(--h2); bottom: -35vmax; right: -25vmax; animation: rc-drift2 19s ease-in-out infinite alternate; }
.app-shell .rc-sky i:nth-child(3) { background: var(--h3); width: 40vmax; height: 40vmax; top: 40%; left: 55%; opacity: .3; animation: rc-drift3 13s ease-in-out infinite alternate; }
.app-shell .rc-sky b { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.5) 1px, transparent 1.4px); background-size: 46px 46px; opacity: .08; mask-image: radial-gradient(circle at 50% 40%, #000, transparent 75%); -webkit-mask-image: radial-gradient(circle at 50% 40%, #000, transparent 75%); }
.app-shell .rc-bars { position: relative; z-index: 2; display: flex; gap: 5px; padding: calc(12px + env(safe-area-inset-top)) 16px 0; max-width: 760px; width: 100%; margin: 0 auto; }
.app-shell .rc-bars > span { flex: 1; height: 3px; border-radius: 3px; background: rgba(255,255,255,.22); overflow: hidden; }
.app-shell .rc-bars i { display: block; height: 100%; width: 0; background: #fff; border-radius: 3px; }
.app-shell .rc-bars i.rc-bars--done { width: 100%; }
.app-shell .rc-bars i.rc-bars--run { animation-name: rc-fill; animation-timing-function: linear; animation-fill-mode: forwards; }
.app-shell .rc-story--paused .rc-bars--run, .app-shell .rc-story--paused .rc-slide * { animation-play-state: paused !important; }
.app-shell .rc-story__top { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 16px 0; max-width: 760px; width: 100%; margin: 0 auto; }
.app-shell .rc-story__actions { display: flex; align-items: center; gap: 8px; }
.app-shell .rc-slide { position: relative; z-index: 1; flex: 1; min-height: 0; display: grid; place-items: center; padding: 18px 22px calc(26px + env(safe-area-inset-bottom)); overflow: hidden; }
.app-shell .rc-stack, .app-shell .rc-intro { width: 100%; max-width: 560px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; }

.app-shell .rc-in { animation: rc-up .8s cubic-bezier(.2,.85,.25,1) backwards; animation-delay: calc(var(--d, 0) * 140ms + 120ms); }
.app-shell .rc-kicker { font: 600 clamp(17px, 4.4vw, 22px)/1.3 var(--f-display); color: var(--rc-ink2); letter-spacing: -.01em; }
.app-shell .rc-mega { font: 800 clamp(84px, 30vw, 200px)/.9 var(--f-display); letter-spacing: -.06em; display: flex; justify-content: center;
  background: linear-gradient(180deg, #fff 20%, color-mix(in srgb, var(--h3) 70%, #fff)); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 10px 40px color-mix(in srgb, var(--h1) 60%, transparent)); }
.app-shell .rc-digit { display: inline-block; animation: rc-digit 1s cubic-bezier(.2,.9,.25,1.2) backwards; animation-delay: calc(var(--d) * 130ms + 200ms); }
.app-shell .rc-huge { font: 800 clamp(76px, 24vw, 150px)/.95 var(--f-display); letter-spacing: -.05em; display: flex; align-items: baseline; justify-content: center; gap: .12em; font-variant-numeric: tabular-nums;
  background: linear-gradient(180deg, #fff 30%, var(--h3)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.app-shell .rc-huge small { font-size: .26em; letter-spacing: 0; font-weight: 700; -webkit-text-fill-color: rgba(255,255,255,.8); }
.app-shell .rc-big { font: 800 clamp(34px, 9vw, 58px)/1.05 var(--f-display); letter-spacing: -.035em; }
.app-shell .rc-lead { font: 500 clamp(17px, 4.4vw, 21px)/1.4 var(--f-body); color: rgba(255,255,255,.88); max-width: 30ch; }
.app-shell .rc-note { font-size: 15px; line-height: 1.4; color: var(--rc-ink2); max-width: 34ch; }
.app-shell .rc-hint { margin-top: 18px; font-size: 13px; color: var(--rc-ink3); letter-spacing: .02em; }
.app-shell .rc-badge { width: 62px; height: 62px; border-radius: 20px; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, var(--h1), var(--h2)); box-shadow: 0 12px 40px color-mix(in srgb, var(--h1) 55%, transparent); }
.app-shell .rc-podium { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 16px 22px; border-radius: 22px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
.app-shell .rc-podium span { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--h3); }
.app-shell .rc-podium strong { font: 700 22px/1.2 var(--f-display); }
.app-shell .rc-podium em { font-style: normal; color: var(--rc-ink2); font-size: 15px; }
.app-shell .rc-card { width: 100%; max-width: 380px; padding: 18px 20px; border-radius: 22px; text-align: left; background: linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.14); }
.app-shell .rc-card__eyebrow { display: block; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--h3); margin-bottom: 6px; }
.app-shell .rc-card strong { display: block; font: 700 22px/1.2 var(--f-display); }
.app-shell .rc-card p { margin-top: 4px; color: var(--rc-ink2); }
.app-shell .rc-card em { display: inline-block; margin-top: 10px; font-style: normal; font-weight: 700; font-size: 13px; padding: 5px 10px; border-radius: 99px; background: var(--h1); color: #0b0a14; }
.app-shell .rc-card--song { background: linear-gradient(135deg, color-mix(in srgb, var(--h1) 40%, transparent), rgba(255,255,255,.04)); }
.app-shell .rc-glow { display: flex; align-items: flex-end; gap: 4px; height: 70px; width: min(100%, 420px); margin-top: 6px; }
.app-shell .rc-glow i { flex: 1; height: calc(8% + var(--v) * 92%); border-radius: 4px; background: linear-gradient(180deg, #ffe08a, var(--h1)); box-shadow: 0 0 calc(4px + var(--v) * 18px) color-mix(in srgb, var(--h1) 80%, transparent); opacity: calc(.35 + var(--v) * .65); transform-origin: bottom; animation: rc-grow .9s cubic-bezier(.2,.9,.25,1.1) backwards; animation-delay: calc(var(--d) * 140ms); }
.app-shell .rc-clock { width: min(72vw, 300px); height: auto; overflow: visible; }
.app-shell .rc-clock__face { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.12); }
.app-shell .rc-clock__ray { stroke: color-mix(in srgb, var(--h3) 70%, #fff); stroke-width: 7; stroke-linecap: round; opacity: .6; animation: rc-ray .8s cubic-bezier(.2,.9,.25,1) backwards; animation-delay: calc(var(--d) * 140ms); }
.app-shell .rc-clock__ray--peak { stroke: #fff; opacity: 1; stroke-width: 10; filter: drop-shadow(0 0 10px var(--h1)); }
.app-shell .rc-clock__label { fill: var(--rc-ink2); font: 700 12px var(--f-body); }
.app-shell .rc-rise { display: flex; align-items: flex-end; gap: 6px; height: 130px; width: min(100%, 440px); margin-top: 6px; }
.app-shell .rc-rise span { flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 6px; }
.app-shell .rc-rise i { width: 100%; height: calc(4% + var(--v) * 90%); border-radius: 6px 6px 3px 3px; background: linear-gradient(180deg, var(--h3), var(--h1)); opacity: .7; transform-origin: bottom; animation: rc-grow 1s cubic-bezier(.2,.9,.25,1.1) backwards; animation-delay: calc(var(--d) * 140ms); }
.app-shell .rc-rise--peak i { opacity: 1; box-shadow: 0 0 22px var(--h1); }
.app-shell .rc-rise em { font-style: normal; font-size: 11px; color: var(--rc-ink3); font-weight: 600; }
.app-shell .rc-delta { font: 700 15px/1 var(--f-body); padding: 9px 14px; border-radius: 99px; background: rgba(255,120,120,.16); color: #ffb3b3; }
.app-shell .rc-delta--good { background: rgba(120,255,190,.15); color: #a6ffd3; }
.app-shell .rc-split { position: absolute; inset: 0; display: grid; grid-template-rows: 1fr 1fr; }
.app-shell .rc-split > div { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px; text-align: center; padding: 70px 20px 20px; }
.app-shell .rc-split__hot { background: linear-gradient(180deg, rgba(255,77,77,.0), rgba(255,77,77,.35)); }
.app-shell .rc-split__cold { background: linear-gradient(180deg, rgba(77,141,255,.35), rgba(77,141,255,.0)); padding: 20px 20px 70px !important; }
.app-shell .rc-split span { font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--rc-ink2); }
.app-shell .rc-split strong { font: 800 clamp(64px, 20vw, 120px)/1 var(--f-display); letter-spacing: -.04em; }
.app-shell .rc-split__hot strong { color: #ffb0a0; text-shadow: 0 0 40px rgba(255,90,60,.6); }
.app-shell .rc-split__cold strong { color: #b0ccff; text-shadow: 0 0 40px rgba(80,140,255,.6); }
.app-shell .rc-split em { font-style: normal; font-weight: 600; font-size: 17px; }
.app-shell .rc-split small { font-size: 14px; color: var(--rc-ink3); }
.app-shell .rc-split__note { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 10px 16px; border-radius: 99px; background: #0b0a14; border: 1px solid rgba(255,255,255,.16); font-weight: 700; white-space: nowrap; }
.app-shell .rc-top3 { list-style: none; padding: 0; margin: 4px 0 0; width: 100%; max-width: 400px; display: grid; gap: 8px; }
.app-shell .rc-top3 li { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 16px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); text-align: left; }
.app-shell .rc-top3 b { width: 28px; height: 28px; flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--h1); color: #0b0a14; font-size: 14px; }
.app-shell .rc-top3 span { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-top3 em { font-style: normal; font-weight: 700; color: var(--h3); }
.app-shell .rc-trio { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; width: 100%; }
.app-shell .rc-trio > div { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 18px 10px; border-radius: 20px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1); }
.app-shell .rc-trio svg { color: var(--h3); }
.app-shell .rc-trio strong { font: 800 34px/1.05 var(--f-display); letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.app-shell .rc-trio span { font-size: 13px; color: var(--rc-ink2); line-height: 1.3; }
.app-shell .rc-eq { display: flex; align-items: flex-end; gap: 5px; height: 54px; }
.app-shell .rc-eq i { width: 7px; height: 100%; border-radius: 4px; background: linear-gradient(180deg, var(--h3), var(--h1)); transform-origin: bottom; animation: rc-eq 1.1s ease-in-out infinite alternate; animation-delay: calc(var(--d) * -170ms); }
.app-shell .rc-people { width: 100%; max-width: 420px; display: grid; gap: 10px; }
.app-shell .rc-people > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 4px 10px; text-align: left; }
.app-shell .rc-people span { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-people em { font-style: normal; font-size: 13px; color: var(--rc-ink2); }
.app-shell .rc-people i { grid-column: 1 / -1; height: 8px; border-radius: 8px; background: rgba(255,255,255,.12); overflow: hidden; }
.app-shell .rc-people b { display: block; height: 100%; border-radius: 8px; background: linear-gradient(90deg, var(--h1, #ff7a59), var(--h2, #ffc145)); }
.app-shell .rc-end .rc-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; width: 100%; }
.app-shell .rc-tiles > div { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 14px 6px; border-radius: 18px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12); min-width: 0; }
.app-shell .rc-tiles svg { color: var(--h3); }
.app-shell .rc-tiles strong { font: 800 22px/1.1 var(--f-display); letter-spacing: -.02em; }
.app-shell .rc-tiles span { font-size: 11.5px; color: var(--rc-ink2); line-height: 1.2; }
.app-shell .rc-cta { margin-top: 6px; display: inline-flex; align-items: center; gap: 10px; height: 54px; padding: 0 26px; border: 0; border-radius: 99px; cursor: pointer; font: 700 17px var(--f-display) !important; color: #0b0a14 !important; background: #fff; box-shadow: 0 12px 40px rgba(255,255,255,.25); }

/* ---------- the dashboard ---------- */
.app-shell .rc-board { position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 0 calc(40px + env(safe-area-inset-bottom));
  background: radial-gradient(90% 50% at 15% 0%, rgba(139,108,255,.22), transparent 60%), radial-gradient(70% 40% at 100% 10%, rgba(255,92,168,.14), transparent 60%), #0b0a14; }
.app-shell .rc-board__head { position: sticky; top: 0; z-index: 4; display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 14px; padding: calc(18px + env(safe-area-inset-top)) clamp(16px, 4vw, 40px) 16px;
  background: linear-gradient(180deg, rgba(11,10,20,.94) 70%, rgba(11,10,20,0)); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
.app-shell .rc-board__head { padding-right: calc(clamp(16px, 4vw, 40px) + 54px); }
.app-shell .rc-board__head .rc-close { position: absolute; top: calc(18px + env(safe-area-inset-top)); right: clamp(16px, 4vw, 40px); }
@media (max-width: 520px) {
  .app-shell .rc-kpis { grid-template-columns: 1fr 1fr; gap: 10px; }
  .app-shell .rc-kpi { padding: 13px; }
  .app-shell .rc-kpi__icon { margin-bottom: 4px; }
  .app-shell .rc-board__head { gap: 10px; padding-bottom: 12px; }
  .app-shell .rc-board__tools { width: calc(100% + 54px); }
  .app-shell .rc-seg { flex: 1; } .app-shell .rc-seg button { flex: 1; padding: 0 6px; }
}
.app-shell .rc-board__title h1 { margin-top: 6px; font: 800 clamp(28px, 6vw, 44px)/1 var(--f-display); letter-spacing: -.035em; background: linear-gradient(90deg, #fff, #d9ccff 40%, #ffc2dc); -webkit-background-clip: text; background-clip: text; color: transparent; }
.app-shell .rc-board__tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.app-shell .rc-seg { display: inline-flex; padding: 3px; border-radius: 99px; background: rgba(255,255,255,.07); border: 1px solid var(--rc-line); }
.app-shell .rc-seg button { height: 30px; padding: 0 12px; border: 0; border-radius: 99px; background: transparent; font-size: 13.5px; font-weight: 600; color: var(--rc-ink2) !important; cursor: pointer; white-space: nowrap; }
.app-shell .rc-seg button[aria-pressed="true"] { background: #fff; color: #0b0a14 !important; }
.app-shell .rc-empty { padding: 60px 20px; text-align: center; color: var(--rc-ink2); font-size: 17px; }
.app-shell .rc-kpis { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 12px; padding: 4px clamp(16px, 4vw, 40px) 0; }
.app-shell .rc-kpi { position: relative; display: flex; flex-direction: column; gap: 3px; padding: 16px; border-radius: 20px; background: var(--rc-card); border: 1px solid var(--rc-line); overflow: hidden; animation: rc-up .6s cubic-bezier(.2,.85,.25,1) backwards; }
.app-shell .rc-kpi:nth-child(2) { animation-delay: .05s; } .app-shell .rc-kpi:nth-child(3) { animation-delay: .1s; } .app-shell .rc-kpi:nth-child(4) { animation-delay: .15s; } .app-shell .rc-kpi:nth-child(5) { animation-delay: .2s; } .app-shell .rc-kpi:nth-child(6) { animation-delay: .25s; } .app-shell .rc-kpi:nth-child(7) { animation-delay: .3s; }
.app-shell .rc-kpi__icon { width: 34px; height: 34px; border-radius: 11px; display: grid; place-items: center; margin-bottom: 8px; background: rgba(139,108,255,.18); color: #c6b4ff; }
.app-shell .rc-kpi strong { font: 800 clamp(24px, 3vw, 30px)/1.05 var(--f-display); letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.app-shell .rc-kpi > span:not(.rc-kpi__icon) { font-size: 13.5px; color: var(--rc-ink2); }
.app-shell .rc-kpi__sub { font-style: normal; font-size: 12.5px; color: var(--rc-ink3); margin-top: 2px; }
.app-shell .rc-kpi__sub--good { color: #7be3b0; } .app-shell .rc-kpi__sub--bad { color: #ff9c9c; }
/* The mosaic (Masonry in Recap.tsx): absolutely placed cards, each in the lowest column. */
.app-shell .rc-pack { position: relative; margin: 14px clamp(16px, 4vw, 40px) 0; transition: opacity .25s ease; }
.app-shell .rc-pack__item { position: absolute; left: 0; top: 0; transition: transform .35s cubic-bezier(.2,.85,.25,1); }
.app-shell .rc-pack__item > .rc-card2 { container-type: inline-size; }
.app-shell .rc-card2 { min-width: 0; padding: 18px; border-radius: 22px; background: var(--rc-card); border: 1px solid var(--rc-line); animation: rc-up .6s .1s cubic-bezier(.2,.85,.25,1) backwards; }
.app-shell .rc-card2 > header { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-bottom: 14px; }
.app-shell .rc-card2 > header > span { width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; background: rgba(255,255,255,.07); color: #d9ccff; }
.app-shell .rc-card2 h3 { font: 700 17px/1.2 var(--f-display); letter-spacing: -.01em; }
.app-shell .rc-card2 header small { flex-basis: 100%; padding-left: 40px; margin-top: -2px; font-size: 12.5px; color: var(--rc-ink3); }
.app-shell .rc-card2 h4 { margin: 4px 0 10px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--rc-ink3); }

.app-shell .rc-rank { list-style: none; margin: 0; padding: 0; display: grid; gap: 11px; }
.app-shell .rc-rank li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px 10px; align-items: baseline; }
.app-shell .rc-rank__name { display: flex; gap: 8px; min-width: 0; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-rank__name b { flex: none; width: 16px; color: var(--rc-ink3); font-weight: 600; font-variant-numeric: tabular-nums; }
.app-shell .rc-rank li > em { font-style: normal; font-size: 13px; color: var(--rc-ink2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.app-shell .rc-rank li > i { grid-column: 1 / -1; height: 6px; border-radius: 6px; background: rgba(255,255,255,.06); }
.app-shell .rc-rank li > i span { display: block; height: 100%; border-radius: 6px; background: var(--rk, #8b6cff); transform-origin: left; animation: rc-bar .9s cubic-bezier(.2,.85,.25,1) backwards; animation-delay: calc(var(--d) * 60ms + .2s); }
.app-shell .rc-rank--light { --rk: #f5b53d; } .app-shell .rc-rank--energy { --rk: #2ec4a6; } .app-shell .rc-rank--auto { --rk: #9b7bff; } .app-shell .rc-rank--home { --rk: #ff6f9c; } .app-shell .rc-rank--comfort { --rk: #4cc3e8; } .app-shell .rc-rank--media { --rk: #3ddc84; } .app-shell .rc-rank--warn { --rk: #ff8a5c; }

.app-shell .rc-heat__grid { display: grid; gap: 3px; }
.app-shell .rc-heat__row { display: grid; grid-template-columns: 34px repeat(24, minmax(0, 1fr)); gap: 3px; align-items: center; }
.app-shell .rc-heat__row > span { font-size: 11.5px; color: var(--rc-ink3); font-weight: 600; text-transform: capitalize; }
.app-shell .rc-heat__row > i { aspect-ratio: 1; min-height: 10px; border-radius: 4px; background: color-mix(in srgb, #8b6cff calc(8% + var(--v) * 92%), rgba(255,255,255,.04)); box-shadow: 0 0 calc(var(--v) * 12px) color-mix(in srgb, #8b6cff calc(var(--v) * 70%), transparent); }
.app-shell .rc-heat__row > i:hover { outline: 2px solid #fff; outline-offset: 1px; }
.app-shell .rc-heat__axis em { font-style: normal; font-size: 10.5px; color: var(--rc-ink3); text-align: left; }
.app-shell .rc-heat__legend { display: flex; align-items: center; justify-content: flex-end; gap: 8px; margin-top: 10px; font-size: 11.5px; color: var(--rc-ink3); }
.app-shell .rc-heat__legend i { width: 90px; height: 8px; border-radius: 8px; background: linear-gradient(90deg, rgba(139,108,255,.1), #8b6cff); }

.app-shell .rc-days { position: relative; }
.app-shell .rc-days svg { display: block; width: 100%; height: 160px; touch-action: pan-y; }
.app-shell .rc-axis { stroke: rgba(255,255,255,.1); stroke-width: 1; }
.app-shell .rc-days__line { fill: none; stroke: var(--rc-c1); stroke-width: 2; stroke-linejoin: round; }
.app-shell .rc-cross { stroke: rgba(255,255,255,.35); stroke-width: 1; stroke-dasharray: 3 3; }
.app-shell .rc-days__dot { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--rc-c1); box-shadow: 0 0 0 2px #0b0a14, 0 0 12px var(--rc-c1); pointer-events: none; }
.app-shell .rc-days__tip { position: absolute; top: -6px; transform: translateX(-50%); padding: 5px 10px; border-radius: 9px; background: #fff; color: #0b0a14; font-size: 12.5px; white-space: nowrap; pointer-events: none; }
.app-shell .rc-days__axis { display: flex; justify-content: space-between; margin-top: 6px; font-size: 11.5px; color: var(--rc-ink3); }
.app-shell .rc-days__peak { color: #c6b4ff; font-weight: 600; }

.app-shell .rc-legend { display: flex; gap: 14px; margin-bottom: 10px; font-size: 12.5px; color: var(--rc-ink2); }
.app-shell .rc-legend span { display: inline-flex; align-items: center; gap: 6px; }
.app-shell .rc-legend i { width: 10px; height: 10px; border-radius: 3px; }
.app-shell .rc-legend--now { background: #2ec4a6; } .app-shell .rc-legend--prev { background: rgba(255,255,255,.3); }
.app-shell .rc-bars2__plot { display: flex; align-items: stretch; gap: 4px; height: 180px; border-bottom: 1px solid rgba(255,255,255,.1); padding-bottom: 20px; position: relative; }
.app-shell .rc-bars2__col { flex: 1; min-width: 0; position: relative; display: flex; flex-direction: column; justify-content: flex-end; border-radius: 6px; }
.app-shell .rc-bars2__col:hover { background: rgba(255,255,255,.04); }
.app-shell .rc-bars2__pair { flex: 1; display: flex; align-items: flex-end; justify-content: center; gap: 2px; }
.app-shell .rc-bars2__pair i { flex: 1; max-width: 22px; border-radius: 4px 4px 0 0; transform-origin: bottom; animation: rc-grow .9s cubic-bezier(.2,.85,.25,1) backwards; animation-delay: calc(var(--d) * 90ms + .2s); }
.app-shell .rc-bars2__now { background: linear-gradient(180deg, #5fe3c8, #1f9f86); }
.app-shell .rc-bars2__prev { background: rgba(255,255,255,.22); }
.app-shell .rc-bars2__col em { position: absolute; bottom: -19px; left: 50%; transform: translateX(-50%); font-style: normal; font-size: 10.5px; color: var(--rc-ink3); white-space: nowrap; text-transform: capitalize; }
.app-shell .rc-facts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.app-shell .rc-facts span { display: inline-flex; align-items: center; gap: 6px; padding: 7px 11px; border-radius: 99px; background: rgba(255,255,255,.06); font-size: 13px; color: var(--rc-ink2); }
.app-shell .rc-facts svg { color: #5fe3c8; }

.app-shell .rc-mini { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); gap: 8px; margin-bottom: 14px; }
.app-shell .rc-mini > div { padding: 12px; border-radius: 14px; background: rgba(255,255,255,.05); display: flex; flex-direction: column; gap: 2px; }
.app-shell .rc-mini strong { font: 800 20px/1.1 var(--f-display); }
.app-shell .rc-mini span { font-size: 12px; color: var(--rc-ink3); }
.app-shell .rc-log { list-style: none; margin: 0 0 14px; padding: 0; display: grid; gap: 8px; }
.app-shell .rc-log li { display: flex; align-items: center; gap: 10px; font-size: 13.5px; }
.app-shell .rc-log i { width: 8px; height: 8px; border-radius: 50%; background: #ff5c5c; box-shadow: 0 0 8px #ff5c5c; flex: none; }
.app-shell .rc-log span { flex: 1; } .app-shell .rc-log em { font-style: normal; color: var(--rc-ink3); }
.app-shell .rc-calm { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; color: #7be3b0; font-size: 14px; }

.app-shell .rc-media { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 22px; align-items: start; }
.app-shell .rc-media > * { min-width: 0; }
@container (max-width: 720px) { .app-shell .rc-media { grid-template-columns: minmax(0, 1fr); } }
.app-shell .rc-songs { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.app-shell .rc-songs li { min-width: 0; display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 14px; background: rgba(255,255,255,.04); }
.app-shell .rc-songs li:first-child { background: linear-gradient(90deg, rgba(61,220,132,.2), rgba(255,255,255,.03)); }
.app-shell .rc-songs b { width: 22px; flex: none; text-align: center; color: var(--rc-ink3); font-variant-numeric: tabular-nums; }
.app-shell .rc-songs span { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.app-shell .rc-songs strong, .app-shell .rc-songs small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-songs strong { font-size: 14px; } .app-shell .rc-songs small { font-size: 12px; color: var(--rc-ink3); }
.app-shell .rc-songs em { font-style: normal; font-size: 12px; color: var(--rc-ink2); white-space: nowrap; }
.app-shell .rc-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px; }
.app-shell .rc-tags span { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 99px; background: rgba(61,220,132,.12); font-size: 13px; font-weight: 600; }
.app-shell .rc-tags em { font-style: normal; font-size: 11.5px; color: var(--rc-ink3); }

.app-shell .rc-records { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
.app-shell .rc-records > div { padding: 14px; border-radius: 16px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.app-shell .rc-records__hot { background: linear-gradient(135deg, rgba(255,90,60,.22), rgba(255,90,60,.05)); }
.app-shell .rc-records__cold { background: linear-gradient(135deg, rgba(80,140,255,.22), rgba(80,140,255,.05)); }
.app-shell .rc-records span { font-size: 11.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--rc-ink3); }
.app-shell .rc-records strong { font: 800 28px/1.1 var(--f-display); }
.app-shell .rc-records__hot strong { color: #ffb0a0; } .app-shell .rc-records__cold strong { color: #b0ccff; }
.app-shell .rc-records em { font-style: normal; font-size: 12px; color: var(--rc-ink2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-temps { display: flex; gap: 4px; height: 130px; }
.app-shell .rc-temps > div { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.app-shell .rc-temps i { position: relative; flex: 1; }
.app-shell .rc-temps i span { position: absolute; left: 50%; width: 8px; margin-left: -4px; border-radius: 8px; background: linear-gradient(0deg, #5c9dff, #ff7a5c); }
.app-shell .rc-temps i b { position: absolute; left: 50%; width: 12px; height: 12px; margin: 0 0 -6px -6px; border-radius: 50%; background: #fff; border: 2px solid #0b0a14; }
.app-shell .rc-temps em { font-style: normal; text-align: center; font-size: 10.5px; color: var(--rc-ink3); text-transform: capitalize; }
.app-shell .rc-people--board > div { padding: 2px 0; }
.app-shell .rc-people--board b { background: linear-gradient(90deg, #ff7a59, #ffc145); }

.app-shell .rc-recs { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.app-shell .rc-recs li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 10px; padding: 10px 0; border-bottom: 1px solid var(--rc-line); }
.app-shell .rc-recs li:last-child { border-bottom: 0; }
.app-shell .rc-recs span { grid-column: 1 / -1; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--rc-ink3); }
.app-shell .rc-recs strong { font-size: 15px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-transform: none; }
.app-shell .rc-recs em { font-style: normal; font-size: 13px; color: var(--rc-ink2); white-space: nowrap; }

.app-shell .rc-foot { padding: 26px clamp(16px, 4vw, 40px) 0; display: grid; gap: 6px; font-size: 12.5px; color: var(--rc-ink3); max-width: 900px; }
.app-shell .rc-tip { position: fixed; z-index: 10; transform: translate(-50%, calc(-100% - 14px)); padding: 7px 11px; border-radius: 10px; background: #fff; color: #0b0a14; font-size: 12.5px; font-weight: 600; white-space: nowrap; pointer-events: none; box-shadow: 0 8px 24px rgba(0,0,0,.4); }


/* refreshing and customizing */
.app-shell .rc-board__progress { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(255,255,255,.06); }
.app-shell .rc-board__progress span { display: block; height: 100%; background: linear-gradient(90deg, #8b6cff, #ff5ca8); transition: width .3s ease; }
.app-shell .rc-board--busy :is(.rc-kpis, .rc-grid) { opacity: .45; transition: opacity .3s ease; pointer-events: none; }
.app-shell .rc-custom { position: absolute; inset: 0; z-index: 8; display: flex; justify-content: flex-end; background: rgba(5,4,12,.55); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); animation: rc-fade .25s ease backwards; }
.app-shell .rc-custom__card { width: min(100%, 520px); height: 100%; display: flex; flex-direction: column; background: #12101e; border-left: 1px solid var(--rc-line); box-shadow: -20px 0 60px rgba(0,0,0,.5); animation: rc-slide-in .4s cubic-bezier(.2,.85,.25,1) backwards; }
.app-shell .rc-custom__head { display: flex; align-items: center; gap: 8px; padding: calc(16px + env(safe-area-inset-top)) 18px 14px; border-bottom: 1px solid var(--rc-line); }
.app-shell .rc-custom__head h2 { flex: 1; font: 800 22px/1.1 var(--f-display); letter-spacing: -.02em; }
.app-shell .rc-custom__body { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 6px 18px calc(30px + env(safe-area-inset-bottom)); }
.app-shell .rc-custom__body h4 { margin: 18px 0 10px; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--rc-ink3); }
.app-shell .rc-custom__sections { display: flex; flex-wrap: wrap; gap: 7px; }
.app-shell .rc-custom__sections button { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 13px; border-radius: 99px; border: 1px solid var(--rc-line); background: transparent; color: var(--rc-ink3) !important; font-size: 13.5px; font-weight: 600; cursor: pointer; text-decoration: line-through; text-decoration-color: rgba(255,255,255,.25); }
.app-shell .rc-custom__sections button[aria-pressed="true"] { background: rgba(139,108,255,.2); border-color: rgba(139,108,255,.5); color: #fff !important; text-decoration: none; }
.app-shell .rc-custom__note { font-size: 13px; line-height: 1.45; color: var(--rc-ink2); margin-bottom: 12px; }
.app-shell .rc-custom__tools { position: sticky; top: -6px; z-index: 1; display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 0; background: #12101e; }
.app-shell .rc-custom__tools input { flex: 1; min-width: 160px; height: 38px; padding: 0 14px; border-radius: 99px; border: 1px solid var(--rc-line); background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: 14px; outline: none; }
.app-shell .rc-custom__tools input:focus { border-color: rgba(139,108,255,.7); }
.app-shell .rc-custom__group { margin-top: 14px; }
.app-shell .rc-custom__group h5 { display: flex; justify-content: space-between; margin: 0 0 6px; font: 700 15px/1.2 var(--f-display); }
.app-shell .rc-custom__group h5 em { font-style: normal; font-size: 12px; font-weight: 600; color: var(--rc-ink3); }
.app-shell .rc-custom__item { position: relative; display: flex; align-items: center; gap: 12px; padding: 9px 2px; border-bottom: 1px solid var(--rc-line); cursor: pointer; }
.app-shell .rc-custom__item > span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.app-shell .rc-custom__item strong { font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-custom__item small { font-size: 11.5px; color: var(--rc-ink3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.app-shell .rc-custom__item small b { margin-left: 8px; padding: 1px 7px; border-radius: 99px; background: rgba(255,92,168,.2); color: #ffc2dc; font-weight: 600; }
.app-shell .rc-custom__item input { position: absolute; opacity: 0; pointer-events: none; }
.app-shell .rc-custom__item i { flex: none; position: relative; width: 42px; height: 24px; border-radius: 99px; background: rgba(255,255,255,.14); transition: background .2s ease; }
.app-shell .rc-custom__item i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .2s ease; }
.app-shell .rc-custom__item input:checked + i { background: linear-gradient(135deg, #8b6cff, #ff5ca8); }
.app-shell .rc-custom__item input:checked + i::after { transform: translateX(18px); }
.app-shell .rc-custom__item input:focus-visible + i { outline: 2px solid #fff; outline-offset: 2px; }
.app-shell .rc-custom__reset { margin-top: 22px; }
@keyframes rc-slide-in { from { transform: translateX(40px); opacity: 0; } }

/* memory: what HomeDeck kept, what Home Assistant has, what is to come */
.app-shell .rc-range { position: absolute; top: 6px; left: 50%; z-index: 2; translate: -50% 0; display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 99px; background: rgba(0,0,0,.28); border: 1px solid rgba(255,255,255,.16); font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,.85); white-space: nowrap; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.app-shell .rc-cover { width: 100%; max-width: 460px; }
.app-shell .rc-card2 .rc-cover { max-width: none; margin: 14px 0 6px; }
.app-shell .rc-cover__bar { position: relative; height: 16px; border-radius: 99px; background: rgba(255,255,255,.08); overflow: hidden; }
.app-shell .rc-cover__bar i { position: absolute; top: 0; bottom: 0; transform-origin: left; animation: rc-bar 1.1s cubic-bezier(.2,.85,.25,1) backwards; animation-delay: .6s; }
.app-shell .rc-cover__bar b { position: absolute; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 8px #fff; }
.app-shell .rc-cover__saved { background: linear-gradient(90deg, #ff5ca8, #c45cff); }
.app-shell .rc-cover__ha { background: linear-gradient(90deg, #8b6cff, #5cc8ff); }
.app-shell .rc-cover__ahead { background: repeating-linear-gradient(135deg, rgba(255,255,255,.14) 0 6px, transparent 6px 12px); }
.app-shell .rc-cover__months { display: grid; grid-template-columns: repeat(12, 1fr); margin-top: 6px; }
.app-shell .rc-cover__months em { font-style: normal; font-size: 10.5px; font-weight: 600; color: var(--rc-ink3); text-align: center; }
.app-shell .rc-cover__legend { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 14px; margin-top: 10px; font-size: 12px; color: var(--rc-ink2); }
.app-shell .rc-card2 .rc-cover__legend { justify-content: flex-start; }
.app-shell .rc-cover__legend span { display: inline-flex; align-items: center; gap: 6px; }
.app-shell .rc-cover__legend i { width: 14px; height: 8px; border-radius: 4px; position: static; animation: none; }
.app-shell .rc-card--memory { max-width: 460px; }
.app-shell .rc-card--memory p { margin-top: 2px; color: rgba(255,255,255,.9); line-height: 1.45; }
.app-shell .rc-card2--memory { background: linear-gradient(135deg, rgba(139,108,255,.14), rgba(255,92,168,.06)); border-color: rgba(139,108,255,.28); }
.app-shell .rc-memory__lead { font-size: 14px; line-height: 1.5; color: var(--rc-ink2); max-width: 70ch; }
.app-shell .rc-memory__note { margin-top: 10px; font-size: 14.5px; line-height: 1.5; font-weight: 600; max-width: 70ch; }
@keyframes rc-spin { to { transform: rotate(360deg); } }
@keyframes rc-beat { 0%, 100% { box-shadow: 0 calc(var(--u)*1.2) calc(var(--u)*4) rgba(91,47,214,.55), 0 0 0 0 rgba(157,123,255,.55); } 50% { box-shadow: 0 calc(var(--u)*1.2) calc(var(--u)*4) rgba(91,47,214,.55), 0 0 0 12px rgba(157,123,255,0); } }
@keyframes rc-fade { from { opacity: 0; } }
@keyframes rc-up { from { opacity: 0; transform: translateY(26px) scale(.97); filter: blur(6px); } }
@keyframes rc-digit { from { opacity: 0; transform: translateY(60%) rotateX(80deg) scale(.6); filter: blur(10px); } }
@keyframes rc-fill { from { width: 0; } to { width: 100%; } }
@keyframes rc-grow { from { transform: scaleY(0); opacity: 0; } }
@keyframes rc-bar { from { transform: scaleX(0); } }
@keyframes rc-ray { from { opacity: 0; stroke-dasharray: 0 200; } to { stroke-dasharray: 200 0; } }
@keyframes rc-eq { 0% { transform: scaleY(.15); } 100% { transform: scaleY(1); } }
@keyframes rc-orbit { 0%, 100% { transform: translate(-18px, 0) scale(.8); } 33% { transform: translate(14px, -16px) scale(1); } 66% { transform: translate(10px, 18px) scale(.9); } }
@keyframes rc-drift1 { to { transform: translate(18vmax, 12vmax) scale(1.15); } }
@keyframes rc-drift2 { to { transform: translate(-16vmax, -10vmax) scale(1.2); } }
@keyframes rc-drift3 { to { transform: translate(-30vmax, -14vmax) scale(.8); } }
@media (prefers-reduced-motion: reduce) {
  .app-shell .rc *, .app-shell .rc-fab, .app-shell .rc-fab__ring { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
  .app-shell .rc-bars i.rc-bars--run { animation-duration: 9s !important; }
}
`;
