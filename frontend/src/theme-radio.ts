// The radio styles of a media player (Pro): its double and large card and its full-screen player
// drawn as a radio (components/Radio.tsx). Loaded with that file, only by those who pick a style.
// Each style draws on its own canvas and is scaled to its place; the radio's own text is never
// resized by the panel's text size, since it belongs to the drawing.
export const themeRadio = `
.hd-radio-card { position: relative; height: 100%; min-height: 100%; border-radius: inherit; overflow: hidden; cursor: pointer; background: radial-gradient(120% 100% at 50% 30%, rgba(62,46,64,.92), rgba(18,13,20,.96)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
.hd-radio-fit { position: absolute; inset: 6px; overflow: hidden; }
.hd-radio button { appearance: none; -webkit-appearance: none; margin: 0; border: 0; min-width: 0; min-height: 0; box-shadow: none; background: none; font: inherit; color: inherit; text-transform: none; letter-spacing: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.hd-radio svg.hdr-logo { flex: none; }
.hd-radio .hdr-logo .a { fill: var(--lg-a); } .hd-radio .hdr-logo .b { fill: var(--lg-b); } .hd-radio .hdr-logo .c { fill: var(--lg-c); } .hd-radio .hdr-logo .d { fill: var(--lg-d); }
.hd-radio { --lg-a: #4a2f08; --lg-b: #f1d48a; --lg-c: rgba(241,212,138,.42); --lg-d: #4a2f08; }
.hd-radio.rs-hifi { --lg-a: #2b2d2f; --lg-b: #e4e6e8; --lg-c: rgba(255,255,255,.32); --lg-d: #2b2d2f; }
.hd-radio.rs-boombox { --lg-a: #d8dde0; --lg-b: #17191b; --lg-c: rgba(0,0,0,.35); --lg-d: #d8dde0; }
.hd-radio.rs-modern { --lg-a: #7b5cff; --lg-b: #f4edd9; --lg-c: rgba(255,255,255,.3); --lg-d: #5e477d; }
.app-shell .hd-player.hd-player--radio { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(var(--u)*2.2); padding: calc(var(--u)*7 + env(safe-area-inset-top, 0px)) calc(var(--u)*3) calc(var(--u)*3 + env(safe-area-inset-bottom, 0px)); color: #f6ecd8; background: radial-gradient(90% 70% at 50% 42%, var(--glow, rgba(120,62,20,.5)), transparent 70%), #0e090a; backdrop-filter: none; -webkit-backdrop-filter: none; animation: hdr-rise .45s cubic-bezier(.2,.8,.2,1); }
.app-shell .hdr-speakers .now { cursor: pointer; }
.app-shell .hdr-choose { position: absolute; inset: 0; z-index: 3; display: grid; place-items: center; padding: 20px; background: rgba(0,0,0,.55); animation: hdr-fade .25s; }
.app-shell .hdr-choose > div { display: flex; flex-direction: column; gap: 8px; width: min(340px, 100%); max-height: 100%; overflow: auto; padding: 22px; box-sizing: border-box; border-radius: 28px; background: #241d26; color: #f6ecd8; box-shadow: 0 30px 80px rgba(0,0,0,.6); }
.app-shell .hdr-choose b { margin-bottom: 6px; font: 600 19px/1.2 var(--f-body); text-align: center; }
.app-shell .hdr-choose button { flex: none; min-height: 48px; padding: 10px 18px; border: 0; border-radius: 16px; font: 600 16px/1.2 var(--f-body); color: inherit; background: rgba(255,255,255,.1); cursor: pointer; }
.app-shell .hdr-choose button[aria-pressed="true"] { background: #f6ecd8; color: #241d26; }
@keyframes hdr-fade { from { opacity: 0; } }
@keyframes hdr-rise { from { opacity: 0; transform: scale(.97); } }
.app-shell .hd-player--radio .hd-radio-fit { position: relative; inset: auto; flex: 1 1 auto; width: min(100%, 1320px); min-height: 0; }
/* In Edit mode the card moves as a whole: the knobs and keys wait. */
.hd-grid--editing .hd-radio { pointer-events: none; }
@media (prefers-reduced-motion: reduce) { .hd-radio *, .hd-radio *::before, .hd-radio *::after { animation: none !important; } }
.hd-radio {position: absolute; left: 50%; top: 50%; transform-origin: 50% 50%; user-select: none; -webkit-user-select: none; touch-action: none; --pos: .5; --vol: .4; }
.hd-radio * {position: absolute; }
.hd-radio .what *, .hd-radio .now .clock, .hd-radio .presets button, .hd-radio .bands button {position: relative; }
.hd-radio .now {display: flex; gap: 10px; align-items: center; transition: opacity 1.2s; }
.hd-radio:not(.on) .now {opacity: .22; }
.hd-radio .art {position: relative; flex: none; background: var(--art, #8a7a5a); }
.hd-radio .what {position: relative; min-width: 0; flex: 1; }
.hd-radio .what b {display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hd-radio .what em {display: block; overflow: hidden; white-space: nowrap; font-style: normal; }
.hd-radio .what em span {display: inline-block; padding-left: 100%; animation: hdr-marquee 16s linear infinite; }
.hd-radio:not(.playing) .what em span {animation-play-state: paused; }
@keyframes hdr-marquee {to {transform: translateX(-100%); }
}
.hd-radio .clock {align-self: flex-start; }
.hd-radio .track .names span, .hd-radio .track .nums span {left: calc(var(--p) * 100%); transform: translateX(-50%); white-space: nowrap; }
.hd-radio .track > .names, .hd-radio .track > .nums {left: 0; right: 0; top: 0; height: 0; }
.hd-radio .track .needle {left: calc(var(--pos) * 100%); transition: left .5s cubic-bezier(.2,.8,.2,1); }
.hd-radio.turning .track .needle {transition: none; }
.hd-radio .presets, .hd-radio .bands {display: flex; }
.hd-radio .knob {cursor: grab; border-radius: 50%; width: var(--s); height: var(--s); margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2); }
.hd-radio .knob .rot {inset: 0; border-radius: 50%; transition: transform .35s cubic-bezier(.2,.8,.2,1); }
.hd-radio.turning .knob .rot {transition: none; }
.hd-radio .knob .gloss {inset: 0; border-radius: 50%; pointer-events: none; }
.hd-radio .mark {transform: translate(-50%, -50%); white-space: nowrap; transition: color .3s, text-shadow .3s; }
.hd-radio .static {inset: 0; opacity: 0; pointer-events: none; transition: opacity .2s; background: var(--hdr-noise); background-size: 160px; mix-blend-mode: overlay; }
.hd-radio.on.tuning .static {opacity: .9; animation: hdr-hiss .12s steps(2) infinite; }
@keyframes hdr-hiss {50% {background-position: 37px 11px; }
}
.hd-radio.rs-console {width: 1000px; height: 600px; }
.hd-radio.rs-console .shadow {left: 40px; right: 40px; bottom: -26px; height: 50px; border-radius: 50%; background: rgba(0,0,0,.55); filter: blur(18px); }
.hd-radio.rs-console .body {inset: 0 0 14px; border-radius: 60px 60px 30px 30px / 48px 48px 26px 26px; overflow: hidden; background: var(--hdr-walnut) center / cover, #5a2c12; }
.hd-radio.rs-console .body::after {content: ""; position: absolute; inset: 0; border-radius: inherit;
  background:
    linear-gradient(90deg, rgba(0,0,0,.62) 0, rgba(0,0,0,.18) 3.5%, rgba(255,214,160,.22) 6.5%, rgba(0,0,0,0) 11%, rgba(0,0,0,0) 89%, rgba(255,214,160,.16) 93.5%, rgba(0,0,0,.2) 96.5%, rgba(0,0,0,.68) 100%),
    linear-gradient(180deg, rgba(255,226,180,.34) 0, rgba(255,226,180,.06) 4%, rgba(0,0,0,0) 10%, rgba(0,0,0,0) 86%, rgba(0,0,0,.5) 100%),
    radial-gradient(60% 40% at 30% 8%, rgba(255,236,200,.18), transparent 70%);
  box-shadow: inset 0 2px 0 rgba(255,230,190,.35), inset 0 -3px 0 rgba(0,0,0,.5); }
.hd-radio.rs-console .plinth {left: 22px; right: 22px; bottom: 0; height: 30px; border-radius: 0 0 18px 18px; background: var(--hdr-walnut) 0 70% / 1000px, #3b1c0a; box-shadow: inset 0 3px 6px rgba(0,0,0,.6), inset 0 -2px 0 rgba(255,210,150,.12); }
.hd-radio.rs-console .plinth::after {content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.25)); }
.hd-radio .brass-h, .hd-radio .brass-v {border-radius: 4px; box-shadow: 0 2px 3px rgba(0,0,0,.55), 0 -1px 0 rgba(0,0,0,.25); }
.hd-radio .brass-h {height: 7px; background: linear-gradient(180deg, #fff6cf, #e2bb63 30%, #9c6f22 70%, #5f3f0e); }
.hd-radio .brass-v {width: 7px; background: linear-gradient(90deg, #5f3f0e, #c99a3e 30%, #fff1bd 50%, #b88a35 75%, #5f3f0e); }
.hd-radio .screw {width: 15px; height: 15px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff8d8, #d6aa55 40%, #7a5418 85%); box-shadow: 0 1px 2px rgba(0,0,0,.7), inset 0 0 0 1px rgba(80,50,10,.4); }
.hd-radio .screw::after {content: ""; position: absolute; left: 2px; right: 2px; top: 6.5px; height: 2px; background: rgba(60,35,5,.75); transform: rotate(35deg); box-shadow: 0 1px 0 rgba(255,240,200,.4); }
.hd-radio.rs-console .speaker {left: 74px; top: 62px; width: 404px; height: 470px; border-radius: 12px;
  background: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.22)), var(--hdr-cloth-gold) 0 0 / 7px 7px, #8a6234;
  box-shadow: inset 0 0 0 2px #2c1405, inset 0 10px 30px rgba(0,0,0,.7), inset 0 -8px 24px rgba(0,0,0,.5), 0 0 0 7px rgba(40,18,4,.55), 0 0 0 9px rgba(255,210,140,.18), 0 1px 0 10px rgba(0,0,0,.25); }
.hd-radio.rs-console .speaker::before {content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--hdr-noise) 0 0 / 220px; mix-blend-mode: multiply; opacity: .55; }
.hd-radio.rs-console .speaker::after {content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(55% 45% at 50% 48%, rgba(255,220,160,.12), rgba(0,0,0,.18) 80%); }
.hd-radio.playing .s-pulse {animation: hdr-thump 1.1s infinite; }
@keyframes hdr-thump {0%, 100% {transform: scale(1); }
10% {transform: scale(calc(1 + var(--vol) * .008)); }
50% {transform: scale(calc(1 + var(--vol) * .003)); }
}
.hd-radio.rs-console .bar {left: 50%; top: 0; bottom: 0; width: 36px; margin-left: -18px; z-index: 1; background: linear-gradient(90deg, #4e3209, #c49a45 18%, #fff3c6 42%, #e7c676 55%, #8e6421 78%, #3d2706); box-shadow: 4px 0 10px rgba(0,0,0,.55), -4px 0 10px rgba(0,0,0,.55); }
.hd-radio.rs-console .bar::before, .hd-radio.rs-console .bar::after {content: ""; position: absolute; top: 0; bottom: 0; width: 2px; background: rgba(60,38,8,.65); box-shadow: 1px 0 0 rgba(255,240,200,.35); }
.hd-radio.rs-console .bar::before {left: 10px; }
.hd-radio.rs-console .bar::after {right: 10px; }
.hd-radio .plate {left: 50%; top: 50%; width: 182px; height: 56px; transform: translate(-50%, -50%); z-index: 2; display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: 9px;
  background: linear-gradient(180deg, #fff6d0 0, #e9c873 22%, #b98a33 60%, #8a5f1e 100%); box-shadow: 0 8px 16px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,240,.9), inset 0 0 0 2px rgba(255,240,200,.35), inset 0 0 0 5px rgba(110,72,18,.45); }
.hd-radio .plate svg {position: relative; width: 28px; height: 28px; border-radius: 7px; filter: sepia(1) saturate(1.5) brightness(.62) contrast(1.35); box-shadow: inset 0 0 0 1px rgba(60,35,5,.6), 0 1px 0 rgba(255,245,210,.6); }
.hd-radio .plate span {position: relative; font: 700 17px/1 Georgia, "Times New Roman", serif; letter-spacing: .16em; color: #4a2f08; text-shadow: 0 1px 0 rgba(255,245,210,.75), 0 -1px 0 rgba(60,35,5,.35); }
.hd-radio.rs-console .tubes {left: 556px; top: 54px; width: 382px; height: 118px; border-radius: 28px 28px 10px 10px; overflow: hidden; display: flex; justify-content: space-evenly; align-items: flex-end;
  background: radial-gradient(80% 120% at 50% 120%, #2a1608, #080403 70%); box-shadow: inset 0 10px 24px rgba(0,0,0,.95), inset 0 -2px 0 rgba(255,200,140,.08), 0 0 0 4px #2b1405, 0 0 0 6px rgba(255,210,140,.22), 0 2px 0 7px rgba(0,0,0,.3); }
.hd-radio .tube {position: relative !important; width: 46px; height: 96px; margin-bottom: 8px; border-radius: 23px 23px 7px 7px;
  background: linear-gradient(90deg, rgba(255,255,255,.04), rgba(255,244,220,.26) 22%, rgba(255,255,255,.05) 45%, rgba(255,255,255,.02) 70%, rgba(255,255,255,.14) 90%, rgba(255,255,255,.04)); box-shadow: inset 0 0 0 1px rgba(255,232,196,.22), inset 0 6px 8px rgba(255,255,255,.08); }
.hd-radio .tube::before {content: ""; position: absolute; left: 13px; right: 13px; top: 24px; bottom: 16px; border-radius: 3px; background: linear-gradient(90deg, #1a1715, #4a4440 40%, #24201d); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); }
.hd-radio .tube::after {content: ""; position: absolute; left: 20px; right: 20px; top: 38px; bottom: 26px; border-radius: 3px; background: #ffb347; opacity: 0; box-shadow: 0 0 10px 5px rgba(255,140,40,.85), 0 0 36px 16px rgba(255,110,25,.35); transition: opacity 2.8s ease-in; }
.hd-radio .tube i {left: 9px; right: 9px; bottom: 0; height: 8px; border-radius: 0 0 6px 6px; background: linear-gradient(180deg, #333, #111); }
.hd-radio.on .tube::after {opacity: .95; animation: hdr-flicker 3.7s infinite; }
.hd-radio.on .tube:nth-child(2)::after {animation-delay: -1.2s; }
.hd-radio.on .tube:nth-child(3)::after {animation-delay: -2.3s; }
.hd-radio.on .tube:nth-child(4)::after {animation-delay: -.6s; }
@keyframes hdr-flicker {0%, 100% {opacity: .95; }
47% {opacity: .9; }
50% {opacity: .78; }
53% {opacity: .93; }
}
.hd-radio.rs-console .tubeglow {inset: 0; background: radial-gradient(60% 80% at 50% 80%, rgba(255,130,40,.3), transparent 70%); opacity: 0; transition: opacity 2.8s ease-in; }
.hd-radio.rs-console.on .tubeglow {opacity: 1; }
.hd-radio.rs-console .tubes::after {content: ""; position: absolute; inset: 0; background: linear-gradient(170deg, rgba(255,255,255,.12), rgba(255,255,255,0) 30%); }
.hd-radio.rs-console .dial {left: 556px; top: 198px; width: 382px; height: 170px; border-radius: 13px; padding: 8px; background: linear-gradient(180deg, #fff6d0, #dcb35a 25%, #9c6f22 75%, #5f3f0e); box-shadow: 0 8px 16px rgba(0,0,0,.6), inset 0 1px 0 #fffbe6; }
.hd-radio.rs-console .glass {inset: 8px; border-radius: 7px; overflow: hidden; color: #3a2408; background: linear-gradient(180deg, #7d6a48, #5b4a2e); box-shadow: inset 0 0 20px rgba(0,0,0,.7); transition: background 1.6s, box-shadow 1.6s; }
.hd-radio.rs-console.on .glass {background: radial-gradient(120% 150% at 50% 65%, #fff0c0, #f4cd75 50%, #c98d34); box-shadow: inset 0 0 22px rgba(110,55,0,.5); }
.hd-radio.rs-console .glass .reflect {inset: 0; z-index: 3; pointer-events: none; background: linear-gradient(162deg, rgba(255,255,255,.42), rgba(255,255,255,.06) 32%, rgba(255,255,255,0) 33%, rgba(255,255,255,0) 80%, rgba(255,255,255,.08)); }
.hd-radio.rs-console .now {left: 12px; right: 12px; top: 8px; height: 46px; }
.hd-radio.rs-console .art {width: 44px; height: 44px; border-radius: 5px; box-shadow: 0 1px 3px rgba(0,0,0,.45); }
.hd-radio.rs-console .what b {font: 700 14px/1.15 Georgia, serif; text-transform: uppercase; letter-spacing: .03em; }
.hd-radio.rs-console .what em {font: italic 12px/1.35 Georgia, serif; }
.hd-radio.rs-console .clock {font: 600 11px/1 Georgia, serif; }
.hd-radio.rs-console .track {left: 44px; right: 48px; top: 64px; height: 84px; }
.hd-radio.rs-console .names {left: 0; right: 0; top: 0; height: 14px; }
.hd-radio.rs-console .names span {font: 700 10px/1 Georgia, serif; opacity: .8; }
.hd-radio.rs-console .names span.here {color: #8a1a05; opacity: 1; }
.hd-radio.rs-console .line {left: 0; right: 0; top: 20px; height: 2px; background: rgba(58,36,8,.75); }
.hd-radio.rs-console .nums {left: 0; right: 0; top: 28px; height: 20px; }
.hd-radio.rs-console .nums span {font: 700 17px/1 Georgia, serif; }
.hd-radio.rs-console .band {left: -34px; top: 31px; font: 700 12px/1 Georgia, serif; }
.hd-radio.rs-console .mhz {right: -40px; top: 33px; font: 700 10px/1 Georgia, serif; }
.hd-radio.rs-console .ticks {left: 0; right: 0; top: 58px; height: 12px; background: repeating-linear-gradient(90deg, rgba(58,36,8,.85) 0 1px, transparent 1px 2%); }
.hd-radio.rs-console .ticks::after {content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, rgba(58,36,8,.95) 0 2px, transparent 2px 10%); }
.hd-radio.rs-console .needle {top: -8px; width: 3px; height: 96px; margin-left: -1.5px; border-radius: 2px; background: linear-gradient(90deg, #8a0d05, #e0261a, #8a0d05); box-shadow: 1px 1px 2px rgba(0,0,0,.35); }
.hd-radio.rs-console .presets {left: 572px; top: 388px; width: 350px; justify-content: center; gap: 7px; padding: 7px 10px; border-radius: 30px; background: linear-gradient(180deg, #1f0e04, #3e200b); box-shadow: inset 0 3px 7px rgba(0,0,0,.85), 0 0 0 3px rgba(225,185,105,.55), 0 1px 0 4px rgba(0,0,0,.3); }
.hd-radio.rs-console .presets button {min-width: 72px; padding: 7px 8px 6px; border-radius: 16px; font: 700 10px/1 Georgia, serif; letter-spacing: .04em; color: #3a2408; background: linear-gradient(180deg, #fbf1d8, #d9c39a 60%, #b89f72); box-shadow: 0 3px 0 #6d5530, 0 5px 7px rgba(0,0,0,.55), inset 0 1px 0 #fff; transition: transform .08s, box-shadow .08s; }
.hd-radio.rs-console .presets button:active {transform: translateY(2px); box-shadow: 0 1px 0 #6d5530, 0 2px 3px rgba(0,0,0,.5); }
.hd-radio.rs-console .presets button.here {background: linear-gradient(180deg, #fff0b8, #ecc160 60%, #c9952f); }
.hd-radio.rs-console .knob {box-shadow: 0 12px 18px rgba(0,0,0,.65), 0 0 0 5px rgba(30,12,2,.55), 0 0 0 6px rgba(255,210,140,.15); }
.hd-radio.rs-console .knob .rot {background: repeating-conic-gradient(#5b3c0d 0 2.5deg, #f3dd9a 2.5deg 5deg, #a2772a 5deg 7.5deg, #e9cd84 7.5deg 10deg); }
.hd-radio.rs-console .knob .rot::before {content: ""; position: absolute; inset: 14px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #f7e3a6, #d3a959 55%, #94681f); box-shadow: 0 0 0 2px rgba(80,50,10,.5), inset 0 -2px 4px rgba(80,50,10,.5); }
.hd-radio.rs-console .knob .rot::after {content: ""; position: absolute; left: 50%; top: 18px; width: 5px; height: 18px; margin-left: -2.5px; border-radius: 3px; background: #3e2706; box-shadow: 0 1px 0 rgba(255,240,200,.6); }
.hd-radio.rs-console .knob .gloss {background: radial-gradient(circle at 34% 28%, rgba(255,255,240,.75), rgba(255,255,240,0) 38%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0) 40%, rgba(40,20,0,.45) 75%); }
.hd-radio.rs-console .label {transform: translateX(-50%); font: 700 11px/1 Georgia, serif; letter-spacing: .1em; color: #f3dc9e; text-shadow: 0 1px 2px rgba(0,0,0,.85); white-space: nowrap; }
.hd-radio.rs-console .mark {font: 700 10px/1 Georgia, serif; letter-spacing: .06em; color: rgba(243,220,158,.5); }
.hd-radio.rs-console .mark.here {color: #ffeab0; text-shadow: 0 0 6px rgba(255,200,90,.85); }
.hd-radio.rs-console .pilot {left: 562px; top: 488px; width: 11px; height: 11px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #8a3a1a, #3a1205); box-shadow: inset 0 0 0 1px rgba(0,0,0,.6); transition: background .6s, box-shadow .6s; }
.hd-radio.rs-console.on .pilot {background: radial-gradient(circle at 40% 35%, #ffd2a0, #ff5a1f 60%); box-shadow: 0 0 10px 3px rgba(255,90,30,.7); }
.hd-radio.rs-bakelite {width: 1000px; height: 640px; }
.hd-radio.rs-bakelite .shadow {left: 90px; right: 90px; bottom: -20px; height: 46px; border-radius: 50%; background: rgba(0,0,0,.6); filter: blur(18px); }
.hd-radio.rs-bakelite .body {left: 40px; right: 40px; top: 20px; bottom: 10px; border-radius: 300px 300px 46px 46px / 190px 190px 46px 46px;
  background:
    radial-gradient(90% 60% at 35% 12%, rgba(255,190,180,.55), rgba(255,160,150,0) 45%),
    radial-gradient(120% 90% at 50% 110%, rgba(0,0,0,.55), rgba(0,0,0,0) 60%),
    linear-gradient(90deg, rgba(0,0,0,.45), rgba(0,0,0,0) 12%, rgba(0,0,0,0) 88%, rgba(0,0,0,.5)),
    #7a1416;
  box-shadow: inset 0 3px 0 rgba(255,200,190,.4), inset 0 -6px 14px rgba(0,0,0,.55), inset 0 0 0 1px rgba(0,0,0,.4); }
.hd-radio.rs-bakelite .body::after {content: ""; position: absolute; left: 12%; right: 46%; top: 5%; height: 14%; border-radius: 50%; background: linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,0)); filter: blur(3px); transform: rotate(-6deg); }
.hd-radio.rs-bakelite .rim {left: 70px; right: 70px; top: 50px; bottom: 40px; border-radius: 270px 270px 30px 30px / 165px 165px 30px 30px; box-shadow: inset 0 0 0 2px rgba(0,0,0,.35), 0 1px 0 rgba(255,190,180,.25); }
.hd-radio.rs-bakelite .grille {left: 120px; top: 150px; width: 330px; height: 380px; border-radius: 26px; overflow: hidden; background: linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,.5)), var(--hdr-cloth-dark) 0 0 / 6px 6px, #3a2a20; box-shadow: inset 0 6px 16px rgba(0,0,0,.8), 0 1px 0 rgba(255,190,180,.2); }
.hd-radio.rs-bakelite .louvres {inset: 0; display: flex; flex-direction: column; justify-content: space-evenly; padding: 8px 0; }
.hd-radio.rs-bakelite .louvres i {position: relative; height: 22px; margin: 0 -2px; border-radius: 11px; background: linear-gradient(180deg, #fff6d8, #e3c06e 28%, #a77a2a 62%, #5e3c0c); box-shadow: 0 6px 8px rgba(0,0,0,.55); }
.hd-radio.rs-bakelite .badge {left: 285px; top: 548px; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 8px; background: linear-gradient(180deg, #fff6d0, #d8b05a 40%, #93681f); box-shadow: 0 3px 6px rgba(0,0,0,.5), inset 0 1px 0 #fff; }
.hd-radio.rs-bakelite .badge svg {position: relative; width: 20px; height: 20px; border-radius: 5px; filter: sepia(1) saturate(1.5) brightness(.62) contrast(1.35); }
.hd-radio.rs-bakelite .badge span {position: relative; font: 700 13px/1 Georgia, serif; letter-spacing: .18em; color: #4a2f08; text-shadow: 0 1px 0 rgba(255,245,210,.7); }
.hd-radio.rs-bakelite .bezel {left: 520px; top: 120px; width: 360px; height: 360px; border-radius: 50%; background: conic-gradient(from 200deg, #6d4a14, #fff3c6, #b88a35, #f6e3a0, #6d4a14, #e9cf86, #6d4a14); box-shadow: 0 10px 22px rgba(0,0,0,.6), inset 0 0 0 2px rgba(255,250,220,.4); }
.hd-radio.rs-bakelite .face {left: 14px; top: 14px; width: 332px; height: 332px; border-radius: 50%; overflow: hidden; color: #4a1c10;
  background: radial-gradient(circle at 50% 50%, #8f8270, #6a5d4a); box-shadow: inset 0 6px 20px rgba(0,0,0,.65); transition: background 1.6s; }
.hd-radio.rs-bakelite.on .face {background: radial-gradient(circle at 50% 55%, #fff6dc, #f6dca0 55%, #d9a24e); }
.hd-radio.rs-bakelite .face .reflect {inset: 0; border-radius: 50%; z-index: 3; pointer-events: none; background: radial-gradient(80% 50% at 35% 18%, rgba(255,255,255,.5), rgba(255,255,255,0) 60%); }
.hd-radio.rs-bakelite .track {left: 166px; top: 214px; width: 0; height: 0; }
.hd-radio.rs-bakelite .track .names span, .hd-radio.rs-bakelite .track .nums span {left: 0; bottom: 0; width: 0; display: flex; justify-content: center; transform-origin: 50% 100%; transform: rotate(calc(-62deg + var(--p) * 124deg)); }
.hd-radio.rs-bakelite .track .nums span {height: 128px; font: 700 18px/1 Georgia, serif; }
.hd-radio.rs-bakelite .track .names span {height: 104px; font: 700 10px/1 Georgia, serif; opacity: .75; }
.hd-radio.rs-bakelite .track .names span.here {color: #9a1205; opacity: 1; }
.hd-radio.rs-bakelite .ticks {left: -150px; top: -150px; width: 300px; height: 300px; border-radius: 50%;
  background: repeating-conic-gradient(from -62deg, rgba(74,28,16,.85) 0 .5deg, transparent .5deg 3.1deg);
  -webkit-mask: radial-gradient(circle, transparent 136px, #000 137px 146px, transparent 147px), conic-gradient(from -62deg, #000 0 124deg, transparent 124deg); -webkit-mask-composite: source-in; mask-composite: intersect; }
.hd-radio.rs-bakelite .needle {left: -2px; bottom: 0; width: 4px; height: 150px; border-radius: 2px; background: linear-gradient(90deg, #7a0b04, #e0261a, #7a0b04); transform-origin: 50% 100%; transform: rotate(calc(-62deg + var(--pos) * 124deg)); transition: transform .5s cubic-bezier(.2,.8,.2,1); box-shadow: 1px 1px 2px rgba(0,0,0,.4); }
.hd-radio.rs-bakelite .band, .hd-radio.rs-bakelite .mhz, .hd-radio.rs-bakelite .line {display: none; }
.hd-radio.rs-bakelite .hub {left: 146px; top: 194px; width: 40px; height: 40px; border-radius: 50%; z-index: 2; background: radial-gradient(circle at 38% 32%, #fff6d0, #c99a3e 55%, #6d4a14); box-shadow: 0 3px 6px rgba(0,0,0,.5); }
.hd-radio.rs-bakelite .now {left: 58px; right: 58px; top: 244px; height: 52px; flex-direction: column; gap: 2px; text-align: center; }
.hd-radio.rs-bakelite .art {display: none; }
.hd-radio.rs-bakelite .what {width: 100%; }
.hd-radio.rs-bakelite .what b {font: 700 14px/1.2 Georgia, serif; text-transform: uppercase; letter-spacing: .04em; }
.hd-radio.rs-bakelite .what em {font: italic 12px/1.3 Georgia, serif; }
.hd-radio.rs-bakelite .clock {display: none; }
.hd-radio.rs-bakelite .knob {box-shadow: 0 12px 18px rgba(0,0,0,.6); }
.hd-radio.rs-bakelite .knob .rot {background: repeating-conic-gradient(#d8c8a6 0 6deg, #fbf2dc 6deg 12deg); }
.hd-radio.rs-bakelite .knob .rot::before {content: ""; position: absolute; inset: 12px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #fbf3df, #e4d3ae 70%, #c4ae80); }
.hd-radio.rs-bakelite .knob .rot::after {content: ""; position: absolute; left: 50%; top: 9px; width: 6px; height: 22px; margin-left: -3px; border-radius: 3px; background: #7a1416; }
.hd-radio.rs-bakelite .knob .gloss {background: radial-gradient(circle at 34% 26%, rgba(255,255,255,.9), rgba(255,255,255,0) 34%), radial-gradient(circle at 60% 75%, rgba(0,0,0,0) 45%, rgba(60,30,10,.35) 80%); }
.hd-radio.rs-bakelite .label {transform: translateX(-50%); font: 700 11px/1 Georgia, serif; letter-spacing: .14em; color: #f2c9a8; text-shadow: 0 1px 0 rgba(0,0,0,.6); }
.hd-radio.rs-bakelite .mark {font: 700 8.5px/1 Georgia, serif; letter-spacing: .08em; color: rgba(242,201,168,.5); }
.hd-radio.rs-bakelite .mark.here {color: #fff0d8; text-shadow: 0 0 6px rgba(255,200,150,.8); }
.hd-radio.rs-bakelite .pilot {left: 694px; top: 598px; width: 12px; height: 12px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #8a3a1a, #3a1205); transition: background .6s, box-shadow .6s; }
.hd-radio.rs-bakelite.on .pilot {background: radial-gradient(circle at 40% 35%, #ffe0b0, #ff7a2a 60%); box-shadow: 0 0 10px 3px rgba(255,120,40,.7); }
.hd-radio.rs-hifi {width: 1080px; height: 440px; }
.hd-radio.rs-hifi .shadow {left: 30px; right: 30px; bottom: -18px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.6); filter: blur(16px); }
.hd-radio.rs-hifi .side {top: 0; bottom: 0; width: 44px; background: var(--hdr-walnut) 0 0 / 1000px, #4a2410; }
.hd-radio.rs-hifi .side::after {content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(0,0,0,.55), rgba(255,220,170,.18) 40%, rgba(0,0,0,.35)); }
.hd-radio.rs-hifi .side.l {left: 0; border-radius: 10px 0 0 10px; }
.hd-radio.rs-hifi .side.r {right: 0; border-radius: 0 10px 10px 0; }
.hd-radio.rs-hifi .face {left: 44px; right: 44px; top: 0; bottom: 0; background: linear-gradient(180deg, rgba(255,255,255,.35), rgba(255,255,255,0) 8%, rgba(0,0,0,0) 90%, rgba(0,0,0,.3)), var(--hdr-brushed) 0 0 / 1000px 440px, #c9cbcc; box-shadow: inset 0 2px 0 rgba(255,255,255,.8), inset 0 -2px 0 rgba(0,0,0,.25); }
.hd-radio.rs-hifi .window {left: 74px; right: 74px; top: 34px; height: 176px; border-radius: 6px; overflow: hidden; background: #050709; box-shadow: inset 0 4px 14px rgba(0,0,0,.95), 0 0 0 3px #8f9294, 0 1px 0 4px rgba(255,255,255,.6); }
.hd-radio.rs-hifi .window .reflect {inset: 0; z-index: 4; pointer-events: none; background: linear-gradient(172deg, rgba(255,255,255,.14), rgba(255,255,255,.02) 40%, rgba(255,255,255,0) 41%); }
.hd-radio.rs-hifi .meter {top: 22px; width: 170px; height: 112px; border-radius: 4px; overflow: hidden; background: #1c1a14; transition: background 1.4s, box-shadow 1.4s; }
.hd-radio.rs-hifi.on .meter {background: radial-gradient(120% 120% at 50% 110%, #ffcf6a, #e89a2c 60%, #8a5410); box-shadow: 0 0 24px rgba(255,170,60,.35); }
.hd-radio.rs-hifi .meter b {left: 0; right: 0; bottom: 10px; text-align: center; font: 700 10px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .18em; color: rgba(20,10,0,.75); }
.hd-radio.rs-hifi .meter .arc {left: 15px; top: 18px; width: 140px; height: 140px; border-radius: 50%; background: repeating-conic-gradient(from -50deg, rgba(20,10,0,.8) 0 .7deg, transparent .7deg 6.25deg); -webkit-mask: radial-gradient(circle, transparent 60px, #000 61px 69px, transparent 70px), conic-gradient(from -50deg, #000 0 100deg, transparent 0); -webkit-mask-composite: source-in; mask-composite: intersect; }
.hd-radio.rs-hifi .meter .arc::after {content: ""; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 25deg, transparent 0 1deg, #b3120a 1deg 25deg, transparent 25deg); }
.hd-radio.rs-hifi .meter i:not(.arc) {left: 84px; top: 22px; width: 2px; height: 66px; background: #120a02; transform-origin: 50% 100%; transform: rotate(-48deg); transition: transform .6s; }
.hd-radio.rs-hifi.playing .meter i:not(.arc) {animation: hdr-vu 1.3s infinite; }
.hd-radio.rs-hifi.on .meter.r i:not(.arc) {animation-duration: 1.1s; animation-delay: -.4s; }
@keyframes hdr-vu {0%, 100% {transform: rotate(calc(-46deg + var(--vol) * 40deg)); }
15% {transform: rotate(calc(-40deg + var(--vol) * 80deg)); }
30% {transform: rotate(calc(-44deg + var(--vol) * 55deg)); }
48% {transform: rotate(calc(-38deg + var(--vol) * 85deg)); }
70% {transform: rotate(calc(-45deg + var(--vol) * 50deg)); }
}
.hd-radio.rs-hifi .meter.l {left: 14px; }
.hd-radio.rs-hifi .meter.r {right: 14px; }
.hd-radio.rs-hifi .scale {left: 198px; right: 198px; top: 12px; bottom: 12px; border-radius: 3px; color: rgba(160,200,255,.25); background: #06090f; transition: background 1.4s, color 1.4s; }
.hd-radio.rs-hifi.on .scale {background: linear-gradient(180deg, #0a2340, #0d3762 50%, #0a2340); color: #d8ecff; box-shadow: inset 0 0 30px rgba(80,160,255,.35); }
.hd-radio.rs-hifi .now {left: 16px; right: 16px; top: 10px; height: 40px; }
.hd-radio.rs-hifi .art {width: 38px; height: 38px; border-radius: 3px; opacity: .9; }
.hd-radio.rs-hifi .what b {font: 700 13px/1.15 "Helvetica Neue", Arial, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
.hd-radio.rs-hifi .what em {font: 400 11.5px/1.4 "Helvetica Neue", Arial, sans-serif; letter-spacing: .04em; opacity: .8; }
.hd-radio.rs-hifi .clock {font: 500 11px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .12em; }
.hd-radio.rs-hifi .track {left: 34px; right: 40px; top: 66px; height: 80px; }
.hd-radio.rs-hifi .names span {top: 0; font: 600 9.5px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .08em; text-transform: uppercase; opacity: .7; }
.hd-radio.rs-hifi .names span.here {color: #ffcf6a; opacity: 1; }
.hd-radio.rs-hifi .nums span {top: 22px; font: 300 22px/1 "Helvetica Neue", Arial, sans-serif; }
.hd-radio.rs-hifi .band {left: -36px; top: 28px; font: 700 10px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .1em; }
.hd-radio.rs-hifi .mhz {right: -46px; top: 28px; font: 700 10px/1 "Helvetica Neue", Arial, sans-serif; }
.hd-radio.rs-hifi .ticks {left: 0; right: 0; top: 54px; height: 10px; background: repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 2%); opacity: .7; }
.hd-radio.rs-hifi .needle {top: -4px; width: 3px; height: 90px; margin-left: -1.5px; background: #ff5a2a; box-shadow: 0 0 8px 2px rgba(255,90,40,.6); opacity: .4; transition: left .5s cubic-bezier(.2,.8,.2,1), opacity 1s; }
.hd-radio.rs-hifi.on .needle {opacity: 1; }
.hd-radio.rs-hifi .knob {box-shadow: 0 8px 12px rgba(0,0,0,.45), 0 0 0 4px #1a1a1a, 0 0 0 5px rgba(255,255,255,.4); }
.hd-radio.rs-hifi .knob .rot {background: repeating-conic-gradient(#8e9192 0 2deg, #e7e9ea 2deg 4deg); }
.hd-radio.rs-hifi .knob .rot::before {content: ""; position: absolute; inset: 8px; border-radius: 50%; background: conic-gradient(from 20deg, #b9bcbd, #f4f5f6, #9fa2a3, #e6e8e9, #a8abac, #f7f8f8, #b9bcbd); box-shadow: inset 0 0 0 1px rgba(0,0,0,.25); }
.hd-radio.rs-hifi .knob .rot::after {content: ""; position: absolute; left: 50%; top: 12px; width: 4px; height: 14px; margin-left: -2px; border-radius: 2px; background: #1a1a1a; }
.hd-radio.rs-hifi .knob .gloss {background: radial-gradient(circle at 36% 30%, rgba(255,255,255,.6), rgba(255,255,255,0) 40%), radial-gradient(circle at 60% 75%, rgba(0,0,0,0) 50%, rgba(0,0,0,.25) 85%); }
.hd-radio.rs-hifi .label {transform: translateX(-50%); font: 700 10px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .16em; color: #2b2d2f; text-shadow: 0 1px 0 rgba(255,255,255,.6); }
.hd-radio.rs-hifi .mark {font: 700 9.5px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .1em; color: rgba(43,45,47,.55); }
.hd-radio.rs-hifi .mark.here {color: #c2410c; }
.hd-radio.rs-hifi .presets {left: 300px; top: 300px; gap: 8px; }
.hd-radio.rs-hifi .presets button {width: 72px; height: 40px; border-radius: 4px; font: 700 9.5px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .08em; color: #2b2d2f; background: linear-gradient(180deg, #f6f7f8, #c3c6c8 70%, #a9acae); box-shadow: 0 4px 0 #6d7072, 0 6px 8px rgba(0,0,0,.35), inset 0 1px 0 #fff; transition: transform .08s, box-shadow .08s; }
.hd-radio.rs-hifi .presets button:active {transform: translateY(3px); box-shadow: 0 1px 0 #6d7072, 0 2px 3px rgba(0,0,0,.3); }
.hd-radio.rs-hifi .presets button.here {color: #c2410c; }
.hd-radio.rs-hifi .presets button.here::after {content: ""; position: absolute; left: 50%; bottom: 5px; width: 18px; height: 3px; margin-left: -9px; border-radius: 2px; background: #ff7a2a; box-shadow: 0 0 6px #ff7a2a; }
.hd-radio.rs-hifi .brand {left: 88px; top: 232px; display: flex; align-items: center; gap: 8px; }
.hd-radio.rs-hifi .brand svg {position: relative; width: 22px; height: 22px; border-radius: 5px; filter: grayscale(1) brightness(.35); }
.hd-radio.rs-hifi .brand span {position: relative; font: 800 15px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .26em; color: #2b2d2f; text-shadow: 0 1px 0 rgba(255,255,255,.6); }
.hd-radio.rs-hifi .brand small {position: relative; font: 600 9px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .2em; color: #55585a; }
.hd-radio.rs-hifi .stereo {left: 88px; top: 262px; font: 700 9px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .2em; color: rgba(43,45,47,.5); transition: color .6s, text-shadow .6s; }
.hd-radio.rs-hifi.on .stereo {color: #ff4a1a; text-shadow: 0 0 8px rgba(255,74,26,.7); }
.hd-radio.rs-hifi .switch {width: 14px; height: 34px; border-radius: 3px; background: linear-gradient(90deg, #6d7072, #d9dbdc 50%, #6d7072); box-shadow: 0 2px 3px rgba(0,0,0,.4); }
.hd-radio.rs-hifi .switch::after {content: ""; position: absolute; left: -2px; right: -2px; top: -6px; height: 14px; border-radius: 3px; background: linear-gradient(180deg, #fafafa, #a9acae); box-shadow: 0 2px 2px rgba(0,0,0,.35); }
.hd-radio.rs-hifi .slab {transform: translateX(-50%); font: 700 8px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: .14em; color: #44474a; }
.hd-radio.rs-boombox {width: 1060px; height: 620px; }
.hd-radio.rs-boombox .shadow {left: 40px; right: 40px; bottom: -16px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.65); filter: blur(16px); }
.hd-radio.rs-boombox .handle {left: 280px; right: 280px; top: 0; height: 90px; border-radius: 40px 40px 0 0; border: 16px solid transparent; border-bottom: 0;
  background: linear-gradient(180deg, #f2f4f5, #8f9496 45%, #e6e9ea 60%, #6d7275) border-box; -webkit-mask: linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0); mask: linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0); }
.hd-radio.rs-boombox .lugs {left: 262px; right: 262px; top: 64px; height: 30px; }
.hd-radio.rs-boombox .lugs i {top: 0; width: 52px; height: 30px; border-radius: 8px 8px 0 0; background: linear-gradient(180deg, #2b2e31, #121416); }
.hd-radio.rs-boombox .body {left: 0; right: 0; top: 84px; bottom: 0; border-radius: 44px; background: var(--hdr-plastic) 0 0 / 300px, #17191b;
  box-shadow: inset 0 3px 0 rgba(255,255,255,.18), inset 0 -6px 12px rgba(0,0,0,.6), inset 0 0 0 2px rgba(255,255,255,.05); }
.hd-radio.rs-boombox .body::after {content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,0) 18%, rgba(0,0,0,0) 80%, rgba(0,0,0,.35)); }
.hd-radio.rs-boombox .chrome {left: 26px; right: 26px; top: 110px; height: 8px; border-radius: 4px; background: linear-gradient(180deg, #fff, #9aa0a3 50%, #dfe3e5); }
.hd-radio.rs-boombox .spk {width: 300px; height: 300px; top: 236px; border-radius: 50%; background: conic-gradient(from 30deg, #eef1f2, #7d8386, #f7f9fa, #9aa0a3, #e3e6e8, #6f7578, #eef1f2); box-shadow: 0 8px 14px rgba(0,0,0,.6); }
.hd-radio.rs-boombox .spk.l {left: 44px; }
.hd-radio.rs-boombox .spk.r {right: 44px; }
.hd-radio.rs-boombox .spk .mesh {inset: 12px; border-radius: 50%; overflow: hidden; background: radial-gradient(circle, #050505 1.5px, transparent 2px) 0 0 / 7px 7px, radial-gradient(circle at 50% 50%, #3a3d40, #191b1d); box-shadow: inset 0 6px 16px rgba(0,0,0,.85); }
.hd-radio.rs-boombox .spk .cone {inset: 60px; border-radius: 50%; background: radial-gradient(circle at 50% 50%, #8f9496 0 14%, #2a2d30 15%, #3d4144 40%, #1d2022 70%, #2c3033); box-shadow: 0 0 0 6px rgba(0,0,0,.35); opacity: .55; }
.hd-radio.rs-boombox.playing .cone {animation: hdr-woof .46s infinite; }
@keyframes hdr-woof {0%, 100% {transform: scale(1); }
18% {transform: scale(calc(1 + var(--vol) * .05)); }
40% {transform: scale(calc(1 - var(--vol) * .01)); }
}
.hd-radio.rs-boombox .spk .shine {inset: 0; border-radius: 50%; pointer-events: none; background: radial-gradient(70% 45% at 35% 22%, rgba(255,255,255,.22), rgba(255,255,255,0) 60%); }
.hd-radio.rs-boombox .tuner {left: 180px; right: 180px; top: 132px; height: 84px; border-radius: 10px; overflow: hidden; background: #0b0c0d; box-shadow: inset 0 3px 10px rgba(0,0,0,.95), 0 0 0 3px #4a4f52, 0 1px 0 4px rgba(255,255,255,.12); }
.hd-radio.rs-boombox .tuner .glass {inset: 0; color: rgba(255,255,255,.3); background: linear-gradient(180deg, #1c1f22, #121416); transition: background 1.2s, color 1.2s; }
.hd-radio.rs-boombox.on .tuner .glass {background: linear-gradient(180deg, #e9f1d8, #c9d8b0); color: #1e2614; }
.hd-radio.rs-boombox .tuner .reflect {inset: 0; z-index: 3; pointer-events: none; background: linear-gradient(170deg, rgba(255,255,255,.22), rgba(255,255,255,0) 40%); }
.hd-radio.rs-boombox .track {left: 40px; right: 44px; top: 18px; height: 56px; }
.hd-radio.rs-boombox .names span {top: 0; font: 700 9px/1 "Avenir Next Condensed", "Arial Narrow", sans-serif; letter-spacing: .06em; text-transform: uppercase; opacity: .7; }
.hd-radio.rs-boombox .names span.here {color: #d0140a; opacity: 1; }
.hd-radio.rs-boombox .nums span {top: 16px; font: 700 italic 17px/1 "Avenir Next", Arial, sans-serif; }
.hd-radio.rs-boombox .band {left: -30px; top: 18px; font: 800 italic 11px/1 "Avenir Next", Arial, sans-serif; }
.hd-radio.rs-boombox .mhz {right: -38px; top: 20px; font: 800 italic 9px/1 "Avenir Next", Arial, sans-serif; }
.hd-radio.rs-boombox .ticks {left: 0; right: 0; top: 40px; height: 8px; background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 5%); }
.hd-radio.rs-boombox .needle {top: -6px; width: 3px; height: 66px; margin-left: -1.5px; background: #e0140a; box-shadow: 0 0 4px rgba(224,20,10,.6); }
.hd-radio.rs-boombox .deck {left: 380px; top: 244px; width: 300px; height: 196px; border-radius: 12px; overflow: hidden; background: linear-gradient(180deg, #2a2d30, #111315); box-shadow: inset 0 3px 10px rgba(0,0,0,.9), 0 0 0 3px #4a4f52; }
.hd-radio.rs-boombox .cass {left: 18px; top: 22px; width: 264px; height: 152px; border-radius: 8px; background: linear-gradient(180deg, #e8e2d2, #c7bfa9); box-shadow: 0 2px 4px rgba(0,0,0,.6); }
.hd-radio.rs-boombox .cass .lbl {left: 14px; right: 14px; top: 10px; height: 48px; border-radius: 4px; background: linear-gradient(180deg, #ff6b3d 0 22%, #ffb23d 22% 44%, #fff2d8 44%); }
.hd-radio.rs-boombox .cass .lbl b {left: 10px; right: 10px; bottom: 6px; font: 700 italic 12px/1 "Marker Felt", "Comic Sans MS", cursive; color: #2a2a7a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hd-radio.rs-boombox .cass .win {left: 52px; right: 52px; top: 70px; height: 52px; border-radius: 26px; background: rgba(30,20,10,.85); box-shadow: inset 0 2px 6px rgba(0,0,0,.8); }
.hd-radio.rs-boombox .reel {top: 6px; width: 40px; height: 40px; border-radius: 50%; background: radial-gradient(circle, #f1ede4 0 7px, transparent 8px), repeating-conic-gradient(#f1ede4 0 20deg, #3b2a1a 20deg 60deg); box-shadow: 0 0 0 6px #3b2a1a; animation: hdr-spin 2.4s linear infinite; animation-play-state: paused; }
.hd-radio.rs-boombox.playing .reel {animation-play-state: running; }
@keyframes hdr-spin {to {transform: rotate(360deg); }
}
.hd-radio.rs-boombox .reel.a {left: 18px; }
.hd-radio.rs-boombox .reel.b {right: 18px; }
.hd-radio.rs-boombox .deck .reflect {inset: 0; pointer-events: none; background: linear-gradient(160deg, rgba(255,255,255,.18), rgba(255,255,255,0) 35%); }
.hd-radio.rs-boombox .lcd {left: 380px; top: 456px; width: 300px; height: 46px; border-radius: 6px; padding: 0 12px; background: #0c0e0c; box-shadow: inset 0 2px 6px rgba(0,0,0,.9), 0 0 0 2px #4a4f52; color: #8dffb0; transition: background 1s; }
.hd-radio.rs-boombox.on .lcd {background: radial-gradient(120% 140% at 50% 50%, #133a20, #08180e); text-shadow: 0 0 6px rgba(120,255,160,.7); }
.hd-radio.rs-boombox .now {left: 12px; right: 12px; top: 5px; height: 36px; }
.hd-radio.rs-boombox .art {display: none; }
.hd-radio.rs-boombox .what b {font: 700 12px/1.25 "Courier New", monospace; letter-spacing: .08em; text-transform: uppercase; }
.hd-radio.rs-boombox .what em {font: 400 11px/1.25 "Courier New", monospace; }
.hd-radio.rs-boombox .clock {font: 700 11px/1 "Courier New", monospace; }
.hd-radio.rs-boombox .bands {left: 380px; top: 518px; width: 300px; gap: 6px; }
.hd-radio.rs-boombox .bands button {flex: 1; height: 50px; border-radius: 0 0 8px 8px; padding-top: 22px; font: 800 italic 10px/1 "Avenir Next", Arial, sans-serif; letter-spacing: .06em; color: #d8dde0; background: linear-gradient(180deg, #4c5154, #2a2d30); box-shadow: 0 5px 0 #0c0d0e, 0 7px 8px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.2); transition: transform .08s, box-shadow .08s; }
.hd-radio.rs-boombox .bands button.here {transform: translateY(4px); box-shadow: 0 1px 0 #0c0d0e, inset 0 1px 0 rgba(255,255,255,.15); color: #ffb23d; }
.hd-radio.rs-boombox .bands button::before {content: ""; position: absolute; left: 50%; top: 9px; width: 16px; height: 4px; margin-left: -8px; border-radius: 2px; background: #3a1a10; }
.hd-radio.rs-boombox.on .bands button.here::before {background: #ff5a2a; box-shadow: 0 0 6px #ff5a2a; }
.hd-radio.rs-boombox .knob {box-shadow: 0 6px 10px rgba(0,0,0,.7), 0 0 0 4px #0b0c0d; }
.hd-radio.rs-boombox .knob .rot {background: repeating-conic-gradient(#1b1d1f 0 6deg, #3c4144 6deg 12deg); }
.hd-radio.rs-boombox .knob .rot::before {content: ""; position: absolute; inset: 14px; border-radius: 50%; background: conic-gradient(from 20deg, #c9cdd0, #f7f8f9, #8f9496, #eef0f1, #9aa0a3, #f7f8f9, #c9cdd0); }
.hd-radio.rs-boombox .knob .rot::after {content: ""; position: absolute; left: 50%; top: 4px; width: 5px; height: 12px; margin-left: -2.5px; border-radius: 3px; background: #ff5a2a; }
.hd-radio.rs-boombox .knob .gloss {background: radial-gradient(circle at 36% 30%, rgba(255,255,255,.4), rgba(255,255,255,0) 40%); }
.hd-radio.rs-boombox .label {transform: translateX(-50%); font: 800 italic 11px/1 "Avenir Next", Arial, sans-serif; letter-spacing: .12em; color: #c9cdd0; }
.hd-radio.rs-boombox .logo {left: 530px; top: 214px; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; }
.hd-radio.rs-boombox .logo svg {position: relative; width: 20px; height: 20px; border-radius: 5px; filter: grayscale(1) brightness(1.6); }
.hd-radio.rs-boombox .logo span {position: relative; font: 800 italic 15px/1 "Avenir Next", Arial, sans-serif; letter-spacing: .14em; background: linear-gradient(180deg, #fff, #9aa0a3 60%, #e6e9ea); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hd-radio.rs-boombox .stripes {left: 380px; top: 236px; width: 0; height: 0; }
.hd-radio.rs-boombox .hdr-eq {left: 76px; top: 140px; display: flex; gap: 4px; align-items: flex-end; height: 70px; }
.hd-radio.rs-boombox .hdr-eq i {position: relative; width: 10px; height: 100%; border-radius: 2px; background: linear-gradient(0deg, #2bdc6a 0 55%, #ffd23d 55% 80%, #ff4a2a 80%); opacity: .12; -webkit-mask: repeating-linear-gradient(0deg, #000 0 5px, transparent 5px 7px); }
.hd-radio.rs-boombox.on .hdr-eq i {opacity: 1; animation: hdr-eq .8s infinite alternate; transform-origin: bottom; }
.hd-radio.rs-boombox .hdr-eq i:nth-child(2n) {animation-duration: .55s !important; }
.hd-radio.rs-boombox .hdr-eq i:nth-child(3n) {animation-duration: .67s !important; animation-delay: -.3s; }
@keyframes hdr-eq {from {clip-path: inset(85% 0 0 0); }
to {clip-path: inset(calc(55% - var(--vol) * 55%) 0 0 0); }
}
.hd-radio.rs-boombox .hdr-eq.r {left: auto; right: 76px; }
.hd-radio.rs-modern {width: 1000px; height: 560px; }
.hd-radio.rs-modern .shadow {left: 50px; right: 50px; bottom: -14px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.55); filter: blur(18px); }
.hd-radio.rs-modern .body {inset: 0; border-radius: 56px; overflow: hidden; background: linear-gradient(180deg, #f1ece4, #d9d2c6); box-shadow: inset 0 2px 0 #fff, inset 0 -4px 10px rgba(0,0,0,.15); }
.hd-radio.rs-modern .fabric {left: 28px; top: 28px; bottom: 28px; width: 420px; border-radius: 34px; background: linear-gradient(180deg, rgba(255,255,255,.08), rgba(0,0,0,.18)), var(--hdr-knit) 0 0 / 6px 6px, #8d877e; box-shadow: inset 0 4px 12px rgba(0,0,0,.35); }
.hd-radio.rs-modern .fabric::after {content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--hdr-noise) 0 0 / 200px; mix-blend-mode: soft-light; opacity: .6; }
.hd-radio.rs-modern .tag {left: 50%; bottom: 26px; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; padding: 6px 12px 6px 7px; border-radius: 99px; background: rgba(255,255,255,.18); backdrop-filter: blur(6px); }
.hd-radio.rs-modern .tag svg {position: relative; width: 20px; height: 20px; border-radius: 6px; }
.hd-radio.rs-modern .tag span {position: relative; font: 700 11px/1 "Avenir Next", sans-serif; letter-spacing: .2em; color: #fff; }
.hd-radio.rs-modern .panel {left: 476px; right: 28px; top: 28px; bottom: 28px; border-radius: 34px; background: linear-gradient(160deg, #2c2650, #1a1634); box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 0 1px rgba(255,255,255,.08); overflow: hidden; color: #f3efff; }
.hd-radio.rs-modern .panel::before {content: ""; position: absolute; inset: 0; background: radial-gradient(70% 60% at 20% 0%, rgba(155,128,255,.45), transparent 70%); opacity: .3; transition: opacity 1.2s; }
.hd-radio.rs-modern.on .panel::before {opacity: 1; }
.hd-radio.rs-modern .now {left: 28px; right: 28px; top: 28px; height: 120px; gap: 18px; }
.hd-radio.rs-modern .art {width: 120px; height: 120px; border-radius: 22px; box-shadow: 0 14px 30px rgba(0,0,0,.45); }
.hd-radio.rs-modern .what b {font: 650 22px/1.2 "Avenir Next", sans-serif; }
.hd-radio.rs-modern .what em {font: 500 14px/1.5 "Avenir Next", sans-serif; opacity: .75; }
.hd-radio.rs-modern .what em span {display: block; padding-left: 0; animation: none; overflow: hidden; text-overflow: ellipsis; }
.hd-radio.rs-modern .clock {font: 600 13px/1 "Avenir Next", sans-serif; opacity: .6; }
.hd-radio.rs-modern .track {left: 40px; right: 40px; top: 186px; height: 40px; }
.hd-radio.rs-modern .line {left: 0; right: 0; top: 18px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.14); }
.hd-radio.rs-modern .names span {top: 30px; font: 600 10px/1 "Avenir Next", sans-serif; letter-spacing: .06em; opacity: .55; }
.hd-radio.rs-modern .names span::before {content: ""; position: absolute; left: 50%; top: -15px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: rgba(255,255,255,.5); }
.hd-radio.rs-modern .names span.here {opacity: 1; color: #fff; }
.hd-radio.rs-modern .nums, .hd-radio.rs-modern .ticks, .hd-radio.rs-modern .band, .hd-radio.rs-modern .mhz {display: none; }
.hd-radio.rs-modern .needle {top: 10px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 5px rgba(155,128,255,.45), 0 0 18px rgba(155,128,255,.9); }
.hd-radio.rs-modern .presets {left: 28px; right: 28px; top: 250px; gap: 8px; }
.hd-radio.rs-modern .presets button {flex: 1; height: 40px; border-radius: 14px; font: 650 12px/1 "Avenir Next", sans-serif; background: rgba(255,255,255,.1); }
.hd-radio.rs-modern .presets button.here {background: #fff; color: #2a1f5c; }
.hd-radio.rs-modern .bands {left: 28px; top: 312px; gap: 6px; }
.hd-radio.rs-modern .bands button {padding: 7px 12px; border-radius: 99px; font: 700 10.5px/1 "Avenir Next", sans-serif; letter-spacing: .08em; background: rgba(255,255,255,.07); color: rgba(255,255,255,.7); }
.hd-radio.rs-modern .bands button.here {background: rgba(155,128,255,.45); color: #fff; }
.hd-radio.rs-modern .ctl {position: absolute; left: 28px; right: 28px; bottom: 26px; height: 64px; display: flex; gap: 12px; align-items: center; }
.hd-radio.rs-modern .pwr {position: relative; flex: none; width: 64px; height: 64px; border-radius: 22px; display: grid; place-items: center; color: rgba(255,255,255,.55); background: rgba(255,255,255,.08); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); transition: background .4s, color .4s, box-shadow .4s; }
.hd-radio.rs-modern .pwr svg {width: 26px; height: 26px; }
.hd-radio.rs-modern.on .pwr {color: #fff; background: linear-gradient(160deg, #9b80ff, #6a4cf0); box-shadow: 0 8px 24px rgba(124,92,255,.55), inset 0 1px 0 rgba(255,255,255,.35); }
.hd-radio.rs-modern .pwr:active {transform: scale(.94); }
.hd-radio.rs-modern .vol {position: relative; flex: 1; height: 64px; border-radius: 22px; display: flex; align-items: center; gap: 14px; padding: 0 20px; background: rgba(255,255,255,.08); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); color: rgba(255,255,255,.7); touch-action: none; cursor: pointer; }
.hd-radio.rs-modern .vol > svg {position: relative; flex: none; width: 24px; height: 24px; }
.hd-radio.rs-modern .vol .bar {position: relative; flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,.14); }
.hd-radio.rs-modern .vol .fill {position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--level, 0) * 100%); border-radius: inherit; background: linear-gradient(90deg, #7b5cff, #c2b2ff); box-shadow: 0 0 12px rgba(155,128,255,.7); transition: width .25s; }
.hd-radio.rs-modern .vol .thumb {position: absolute; top: 50%; left: calc(var(--level, 0) * 100%); width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.4); transition: left .25s; }
.hd-radio.rs-modern.turning .vol .fill, .hd-radio.rs-modern.turning .vol .thumb {transition: none; }
.hd-radio.rs-modern .volnum {position: relative; flex: none; width: 34px; text-align: right; font: 650 17px/1 "Avenir Next", sans-serif; color: #fff; font-variant-numeric: tabular-nums; }
.hd-radio.rs-modern .track {touch-action: none; cursor: grab; }
.hd-radio.rs-modern .track::before {content: ""; position: absolute; inset: -14px 0; }
.hd-radio.rs-modern.tuning .needle {transition: none; transform: scale(1.15); }
.hd-radio.rs-modern .power {left: 476px; top: 0; }
`;
