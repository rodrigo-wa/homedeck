// The "Live sky" background (components/SkyScene.tsx): colors per time of day, the sun or moon, stars,
// drifting clouds, rain, snow, fog and storm flashes. The motion runs only with the animated background
// on, and never for reduced motion.
export const themeSky = String.raw`
.app-shell .sk-scene { position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.app-shell.bg-live-sky .ambient-background { display: none; }
.app-shell .sk-scene > * { position: absolute; }
.app-shell .sk-sky { inset: 0; transition: background 4s ease; }
.app-shell .sk--dawn .sk-sky { background: linear-gradient(180deg, #2a2a66 0%, #6f5aa6 34%, #e98aa0 64%, #ffc08f 88%, #ffe2b0 100%); }
.app-shell .sk--day .sk-sky { background: linear-gradient(180deg, #1b4f96 0%, #2f74c0 40%, #5ea4dd 75%, #9ccdef 100%); }
.app-shell .sk--dusk .sk-sky { background: linear-gradient(180deg, #221a4e 0%, #5b2a6e 32%, #c4507a 60%, #f2894f 84%, #ffc36b 100%); }
.app-shell .sk--night .sk-sky { background: linear-gradient(180deg, #050816 0%, #0d1530 45%, #1b2752 85%, #26346a 100%); }
/* Overcast: the same hour, greyed. */
.app-shell :is(.sk-w--cloudy, .sk-w--rain, .sk-w--storm, .sk-w--snow, .sk-w--fog) .sk-sky { filter: saturate(.45) brightness(.82); }
.app-shell .sk-w--storm .sk-sky { filter: saturate(.3) brightness(.6); }

.app-shell .sk-stars { inset: 0; width: 100%; height: 100%; fill: #fff; }
.app-shell .sk-stars circle { animation: sk-twinkle 4s ease-in-out infinite; }
.app-shell :is(.sk--dawn, .sk--dusk) .sk-stars { opacity: .35; height: 40%; }
.app-shell :is(.sk-w--cloudy, .sk-w--rain, .sk-w--storm, .sk-w--snow, .sk-w--fog) .sk-stars { opacity: .15; }

/* The sun: a bright disc with a soft rim (::after) inside one continuous glow (::before) that starts at
   the disc itself, so there is no dark ring between them; warmer and larger near the horizon. */
.app-shell .sk-sun { left: var(--sk-x); top: var(--sk-y); width: 0; height: 0; animation: sk-pulse 8s ease-in-out infinite;
  --sun-core: #fffffa; --sun-mid: #fff6d6; --sun-glow: 255,232,170; --sun-size: 92px; --sun-halo: 520px; }
.app-shell .sk-sun::before, .app-shell .sk-sun::after { content: ""; position: absolute; left: 0; top: 0; border-radius: 50%; translate: -50% -50%; }
.app-shell .sk-sun::before { width: var(--sun-halo); height: var(--sun-halo);
  background: radial-gradient(circle closest-side, rgba(var(--sun-glow),.8) 0 15%, rgba(var(--sun-glow),.5) 21%, rgba(var(--sun-glow),.24) 34%, rgba(var(--sun-glow),.08) 58%, rgba(var(--sun-glow),.025) 78%, rgba(var(--sun-glow),0) 100%); }
.app-shell .sk-sun::after { width: var(--sun-size); height: var(--sun-size);
  background: radial-gradient(circle closest-side, var(--sun-core) 0 56%, var(--sun-mid) 76%, rgba(var(--sun-glow),.6) 90%, rgba(var(--sun-glow),0) 100%);
  box-shadow: 0 0 28px 10px rgba(var(--sun-glow),.45); }
.app-shell :is(.sk--dawn, .sk--dusk) .sk-sun { --sun-core: #fff8e6; --sun-mid: #ffdca6; --sun-glow: 255,165,105; --sun-size: 108px; --sun-halo: 640px; }
.app-shell :is(.sk-w--cloudy, .sk-w--rain, .sk-w--storm, .sk-w--snow, .sk-w--fog) .sk-sun { opacity: .35; filter: blur(6px); }
/* The moon, with a soft halo and two shadows for its seas. */
.app-shell .sk-moon { left: 52%; top: 12%; width: 74px; height: 74px; margin: -37px 0 0 -37px; border-radius: 50%;
  background: radial-gradient(circle at 34% 38%, rgba(160,170,200,.35) 0 9%, transparent 10%), radial-gradient(circle at 62% 64%, rgba(160,170,200,.3) 0 12%, transparent 13%), radial-gradient(circle at 40% 40%, #fdfcf2, #d9dbe6);
  box-shadow: 0 0 60px 18px rgba(220,230,255,.22); }

/* Clouds: soft puffs drifting across, each at its own height, size and pace. */
.app-shell .sk-clouds { inset: 0; }
.app-shell .sk-cloud { position: absolute; left: -30%; top: var(--c-top); width: 360px; height: 110px; transform: scale(var(--c-scale)); opacity: .75;
  background:
    radial-gradient(ellipse 34% 60% at 30% 62%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%),
    radial-gradient(ellipse 30% 70% at 52% 46%, rgba(255,255,255,.95), rgba(255,255,255,0) 70%),
    radial-gradient(ellipse 34% 58% at 72% 62%, rgba(255,255,255,.9), rgba(255,255,255,0) 70%);
  filter: blur(4px); animation: sk-drift var(--c-speed) linear infinite; animation-delay: var(--c-delay); }
.app-shell .sk--night .sk-cloud { opacity: .22; }
.app-shell :is(.sk--dawn, .sk--dusk) .sk-cloud { opacity: .55; filter: blur(4px) sepia(.5) hue-rotate(-30deg) saturate(2.2); }
.app-shell :is(.sk-w--cloudy, .sk-w--rain, .sk-w--snow) .sk-cloud { opacity: .7; filter: blur(5px) grayscale(.6) brightness(.85); }
.app-shell .sk-w--storm .sk-cloud { opacity: .85; filter: blur(5px) grayscale(.8) brightness(.55); }

/* Rain: thin streaks falling at a slight slant. */
.app-shell .sk-rain { inset: -10% 0 0; transform: rotate(8deg); }
.app-shell .sk-rain i { position: absolute; top: -10%; width: 1.5px; border-radius: 1px; background: linear-gradient(rgba(220,235,255,0), rgba(220,235,255,.65)); animation: sk-fall linear infinite; }
/* Snow: flakes drifting down, swaying. */
.app-shell .sk-snow { inset: 0; }
.app-shell .sk-snow i { position: absolute; top: -5%; border-radius: 50%; background: rgba(255,255,255,.9); box-shadow: 0 0 6px rgba(255,255,255,.6); animation: sk-snow linear infinite; }
/* Fog: two pale veils sliding past each other. */
.app-shell .sk-fog { left: -20%; right: -20%; top: 40%; bottom: 0; background: radial-gradient(ellipse 50% 40% at 30% 60%, rgba(230,235,245,.35), transparent 70%), radial-gradient(ellipse 45% 35% at 75% 55%, rgba(230,235,245,.3), transparent 70%); filter: blur(10px); animation: sk-fog 40s ease-in-out infinite alternate; }
.app-shell .sk-fog--2 { top: 55%; animation-duration: 55s; animation-direction: alternate-reverse; opacity: .8; }
/* Storm: now and then the whole sky flashes. */
.app-shell .sk-flash { inset: 0; background: rgba(230,240,255,.55); opacity: 0; animation: sk-flash 9s steps(1) infinite; }

/* Distant hills on the horizon, darker at night. */
.app-shell .sk-hills { left: 0; right: 0; bottom: 0; width: 100%; height: 22%; }
.app-shell .sk-hill--back { fill: rgba(20,30,60,.45); }
.app-shell .sk-hill--front { fill: rgba(12,18,40,.6); }
.app-shell .sk--day .sk-hill--back { fill: rgba(20,60,90,.35); }
.app-shell .sk--day .sk-hill--front { fill: rgba(15,40,70,.5); }
.app-shell :is(.sk--dawn, .sk--dusk) .sk-hill--back { fill: rgba(60,25,70,.45); }
.app-shell :is(.sk--dawn, .sk--dusk) .sk-hill--front { fill: rgba(35,15,45,.65); }
/* A light veil at the top, where the clock and status sit, so white text always reads. */
.app-shell .sk-shade { inset: 0; background: linear-gradient(180deg, rgba(5,10,30,.28), rgba(5,10,30,0) 35%, rgba(5,10,30,0) 70%, rgba(5,10,30,.25)); }
.app-shell .sk--day .sk-shade { background: linear-gradient(180deg, rgba(5,20,50,.3), rgba(5,20,50,.08) 40%, rgba(5,20,50,.18)); }

@keyframes sk-twinkle { 50% { opacity: .25; } }
@keyframes sk-pulse { 50% { transform: scale(1.06); } }
@keyframes sk-drift { from { transform: translateX(0) scale(var(--c-scale)); } to { transform: translateX(160vw) scale(var(--c-scale)); } }
@keyframes sk-fall { to { transform: translateY(120vh); } }
@keyframes sk-snow { 0% { transform: translate(0, 0); } 50% { transform: translate(18px, 55vh); } 100% { transform: translate(-10px, 110vh); } }
@keyframes sk-fog { to { transform: translateX(10%); } }
@keyframes sk-flash { 0%, 100% { opacity: 0; } 61% { opacity: .9; } 62% { opacity: 0; } 64% { opacity: .6; } 65% { opacity: 0; } }

.app-shell.ambient-still .sk-scene *, .app-shell.ambient-still .sk-scene * { animation-play-state: paused !important; }
.app-shell.ambient-still .sk-flash { display: none; }
@media (prefers-reduced-motion: reduce) { .app-shell .sk-scene * { animation: none !important; } .app-shell .sk-flash { display: none; } }

@media (max-width: 720px) { .app-shell .sk-moon { left: 84%; top: 5%; width: 48px; height: 48px; margin: -24px 0 0 -24px; } }
`;
