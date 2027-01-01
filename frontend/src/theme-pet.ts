// The virtual assistant: beside the clock, in a corner of the panel and in Settings.
export const themePet = String.raw`
.app-shell .hd-pet { position: fixed; z-index: 22; pointer-events: none; }
.app-shell .hd-pet__canvas { display: block; width: 100%; height: 100%; pointer-events: auto; touch-action: none; -webkit-tap-highlight-color: transparent; }
.app-shell .hd-pet--corner { --pet-h: min(250px, 34vh, 44vw); bottom: calc(var(--dock-bottom) + var(--dock-height) + var(--u)*.6); animation: hd-pet-in .5s cubic-bezier(.2,.9,.3,1.15); }
.app-shell .hd-pet--right { right: calc(var(--u)*1.5 + env(safe-area-inset-right, 0px)); }
.app-shell .hd-pet--left { left: calc(var(--u)*1.5 + env(safe-area-inset-left, 0px)); }
.app-shell .hd-pet--corner .hd-pet__body { position: relative; width: calc(var(--pet-h)*1.42); height: var(--pet-h); }
.app-shell .hd-pet--corner.hd-pet--kids:not(.hd-pet--tells) { --pet-h: min(170px, 24vh, 32vw); }
/* It stays there, so it takes no more room than itself. */
.app-shell .hd-pet--corner.hd-pet--kids:not(.hd-pet--tells) .hd-pet__body { width: calc(var(--pet-h)*.92); }
@keyframes hd-pet-in { from { opacity: 0; transform: translateY(24px); } }
.app-shell .hd-pet__says { pointer-events: auto; position: absolute; left: var(--head-x); bottom: calc(100% - var(--head-y) + 12px); translate: calc(-50% + var(--aside, 0px)) var(--down, 0px); transform-origin: calc(50% - var(--aside, 0px)) 100%; box-sizing: border-box; width: max-content; min-width: 150px; max-width: min(320px, calc(100vw - 24px)); isolation: isolate; display: flex; flex-direction: column; padding: 15px 17px; border-radius: 22px; background: #fffaf2; color: #2b2320; box-shadow: 0 14px 40px rgba(0,0,0,.32); animation: hd-pet-says .35s .12s cubic-bezier(.2,.9,.3,1.1) backwards; }
.app-shell .hd-pet__says::after { content: ""; position: absolute; bottom: -7px; left: calc(50% - var(--aside, 0px) - 11px); width: 22px; height: 22px; border-radius: 0 0 6px 0; background: inherit; rotate: 45deg; z-index: -1; }
@keyframes hd-pet-says { from { opacity: 0; transform: scale(.92); } }
.app-shell .hd-pet__text strong { font: 700 17px/1.25 var(--f-body); overflow-wrap: anywhere; }
.app-shell .hd-pet__text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.app-shell .hd-pet__text span { font: 500 14.5px/1.35 var(--f-body); color: #6d5f57; }
.app-shell .hd-pet__says--alarm { background: #c8372d; color: #fff; }
.app-shell .hd-pet__says--alarm .hd-pet__text span { color: rgba(255,255,255,.86); }
.app-shell .hd-pet__do { display: flex; gap: 8px; margin-top: 9px; }
.app-shell .hd-pet__do button { display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-height: 42px; padding: 0 17px; border: 0; border-radius: 21px; font: 650 15px/1 var(--f-body); cursor: pointer; }
.app-shell .hd-pet__do .hd-pet__act { background: #d96f52; color: #fff; }
.app-shell .hd-pet__do .hd-pet__act:disabled { opacity: .6; }
.app-shell .hd-pet__do .hd-pet__ok { background: rgba(43,35,32,.09); color: inherit; }
.app-shell .hd-pet__do .hd-pet__later { background: rgba(43,35,32,.09); color: inherit; white-space: nowrap; }
.app-shell .hd-pet__more { align-self: flex-start; display: inline-flex; align-items: center; gap: 3px; min-height: 34px; margin: 6px 0 -8px -6px; padding: 0 6px; border: 0; background: none; color: #a4553c; font: 650 13.5px/1 var(--f-body); cursor: pointer; }
.app-shell .hd-pet--clock .hd-pet__more { font-size: 15px; }
.app-shell .hd-pet__act + .hd-pet__ok { padding: 0 13px; }
.app-shell .hd-pet__act + .hd-pet__ok > span { display: none; }
.app-shell .hd-pet__says--alarm .hd-pet__do .hd-pet__ok { background: rgba(255,255,255,.2); }
/* Windows, the full-screen player and cameras come first. */
.app-shell:has(.hd-sheet-backdrop, .hd-player, .hd-camera, .hd-camera__full, .hd-doorbell, .rc, .rc-custom) .hd-pet--corner { visibility: hidden; pointer-events: none; }
.app-shell:has(.hd-sheet-backdrop, .hd-player, .hd-camera, .hd-camera__full, .hd-doorbell, .rc, .rc-custom) .hd-pet--corner * { pointer-events: none; }
/* Beside the clock; below it on a tall screen. */
.app-shell .hd-pet--clock { z-index: 91; right: 0; bottom: 0; width: 46vw; height: 100vh; animation: hd-saver-in .8s ease; }
.app-shell .hd-pet--clock .hd-pet__body { position: absolute; left: 0; right: 0; bottom: 4vh; height: 78vh; }
.app-shell .hd-saver--pet { place-items: center start; padding-left: clamp(24px, 5vw, 90px); }
.app-shell .hd-saver--pet .hd-saver__clock { align-items: flex-start; text-align: left; }
.app-shell .hd-saver--pet .hd-saver__stage { width: 48vw; align-items: flex-start; transform-origin: 0 50%; }
.app-shell .hd-saver--pet :is(.hd-saver__rooms, .hd-saver__stats) { justify-content: flex-start; }
.app-shell .hd-saver--pet .hd-saver__time { font-size: min(16vw, 36vh, 230px); }
@media (orientation: portrait) {
  .app-shell .hd-pet--clock { width: 100vw; height: 52vh; }
  .app-shell .hd-pet--clock .hd-pet__body { bottom: 5vh; height: min(36vh, 90vw); }
  .app-shell .hd-saver--pet { place-items: start center; padding: max(6vh, env(safe-area-inset-top, 0px)) 0 0; }
  .app-shell .hd-saver--pet .hd-saver__stage { width: 100vw; margin-top: 0; align-items: center; transform-origin: 50% 0; }
  .app-shell .hd-saver--pet .hd-saver__clock { align-items: center; text-align: center; }
  .app-shell .hd-saver--pet :is(.hd-saver__rooms, .hd-saver__stats) { justify-content: center; }
  .app-shell .hd-saver--pet .hd-saver__time { font-size: min(27vw, 22vh, 220px); }
}
@media (orientation: portrait) and (max-width: 600px) {
  .app-shell .hd-pet--clock .hd-pet__body { bottom: 5.5vh; height: min(31vh, 84vw); }
}
/* It is looked at from across the room. */
.app-shell .hd-pet--clock .hd-pet__says { max-width: min(400px, calc(100vw - 24px)); padding: 18px 20px; border-radius: 26px; }
.app-shell .hd-pet--clock .hd-pet__text strong { font-size: 21px; }
.app-shell .hd-pet--clock .hd-pet__text span { font-size: 16.5px; }
.app-shell .hd-pet--clock .hd-pet__do button { min-height: 48px; border-radius: 24px; font-size: 16.5px; }
@media (max-height: 480px), (orientation: portrait) and (max-width: 600px) {
  .app-shell .hd-pet--clock .hd-pet__says { padding: 12px 15px; border-radius: 20px; }
  .app-shell .hd-pet--clock .hd-pet__text strong { font-size: 17px; }
  .app-shell .hd-pet--clock .hd-pet__text span { font-size: 14px; }
  .app-shell .hd-pet--clock .hd-pet__do button { min-height: 42px; font-size: 15px; }
}
@media (max-height: 480px) and (orientation: landscape) {
  .app-shell .hd-pet--clock .hd-pet__body { bottom: 0; height: 66vh; }
  .app-shell .hd-pet--clock .hd-pet__says { max-width: 296px; }
}
.app-shell .hd-pet__act { flex: 1; }
/* Settings */
.app-shell .cp-show { position: relative; height: min(320px, 44vh); border-radius: calc(var(--u)*2.4); overflow: hidden; background: linear-gradient(#5b6f9e, #a98fae 58%, #e0b49a); }
.app-shell .cp-show > span { position: absolute; left: 14px; top: 14px; padding: 7px 14px; border-radius: 16px; background: rgba(255,250,242,.94); color: #2b2320; font: 650 14px/1.2 var(--f-body); white-space: nowrap; pointer-events: none; }
.app-shell .cp-pets { display: grid; grid-template-columns: repeat(auto-fit, minmax(92px, 1fr)); gap: 10px; }
.app-shell .cp-pets button { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 6px 11px; border: 0; border-radius: calc(var(--u)*2); background: rgba(255,255,255,.07); color: var(--ink); font: 600 15px/1.2 var(--f-body); cursor: pointer; }
.app-shell .cp-pets button[aria-checked=true] { background: rgba(255,255,255,.92); color: #1d1a17; }
.app-shell .cp-pets :is(img, i) { width: 84px; height: 84px; object-fit: contain; }
.app-shell .cp-pets em { position: absolute; top: 7px; right: 7px; display: inline-flex; align-items: center; gap: 3px; padding: 3px 7px; border-radius: 9px; background: rgba(0,0,0,.35); color: #fff; font: 700 11px/1 var(--f-body); }
.app-shell .cp-try { display: flex; flex-direction: column; gap: 10px; }
.app-shell .cp-try b { font: 600 calc(var(--u)*1.9)/1.25 var(--f-body); }
.app-shell .cp-try > div { display: flex; flex-wrap: wrap; gap: 8px; }
.app-shell .cp-try .hd-pill { border: 0; background: rgba(255,255,255,.1); }
.app-shell .cp-try .hd-pill[aria-pressed=true] { background: rgba(255,255,255,.92); color: #1d1a17; }
.app-shell .cp-note { display: flex; align-items: center; gap: 10px; padding: 12px 15px; border: 0; border-radius: calc(var(--u)*1.8); background: rgba(255,255,255,.1); color: var(--ink); font: 500 calc(var(--u)*1.7)/1.35 var(--f-body); text-align: left; cursor: pointer; }
.app-shell .cp-news + .cp-news { margin-top: 0; }
.app-shell .cp-news { display: contents; }
.app-shell .cp-group { margin: calc(var(--u)*1.2) 0 0; font: 650 calc(var(--u)*1.75)/1.3 var(--f-body); color: var(--ink-2); }
.app-shell .cp-pro { display: inline-flex; align-items: center; gap: 4px; min-height: 34px; padding: 0 12px; border: 0; border-radius: 17px; background: rgba(255,255,255,.12); color: var(--ink); font: 700 13px/1 var(--f-body); cursor: pointer; }
.app-shell .cp-reminder { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.app-shell .cp-reminder + .cp-reminder { margin-top: 8px; }
.app-shell .cp-reminder .st-input { flex: 1 1 220px; }
.app-shell .cp-reminder .hdx-select { flex: 1 1 130px; width: auto; min-width: 0; }
.app-shell .cp-reminder .st-input:is([type=time], [type=date]) { flex: 0 1 auto; width: auto; color-scheme: dark; }
.app-shell .cp-reminder > button:last-child { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: rgba(255,255,255,.1); color: var(--ink); cursor: pointer; }
`;
