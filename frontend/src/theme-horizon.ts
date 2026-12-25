// The Horizon layout (Pro, screens/layouts/HorizonLayout.tsx): frosted glass over a living landscape. The script draws
// the landscape and one blurred picture of it (--hz-dark, --hz-lit); each card shows the part that is behind it (--hx, --hy), so
// there is no live blur. White text everywhere: the picture is made dark enough for it. Lit things are panes of light.
export const themeHorizon = String.raw`
.app-shell.view-horizon { position: relative; background: #24324a; --hz-tint: 52,70,98; --mq-bg: transparent; --mq-card: rgba(var(--hz-tint), .46); --mq-card2: rgba(255,255,255,.2); --mq-on: color-mix(in oklab, var(--on) 58%, #f0a94f);
  --hz-pane: color-mix(in oklab, var(--paper) 34%, #fff); --mq-drop: 0 calc(var(--u)*1.8) calc(var(--u)*3.4) calc(var(--u)*-2) rgba(10,16,34,.5); }
.app-shell.view-horizon > :is(.screen, .navigation-dock, .edit-fab, .rc-fab) { --ink: #fff; --ink-2: rgba(255,255,255,.92); --ink-3: rgba(255,255,255,.84); --glass-strong: rgba(var(--hz-tint), .6); }
.app-shell.view-horizon > .screen.hz { background: none; }

/* ---------- the landscape ---------- */
.app-shell .hz-land { position: absolute; z-index: 0; top: 0; left: 0; right: 0; overflow: hidden; pointer-events: none; }
.app-shell .hz-land > * { position: absolute; top: 0; left: 0; }
.app-shell .hz-land > canvas { display: block; width: 100%; }
.app-shell .hz-land > :is(.hz-sky, .hz-clouds, .hz-fall, .hz-stars) { width: 100%; height: calc(var(--hd-vh, 1vh)*100); }
.app-shell .hz-hills { height: 100%; }
/* Opening a room turns the view a little: what is near moves more than what is far. */
.app-shell .hz-hills { transform: translateX(calc(var(--hz-shift)*-1.6%)) scale(calc(1 + min(1, max(var(--hz-shift), 0 - var(--hz-shift))*9)*.045)); transform-origin: 50% calc(var(--hd-vh, 1vh)*46); }
.app-shell .hz-clouds { transform: translateX(calc(var(--hz-shift)*-.6%)) scale(1.03); }
.app-shell.hd-motion .hz-land > :is(.hz-hills, .hz-clouds) { transition: transform 1.1s cubic-bezier(.3,.7,.2,1); }
.app-shell .hz-stars i { position: absolute; width: 3px; height: 3px; border-radius: 50%; background: #fff; opacity: .75; }
.app-shell .hz-stars b { position: absolute; left: 62%; top: 6%; width: calc(var(--u)*11); height: 1.5px; border-radius: 9px; background: linear-gradient(90deg, #fff, transparent); rotate: -24deg; opacity: 0; }
.app-shell.ambient-animated .hz-stars i { animation: sk-twinkle 4.6s ease-in-out infinite; }
.app-shell.ambient-animated .hz-stars b { animation: hz-shoot 26s linear infinite 7s; }
@keyframes hz-shoot { 0% { opacity: 0; transform: translateX(0); } .6% { opacity: .9; } 3.4%, 100% { opacity: 0; transform: translateX(calc(var(--u)*-34)); } }
.app-shell .hz-fall { overflow: hidden; }
.app-shell .hz-fall > * { position: absolute; }
.app-shell .hz-fall .sk-flash { inset: 0; }
.app-shell.ambient-still .hz-fall :is(.sk-rain, .sk-snow, .sk-flash) { display: none; }

/* ---------- the glass ---------- */
.app-shell .hz :is(.device-tile, .widget-card, .hz-room, .hz-plan, .hd-add-tile, .hd-section--list) { border: 0; background-color: rgb(var(--hz-tint)); background-image: linear-gradient(155deg, rgba(255,255,255,.13), rgba(255,255,255,.02) 46%, rgba(255,255,255,.03)), var(--hz-dark); background-position: 0 0, var(--hx, 0) var(--hy, 0), var(--hx, 0) var(--hy, 0); background-size: 100% 100%, var(--hz-w) var(--hz-h), var(--hz-w) var(--hz-h); background-repeat: no-repeat;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.2), var(--mq-drop); }
.app-shell .hz :is(.device-tile--active, .widget-card--playing) { background-color: var(--hz-pane); background-image: linear-gradient(155deg, rgba(255,255,255,.3), transparent 60%), var(--hz-lit); }
.app-shell .hz :is(.device-tile--active, .widget-card--playing) { --ink-2: rgba(43,36,24,.76); --ink-3: rgba(43,36,24,.72); }
.app-shell .hz .mq-say { color: #fff; text-shadow: 0 0 calc(var(--u)*1.4) rgba(var(--hz-tint), .75); }
.app-shell .hz .spotify-card__source--other { color: var(--ink-2); }
.app-shell .hz :is(.fp-spot--reading, .hdx-segmented) { background-color: rgba(12,20,38,.42); color: #fff; }
.app-shell .hz .pc-battery { background-color: rgba(12,20,38,.5); }
.app-shell .hz .widget-card--alert { background-image: linear-gradient(rgba(196,58,48,.5), rgba(196,58,48,.42)), var(--hz-dark); }
.app-shell .hz :is(.device-tile, .hz-room)--unavailable { opacity: .5; }

/* The glass must be at its place from the first moment: its position is never animated. */
.app-shell .hz :is(.device-tile, .widget-card, .hz-room, .hz-plan) { transition: none; }
.app-shell.hd-motion .hz :is(.device-tile, .widget-card) { transition: color .3s, transform .3s, opacity .3s; }

/* ---------- a room ---------- */
.app-shell .hz-room { position: relative; box-sizing: border-box; min-width: 0; height: 100%; min-height: calc(var(--u)*18); overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: calc(var(--u)*2.2); border-radius: calc(var(--u)*3.4*var(--hd-r,1)); color: var(--ink); -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; }
.app-shell .hz-room--gone { opacity: .5; }
.app-shell .hz-room > * { position: relative; }
/* The light comes out of the lamp button and fills the pane. */
.app-shell .hz-light { --hz-in: calc(var(--u)*4.7); position: absolute !important; left: var(--hz-in); top: var(--hz-in); width: 0; height: 0; pointer-events: none; }
.app-shell .hz-light::before { content: ""; position: absolute; left: calc(var(--hz-reach)*-1); top: calc(var(--hz-reach)*-1); width: calc(var(--hz-reach)*2); height: calc(var(--hz-reach)*2); border-radius: 50%; background-color: var(--hz-pane); background-image: var(--hz-lit); background-position: calc(var(--hx, 0px) + var(--hz-reach) - var(--hz-in)) calc(var(--hy, 0px) + var(--hz-reach) - var(--hz-in)); background-size: var(--hz-w) var(--hz-h); background-repeat: no-repeat; opacity: 0; transform: scale(.04); --hz-reach: calc(var(--u)*50); }
.app-shell :is(.hz-room--big, .hz-hero) .hz-light::before { --hz-reach: calc(var(--u)*86); }
.app-shell .hz-room--lit .hz-light::before { opacity: 1; transform: none; }
.app-shell.hd-motion .hz-light::before { transition: transform .5s cubic-bezier(.5,0,.7,.5), opacity .35s .12s; }
.app-shell.hd-motion .hz-room--lit .hz-light::before { transition: transform .8s cubic-bezier(.2,.7,.2,1), opacity .22s; }
.app-shell .hz-room--lit { --ink: var(--paper-ink); --ink-2: rgba(43,36,24,.72); --ink-3: rgba(43,36,24,.6); }
.app-shell.hd-motion .hz-room { transition: color .35s; }
.app-shell .hz-open { position: absolute !important; inset: 0; z-index: 1; padding: 0; border: 0; border-radius: inherit; background: none; cursor: pointer; }
.app-shell .hz .hz-open:active { box-shadow: inset 0 0 0 999px rgba(255,255,255,.1); }
.app-shell .hz-open:focus-visible { outline-offset: calc(var(--u)*-1); }
.app-shell .hz-lamp { position: absolute !important; z-index: 2; left: calc(var(--u)*2); top: calc(var(--u)*2); display: grid; place-items: center; width: calc(var(--u)*5.4); height: calc(var(--u)*5.4); padding: 0; border: 0; border-radius: var(--hd-round,50%); background: rgba(255,255,255,.2); color: inherit; }
.app-shell button.hz-lamp { cursor: pointer; }
.app-shell button.hz-lamp::after { content: ""; position: absolute; inset: calc(var(--u)*-1); border-radius: 50%; }
.app-shell .hz-lamp svg { width: 54%; height: 54%; }
.app-shell .hz-room--lit .hz-lamp { background: var(--mq-on); color: #33210a; }
.app-shell.hd-motion .hz-lamp { transition: background .3s, color .3s, transform .35s cubic-bezier(.3,1.6,.5,1); }
.app-shell.hd-motion button.hz-lamp:active { transform: scale(.86); }
.app-shell .hz-room > strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 calc(var(--u)*2.15)/1.25 var(--f-body); }
.app-shell .hz-room > strong + span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--ink-2); font: 500 calc(var(--u)*1.75)/1.35 var(--f-body); }
.app-shell .hz-room .mq-eq { top: calc(var(--u)*3.6); right: calc(var(--u)*2.6); height: calc(var(--u)*2); color: currentColor; }
.app-shell .hz-num { font: 300 calc(var(--u)*8.4)/1 var(--f-display); letter-spacing: -.045em; font-variant-numeric: tabular-nums; margin: 0 0 calc(var(--u)*1.1) -.045em; }
.app-shell .hz-num small { margin-left: .06em; font-size: .42em; letter-spacing: 0; opacity: .62; }
.app-shell .hz-room .mq-dim--up { position: absolute; z-index: 2; top: calc(var(--u)*2.2); right: calc(var(--u)*2.2); bottom: calc(var(--u)*2.2); flex: none; width: calc(var(--u)*9.6); height: auto; border-radius: calc(var(--u)*2.8*var(--hd-r,1)); background: rgba(255,255,255,.18); touch-action: none; }
.app-shell .hz-room--lit .mq-dim--up { background: rgba(43,36,24,.11); }
.app-shell .hz-room .mq-dim--up > :is(svg, b) { display: none; }
.app-shell .hz-room .mq-dim--up > i { border-radius: calc(var(--u)*2.8*var(--hd-r,1)); }
.app-shell .hz-room .mq-dim--up > i::after { content: ""; position: absolute; left: 34%; right: 34%; top: calc(var(--u)*1.1); height: calc(var(--u)*.5); border-radius: 9px; background: rgba(70,42,8,.32); }
.app-shell.hd-motion .hz-room .mq-dim--up:not(:active) > i { transition: transform .5s cubic-bezier(.25,.9,.3,1); }
.app-shell .hz-room:has(> .mq-dim--up) > :is(strong, strong + span) { max-width: calc(100% - var(--u)*11.4); }
.app-shell .hz-room:has(> .mq-dim--up) > .mq-eq { right: calc(var(--u)*14); }
.app-shell .hz-links { position: absolute !important; z-index: 2; top: calc(var(--u)*1.8); right: calc(var(--u)*1.8); width: 52%; }
.app-shell .hz-links:empty { display: none; }
.app-shell .hz-links .hd-links { margin: 0; }
.app-shell .hz-room--big:has(> .mq-dim--up) .hz-links { right: calc(var(--u)*13.6); width: calc(100% - var(--u)*22); }
.app-shell .hz-room--lit .hd-link .ls-switch i { background: #fff; }

/* ---------- the first screen ---------- */
.app-shell .hz-home > .hd-item > :first-child { height: 100%; }
.app-shell .hz .hd-item.mq-fly { z-index: 12; position: relative; }
.app-shell.hd-motion .mq--home.hz:not(.screen--editing) .hz-home > .hd-item:not([data-flown]), .app-shell.hd-motion .mq--home.hz > .mq-row { animation: hz-rise .62s var(--mq-ease) both; }
.app-shell.hd-motion .hz-home > .hd-item:nth-child(3n+2) { animation-duration: .74s !important; }
.app-shell.hd-motion .hz-home > .hd-item:nth-child(3n) { animation-duration: .86s !important; }
.app-shell.hd-motion .hz-home > .hd-item:nth-child(n+7) { animation-duration: .92s !important; }
@keyframes hz-rise { from { opacity: 0; transform: translateY(calc(var(--u)*5)) scale(.97); } }
.app-shell .hz--away :is(.hz-home > .hd-item:not(.hz-chosen), .mq-row, .mq-head h1, .mq-say) { opacity: 0; transform: scale(.965); transition: opacity .17s, transform .17s; animation: none !important; }
.app-shell .hz--away .hz-chosen { animation: none !important; }
.app-shell .hz-home > .hd-item--wide .widget-card > strong { font-size: calc(var(--u)*4); }

/* ---------- the open room ---------- */
.app-shell .hz-hero { flex: 1; height: auto; min-height: calc(var(--u)*26); padding: calc(var(--u)*3.4); border-radius: calc(var(--u)*4.4*var(--hd-r,1)); }
.app-shell .hz-hero .hz-lamp { left: calc(var(--u)*3); top: calc(var(--u)*3); width: calc(var(--u)*7.6); height: calc(var(--u)*7.6); }
.app-shell .hz-hero .hz-light { --hz-in: calc(var(--u)*6.8); }
.app-shell .hz-hero .hz-num { font-size: calc(var(--u)*14.5); font-weight: 200; }
.app-shell .hz-hero > strong { font: 300 calc(var(--u)*3.3)/1.2 var(--f-display); letter-spacing: -.015em; }
.app-shell .hz-hero > strong + span { font-size: calc(var(--u)*2.1); }
.app-shell .hz-hero .mq-dim--up { top: calc(var(--u)*3); right: calc(var(--u)*3); bottom: calc(var(--u)*3); width: calc(var(--u)*13.5); }
.app-shell .hz-hero:has(> .mq-dim--up) > :is(strong, strong + span) { max-width: calc(100% - var(--u)*16); }
.app-shell .hz-hero:has(> .mq-dim--up) > .mq-eq { right: calc(var(--u)*19); top: calc(var(--u)*5.4); }
.app-shell .hz-strip { gap: calc(var(--u)*.4); padding: calc(var(--u)*.7); border-radius: calc(var(--u)*3*var(--hd-r,1)); background: rgba(var(--hz-tint), .6); }
.app-shell .hz-strip > button { display: grid; justify-items: center; gap: calc(var(--u)*.7); width: calc(var(--u)*11.4); padding: calc(var(--u)*1.3) calc(var(--u)*.8); }
.app-shell .hz .hz-strip > button[aria-current="true"] { background: rgba(255,255,255,.17); }
.app-shell .hz-strip > button > span { width: 100%; margin: 0; }
.app-shell .hz-strip svg { width: calc(var(--u)*2.9); height: calc(var(--u)*2.9); }
.app-shell .hz-strip .hz-strip--lit svg { color: color-mix(in oklab, var(--mq-on) 70%, #fff); }

.app-shell .hz-plan { box-sizing: border-box; padding: calc(var(--u)*1.6); border-radius: calc(var(--u)*3.4*var(--hd-r,1)); }

/* ---------- the bar at the bottom ---------- */
.app-shell.view-horizon > :is(.navigation-dock, .edit-fab:not(.edit-fab--on)) { background: rgba(var(--hz-tint), .78); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
.app-shell .hz .hd-notice { border-color: transparent; background: rgba(var(--hz-tint), .62); }

@media (max-width: 720px), (orientation: portrait), (max-height: 520px) { .app-shell :is(.hz-room--big, .hz-hero) .hz-light::before { --hz-reach: max(calc(var(--u)*86), 112vw); } }
@media (max-width: 720px), (orientation: portrait) { .app-shell .hz-hero { flex: none; min-height: 0; height: min(calc(var(--hd-vh, 1vh)*36), 74vw); } }
@media (max-width: 720px) {
  .app-shell .hz-home { grid-auto-rows: minmax(calc(var(--u)*21), auto); }
}
@media (max-height: 520px) and (orientation: landscape) { .app-shell .hz-strip { display: none; } .app-shell .hz-hero .hz-num { font-size: calc(var(--u)*11); } }
@media (prefers-reduced-motion: reduce) { .app-shell .hz-land * { transition: none !important; animation: none !important; } }
`;
