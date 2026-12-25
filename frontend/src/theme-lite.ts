// The Lite layout (lite.ts): the Grid in flat colors. Nothing is see-through, so nothing behind a card has to be drawn
// again; nothing moves, so the tablet rests between touches. The rules use !important because they answer for every card.
export const themeLite = String.raw`
.app-shell.view-lite { background: var(--lt-bg); }
.app-shell.view-lite, .app-shell.view-lite *, .app-shell.view-lite *::before, .app-shell.view-lite *::after { animation: none !important; transition: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; box-shadow: none !important; text-shadow: none !important; filter: none !important; will-change: auto !important; scroll-behavior: auto !important; }
/* What opens over the panel is solid too, and so is the bar that stands over the cards. */
.app-shell.view-lite :is(.weather-modal__panel, .entity-modal__panel, .light-sheet__panel, .hd-sheet) { background: #1d1a21; }
.app-shell.view-lite :is(.hd-player, .hd-saver) { background: var(--ambient-4); }
.app-shell.view-lite .hdx-select__list { background: #f4f2f0; }
.app-shell.view-lite > :is(.navigation-dock, .edit-fab:not(.edit-fab--on)) { background: var(--lt-bar); }
.app-shell.view-lite .hd-player__bg { display: none; }
/* The Recap turns its pages when this bar ends. */
.app-shell.view-lite .rc-bars--run { animation-name: rc-fill !important; animation-duration: 9s !important; animation-timing-function: linear !important; animation-fill-mode: forwards !important; }
.app-shell.view-lite [data-fade] { -webkit-mask-image: none !important; mask-image: none !important; }
`;
