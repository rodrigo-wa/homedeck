// The Mobile layout (Pro), made for phones (screens/layouts/MobileLayout.tsx): a big clock and greeting,
// the rooms as glowing bubbles, "Now" cards, a floating tab island and rooms as sheets over Home.
// Sizes are in px, as it is drawn for a phone in the hand; on a wider screen it stays a phone-wide column.
// Everything is scoped to .view-mobile, so the other layouts never see it.
export const themeMobile = String.raw`
.app-shell.view-mobile > .screen.mb {
  position: relative; z-index: 1; width: 100%; max-width: 560px; margin: 0 auto; gap: 0;
  padding: 0 0 calc(104px + env(safe-area-inset-bottom)); font-size: 15px;
}
.app-shell.view-mobile .edit-fab { display: none; }
/* Phone sizes and two columns of cards on any screen, so it looks the same on a computer as in the hand. */
.app-shell.view-mobile > .screen.mb, .app-shell.view-mobile .mb-sheet { --u: calc(6.6px * var(--hd-ui, 1)); }
.app-shell.view-mobile .home-grid.mb-grid { flex: none; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(calc(var(--u)*22), auto); }
/* With a half-height card the rows are halves too, and every other card spans two of them. */
.app-shell.view-mobile .home-grid.mb-grid.hd-grid--halves { grid-auto-rows: minmax(calc(var(--u)*10.1), auto); }
.app-shell .mb-stage {
  display: flex; flex-direction: column; gap: 22px; padding: 12px 16px 0;
  transition: transform .5s cubic-bezier(.2,.8,.2,1), filter .5s ease, border-radius .5s ease;
}
.app-shell .mb--sheet .mb-stage { transform: scale(.93); filter: brightness(.55) saturate(.8); border-radius: 28px; pointer-events: none; }

/* ---------- Top: edit, then weather, people and settings ---------- */
.app-shell .mb-top { display: flex; align-items: center; gap: 10px; min-height: 44px; }
.app-shell .mb-top .context-header { flex: 0 1 auto; height: auto; min-height: 0; margin: 0 0 0 auto; padding: 0; }
.app-shell .mb-round {
  flex: none; width: 40px; height: 40px; display: grid; place-items: center; padding: 0; border-radius: 50%;
  border: 1px solid var(--hd-frame, var(--line)); background: var(--glass); color: var(--ink); cursor: pointer;
  backdrop-filter: blur(18px) saturate(1.3); -webkit-backdrop-filter: blur(18px) saturate(1.3); transition: transform .15s ease, background .2s ease;
}
.app-shell .mb-round:active { transform: scale(.9); }
.app-shell .mb-round--on { background: #fff; color: #1d1a17; border-color: transparent; }

/* ---------- The greeting and the big clock ---------- */
.app-shell .mb-hero { display: flex; flex-direction: column; padding: 6px 4px 0; }
.app-shell .mb-hero__hello { color: var(--ink-2); font: 600 17px/1.2 var(--f-body); }
.app-shell .mb-hero__time {
  margin-top: 2px; font: 600 clamp(68px, 23vw, 104px)/.92 var(--f-display); letter-spacing: -.05em; font-variant-numeric: tabular-nums;
  background: linear-gradient(175deg, var(--ink) 35%, color-mix(in srgb, var(--ink) 50%, var(--on))); -webkit-background-clip: text; background-clip: text; color: transparent;
  text-shadow: none; filter: drop-shadow(0 6px 24px rgba(0,0,0,.25));
}
.app-shell .mb-hero__line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 9px; margin: 10px 0 0; color: var(--ink-2); font: 500 15px/1.35 var(--f-body); }
.app-shell .mb-hero__line i { width: 5px; height: 5px; border-radius: 50%; background: var(--on); box-shadow: 0 0 8px var(--on); }
.app-shell .mb-title { padding: 6px 4px 0; }
.app-shell .mb-title span { color: var(--ink-2); font: 600 14px/1.2 var(--f-body); }
.app-shell .mb-title h1 { margin: 4px 0 0; font: 700 42px/1 var(--f-display); letter-spacing: -.035em; }

/* ---------- Rooms as bubbles: the ring glows while a light is on ---------- */
.app-shell .mb-bubbles { display: flex; gap: 12px; margin: 0 -16px; padding: 4px 16px 4px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: 16px; scrollbar-width: none; }
.app-shell .mb-bubbles::-webkit-scrollbar, .app-shell .mb-now__row::-webkit-scrollbar, .app-shell .mb-island::-webkit-scrollbar { display: none; }
.app-shell .mb-bubble { flex: none; width: 72px; display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 0; border: 0; background: none; color: var(--ink-2); cursor: pointer; scroll-snap-align: start; -webkit-tap-highlight-color: transparent; }
.app-shell .mb-bubble__ring { position: relative; width: 68px; height: 68px; padding: 5px; border-radius: 50%; transition: transform .2s ease; }
.app-shell .mb-bubble__ring::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: color-mix(in srgb, var(--ink) 20%, transparent); }
.app-shell .mb-bubble--lit .mb-bubble__ring::before { background: conic-gradient(from 0deg, var(--on), #ff8a5c, #ff5fa2, #ffb84d, var(--on)); box-shadow: 0 0 20px color-mix(in srgb, var(--on) 45%, transparent); }
.app-shell .mb-bubble:active .mb-bubble__ring { transform: scale(.9); }
.app-shell .mb-bubble__face {
  position: relative; width: 100%; height: 100%; display: grid; place-items: center; border-radius: 50%; color: var(--ink);
  background: color-mix(in srgb, var(--ambient-4, #17121c) 90%, #fff); box-shadow: 0 0 0 2.5px var(--ambient-4, #17121c);
  transition: background .5s ease, color .5s ease;
}
.app-shell .mb-bubble--lit .mb-bubble__face { color: var(--on); background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--on) 30%, var(--ambient-4, #17121c)), var(--ambient-4, #17121c) 75%); }
.app-shell .mb-bubble__ring em { position: absolute; right: -2px; bottom: -2px; min-width: 22px; height: 22px; padding: 0 6px; display: grid; place-items: center; border-radius: 99px; background: var(--on); color: #2a1f05; box-shadow: 0 0 0 2.5px var(--ambient-4, #17121c); font: 800 12px/1 var(--f-body); font-style: normal; }
.app-shell .mb-bubbles--editing em { background: #ff453a; color: #fff; padding: 0; width: 22px; }
.app-shell .mb-bubbles--editing .mb-bubble--off em { background: #34c759; }
.app-shell .mb-bubbles--editing .mb-bubble--off .mb-bubble__face, .app-shell .mb-bubbles--editing .mb-bubble--off .mb-bubble__name { opacity: .4; }
.app-shell .mb-bubble__name { max-width: 100%; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 600 12.5px/1.2 var(--f-body); }
.app-shell .mb-bubble--lit .mb-bubble__name, .app-shell .mb-bubble--open .mb-bubble__name { color: var(--ink); }

/* ---------- Now: what is on in the house ---------- */
.app-shell .mb-label { display: flex; align-items: center; gap: 8px; margin: 0 0 10px 2px; color: var(--ink-2); font: 700 12.5px/1 var(--f-body); letter-spacing: .1em; text-transform: uppercase; }
.app-shell .mb-label b { min-width: 20px; height: 20px; padding: 0 6px; display: inline-grid; place-items: center; border-radius: 99px; background: var(--on); color: #2a1f05; font-size: 11.5px; letter-spacing: 0; }
.app-shell .mb-now__row { display: flex; gap: 10px; margin: 0 -16px; padding: 2px 16px 10px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding: 16px; scrollbar-width: none; }
.app-shell .mb-nowcard {
  position: relative; flex: none; width: 150px; min-height: 124px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
  padding: 14px; border: 0; border-radius: calc(24px*var(--hd-r,1)); overflow: hidden; background: var(--paper); color: var(--paper-ink); text-align: left; cursor: pointer;
  scroll-snap-align: start; box-shadow: 0 12px 30px rgba(0,0,0,.28); transition: transform .15s ease;
  -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; text-shadow: none;
}
.app-shell .mb-nowcard:active { transform: scale(.95); }
.app-shell .mb-now__hide { width: 24px; height: 24px; padding: 0; display: grid; place-items: center; border: 0; border-radius: 50%; background: #ff453a; color: #fff; cursor: pointer; }
.app-shell .mb-now--editing .hd-hidden-tray { margin: 4px 0 14px; }
.app-shell .mb-nowcard > .mb-now__hide { position: absolute; z-index: 2; top: 12px; right: 12px; }
.app-shell .mb-nowcard > span { position: relative; z-index: 1; }
.app-shell .mb-nowcard__icon { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; background: rgba(0,0,0,.07); color: var(--on-deep); }
.app-shell .mb-nowcard__icon svg { width: 22px; height: 22px; }
.app-shell .mb-nowcard__copy { min-width: 0; }
.app-shell .mb-nowcard__copy b { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font: 700 15px/1.2 var(--f-body); }
.app-shell .mb-nowcard__copy small { display: block; margin-top: 3px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--paper-ink-2); font: 500 12.5px/1.25 var(--f-body); }
.app-shell .mb-nowcard__power { position: absolute !important; top: 12px; right: 12px; width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: rgba(0,0,0,.08); }
.app-shell .mb-nowcard__art { position: absolute !important; inset: 0; z-index: 0 !important; background-size: cover; background-position: center; }
.app-shell .mb-nowcard__art::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,8,14,.15), rgba(10,8,14,.82)); }
.app-shell .mb-nowcard:has(.mb-nowcard__art), .app-shell .mb-nowcard--alert { color: #fff; }
.app-shell :is(.mb-nowcard:has(.mb-nowcard__art), .mb-nowcard--alert) .mb-nowcard__copy small { color: rgba(255,255,255,.78); }
.app-shell :is(.mb-nowcard:has(.mb-nowcard__art), .mb-nowcard--alert) :is(.mb-nowcard__icon, .mb-nowcard__power) { background: rgba(255,255,255,.2); color: #fff; }
.app-shell .mb-nowcard--alert { background: linear-gradient(150deg, #ff7f6e, #d93d4a); }
.app-shell .mb-calm { display: flex; align-items: center; gap: 10px; margin: 0; padding: 16px 18px; border-radius: calc(20px*var(--hd-r,1)); border: 1px solid var(--hd-frame, var(--line)); background: var(--glass); color: var(--ink-2); font: 500 15px/1.3 var(--f-body); }

/* ---------- The small bar at the top, once the clock has scrolled away ---------- */
.app-shell .mb-bar { position: fixed; left: 0; right: 0; top: 0; z-index: 30; display: flex; justify-content: center; padding: calc(env(safe-area-inset-top) + 8px) 16px 0; opacity: 0; transform: translateY(-14px); pointer-events: none; transition: opacity .25s ease, transform .3s cubic-bezier(.2,.8,.2,1); }
.app-shell .mb-bar--on { opacity: 1; transform: none; }
.app-shell .mb-bar--on button { pointer-events: auto; }
.app-shell .mb-bar button {
  display: flex; align-items: baseline; gap: 8px; max-width: 100%; padding: 10px 18px; border-radius: 99px; border: 1px solid rgba(255,255,255,.14); cursor: pointer;
  background: color-mix(in srgb, var(--ambient-4, #17121c) 70%, transparent); color: var(--ink); box-shadow: 0 8px 24px rgba(0,0,0,.3);
  backdrop-filter: blur(22px) saturate(1.5); -webkit-backdrop-filter: blur(22px) saturate(1.5);
}
.app-shell .mb-bar b { flex: none; font: 650 15px/1 var(--f-display); }
.app-shell .mb-bar small { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--ink-2); font: 500 12.5px/1 var(--f-body); }

/* ---------- The tab island at the thumb ---------- */
.app-shell .mb-island {
  position: fixed; left: 50%; bottom: calc(14px + env(safe-area-inset-bottom)); z-index: 25; transform: translateX(-50%);
  display: flex; gap: 4px; max-width: min(calc(100% - 24px), 536px); padding: 6px; border-radius: 99px; overflow-x: auto; scrollbar-width: none;
  background: color-mix(in srgb, var(--ambient-4, #17121c) 72%, transparent); border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 18px 44px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.12);
  backdrop-filter: blur(26px) saturate(1.6); -webkit-backdrop-filter: blur(26px) saturate(1.6);
}
.app-shell .mb-tab {
  flex: none; display: inline-flex; align-items: center; justify-content: center; height: 48px; min-width: 48px; padding: 0 13px; border: 0; border-radius: 99px;
  background: none; color: var(--ink-2); cursor: pointer; text-shadow: none;
  transition: background .4s cubic-bezier(.2,.8,.2,1), color .25s ease, padding .4s cubic-bezier(.2,.8,.2,1), transform .15s ease;
}
.app-shell .mb-tab:active { transform: scale(.92); }
.app-shell .mb-tab span { max-width: 0; overflow: hidden; white-space: nowrap; opacity: 0; font: 700 14px/1 var(--f-body); transition: max-width .45s cubic-bezier(.2,.8,.2,1), opacity .3s ease, margin .45s cubic-bezier(.2,.8,.2,1); }
.app-shell .mb-tab--on { padding: 0 18px 0 15px; background: var(--paper); color: var(--paper-ink); box-shadow: 0 4px 16px rgba(0,0,0,.25); }
.app-shell .mb-tab--on span { max-width: 150px; margin-left: 8px; opacity: 1; }

/* ---------- A room as a sheet over Home ---------- */
/* A details sheet or window opens inside the stage (it has a transform), under the island: while one is
   open the island and the compact bar step aside, so nothing covers it. */
.app-shell.view-mobile:has(.hd-sheet-backdrop, .hd-player, .weather-modal, .entity-modal) :is(.mb-island, .mb-bar) { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .2s ease, visibility 0s .2s; }
.app-shell .mb-sheet { position: fixed; inset: 0; z-index: 40; }
.app-shell .mb-sheet__scrim { position: absolute; inset: 0; background: rgba(4,3,8,.3); transition: opacity .26s ease; }
.app-shell .mb-sheet__card {
  position: absolute; left: 0; right: 0; bottom: 0; top: calc(env(safe-area-inset-top) + 46px); max-width: 560px; margin: 0 auto;
  display: flex; flex-direction: column; overflow: hidden; border-radius: 30px 30px 0 0;
  background: radial-gradient(circle at 85% 0%, var(--ambient-1, #4a2a3a) 0, transparent 55%), radial-gradient(circle at 0% 100%, var(--ambient-2, #2a2a4a) 0, transparent 55%), var(--ambient-4, #17121c);
  box-shadow: 0 -20px 60px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.16);
  transition: transform .4s cubic-bezier(.2,.8,.2,1), opacity .4s ease;
}
.app-shell .mb-sheet__card::before {
  content: ""; position: absolute; left: -20%; right: -20%; top: -140px; height: 340px; pointer-events: none; opacity: 0; transition: opacity .9s ease;
  background: radial-gradient(ellipse at 50% 45%, color-mix(in srgb, var(--on) 42%, transparent), transparent 65%);
}
.app-shell .mb-sheet__card--lit::before { opacity: 1; }
.app-shell .mb-sheet--closing .mb-sheet__card { transform: translateY(105%) !important; transition: transform .26s cubic-bezier(.4,0,1,1) !important; }
.app-shell .mb-sheet--closing .mb-sheet__scrim { opacity: 0; }
.app-shell .mb-sheet__head { position: relative; flex: none; padding: 8px 18px 18px; touch-action: none; user-select: none; -webkit-user-select: none; cursor: grab; }
.app-shell .mb-sheet__grab { display: block; width: 42px; height: 5px; margin: 0 auto 6px; border-radius: 99px; background: rgba(255,255,255,.35); }
.app-shell .mb-sheet__top { display: grid; grid-template-columns: 40px 1fr 40px; align-items: center; min-height: 40px; }
.app-shell .mb-sheet__top > .mb-round:first-child:not(:last-child) { grid-column: 1; }
.app-shell .mb-sheet__top > .mb-round:last-child { grid-column: 3; }
.app-shell .mb-sheet__dots { grid-column: 2; display: flex; justify-content: center; gap: 5px; overflow: hidden; }
.app-shell .mb-sheet__dots i { flex: none; width: 6px; height: 6px; border-radius: 99px; background: rgba(255,255,255,.28); transition: width .35s cubic-bezier(.2,.8,.2,1), background .35s ease; }
.app-shell .mb-sheet__dots i.mb-on { width: 20px; background: var(--ink); }
.app-shell .mb-sheet__hero { display: flex; align-items: center; gap: 14px; margin-top: 14px; }
.app-shell .mb-sheet__icon { flex: none; width: 60px; height: 60px; display: grid; place-items: center; border-radius: calc(20px*var(--hd-r,1)); background: rgba(255,255,255,.1); color: var(--ink); transition: background .5s ease, color .5s ease, box-shadow .5s ease; }
.app-shell .mb-sheet__card--lit .mb-sheet__icon { background: var(--on); color: #2a1f05; box-shadow: 0 0 36px color-mix(in srgb, var(--on) 60%, transparent); }
.app-shell .mb-sheet__hero > div { flex: 1; min-width: 0; }
.app-shell .mb-sheet__hero h2 { margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 700 28px/1.2 var(--f-display); letter-spacing: -.025em; }
.app-shell .mb-sheet__hero h2.mb-long { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; white-space: normal; overflow-wrap: anywhere; font-size: 23px; }
.app-shell .mb-sheet__hero p { margin: 5px 0 0; color: var(--ink-2); font: 500 14px/1.3 var(--f-body); }
.app-shell .mb-switch { flex: none; position: relative; width: 66px; height: 38px; padding: 0; border: 0; border-radius: 99px; background: rgba(255,255,255,.16); cursor: pointer; transition: background .3s ease, box-shadow .3s ease; }
.app-shell .mb-switch i { position: absolute; left: 3px; top: 3px; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: #fff; color: #7a7266; box-shadow: 0 2px 8px rgba(0,0,0,.35); transition: transform .4s cubic-bezier(.3,1.4,.5,1), color .3s ease; }
.app-shell .mb-switch--on { background: var(--on); box-shadow: 0 0 22px color-mix(in srgb, var(--on) 50%, transparent); }
.app-shell .mb-switch--on i { transform: translateX(28px); color: var(--on-deep); }
.app-shell .mb-sheet__body { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px; overflow-y: auto; overscroll-behavior: contain; padding: 2px 16px calc(28px + env(safe-area-inset-bottom)); }

/* The sheet, the bar and the island are dark glass: their text stays white whatever the text color. */
.app-shell.hd-text :is(.mb-sheet, .mb-island, .mb-bar) { --ink: #fff; --ink-2: rgba(255,255,255,.72); --ink-3: rgba(255,255,255,.5); }
.app-shell.hd-text .mb-hero__time { filter: none; }

/* ---------- Motion (off when motion is turned down) ---------- */
.app-shell.hd-motion .mb-hero__hello { animation: mb-rise .6s cubic-bezier(.2,.8,.2,1) both; }
.app-shell.hd-motion .mb-hero__time { animation: mb-rise .7s .06s cubic-bezier(.2,.8,.2,1) both; }
.app-shell.hd-motion .mb-hero__line, .app-shell.hd-motion .mb-title { animation: mb-rise .7s .12s cubic-bezier(.2,.8,.2,1) both; }
.app-shell.hd-motion .mb-bubble { animation: mb-pop .55s calc(var(--i)*45ms + .1s) cubic-bezier(.3,1.3,.5,1) both; }
.app-shell.hd-motion .mb-bubble--lit .mb-bubble__ring::before { animation: mb-spin 7s linear infinite; }
.app-shell.hd-motion .mb-now--enter .mb-nowcard { animation: mb-pop .55s calc(var(--i)*55ms + .2s) cubic-bezier(.3,1.25,.5,1) backwards; }
.app-shell.hd-motion .mb-body { animation: mb-rise .5s .1s cubic-bezier(.2,.8,.2,1) backwards; }
.app-shell.hd-motion .mb-island { animation: mb-island .7s .2s cubic-bezier(.2,.9,.25,1.15) backwards; }
.app-shell.hd-motion .mb-sheet__card { animation: mb-sheet-in .55s cubic-bezier(.2,.9,.25,1) backwards; }
.app-shell.hd-motion .mb-sheet__scrim { animation: mb-fade .35s ease backwards; }
.app-shell.hd-motion [data-enter="right"]:is(.mb-sheet__hero, .mb-sheet__body) { animation: mb-from-right .4s cubic-bezier(.2,.8,.2,1) backwards; }
.app-shell.hd-motion [data-enter="left"]:is(.mb-sheet__hero, .mb-sheet__body) { animation: mb-from-left .4s cubic-bezier(.2,.8,.2,1) backwards; }
@keyframes mb-rise { from { opacity: 0; transform: translateY(14px); } }
@keyframes mb-pop { from { opacity: 0; transform: translateY(10px) scale(.85); } }
@keyframes mb-spin { to { transform: rotate(1turn); } }
@keyframes mb-fade { from { opacity: 0; } }
@keyframes mb-island { from { opacity: 0; transform: translate(-50%, 40px) scale(.9); } }
@keyframes mb-sheet-in { from { transform: translateY(100%); } }
@keyframes mb-from-right { from { opacity: 0; transform: translateX(46px); } }
@keyframes mb-from-left { from { opacity: 0; transform: translateX(-46px); } }

/* ---------- Its drawing in the layout picker: a phone ---------- */
:is(.app-shell, .onboarding-screen) .lp-thumb--mobile { justify-content: center; padding: 6px 0; }
:is(.app-shell, .onboarding-screen) .lp-mb { width: 36%; display: flex; flex-direction: column; gap: 3px; padding: 6px 5px 4px; border-radius: 8px; background: rgba(0,0,0,.35); box-shadow: 0 0 0 1.5px rgba(255,255,255,.4); }
:is(.app-shell, .onboarding-screen) .lp-mb-time { width: 62%; height: 8px; border-radius: 2px; background: rgba(255,255,255,.75); }
:is(.app-shell, .onboarding-screen) .lp-mb-dots { display: flex; gap: 2px; }
:is(.app-shell, .onboarding-screen) .lp-mb-dots i { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.3); }
:is(.app-shell, .onboarding-screen) .lp-mb-cards { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
:is(.app-shell, .onboarding-screen) .lp-mb-cards i { border-radius: 2px; background: rgba(255,255,255,.2); }
:is(.app-shell, .onboarding-screen) .lp-mb-island { align-self: center; width: 70%; height: 4px; border-radius: 99px; background: rgba(255,255,255,.6); }
`;
