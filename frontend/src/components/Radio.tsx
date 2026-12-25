// A media player drawn as a radio (Pro, the card's options → Radio style): its double and large card
// and its full-screen player. Loaded on demand, with its style sheet, only by those who pick a style.
//
// The stations are the player's sources (a Sonos lists its favorites there), up to 20, in bands of 5
// (FM, AM, SW, LW). A player without sources (Spotify, whose sources are speakers) gets the tracks
// instead: the needle follows the song and the tuning knob skips back and forth. The volume knob
// sets the volume and, tapped, switches the player on or off.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { TranslationKey } from "../i18n";
import { spotifyPlayPause } from "../devicePrefs";
import { mediaSources } from "../devices";
import { MEDIA, isSpotify, mediaCan, mediaSeconds, usePlaybackClock } from "../spotify";
import { themeRadio } from "../theme-radio";
import type { RadioStyle } from "../types/config";
import type { DiscoveredEntity } from "../types/discovery";
import type { HomeAssistant } from "../types/home-assistant";

// ---------- textures, drawn once as SVG and used as backgrounds ----------
const svg = (w: number, h: number, body: string) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`)}")`;
const FILTER = "<filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>";
const weave = (a: string, b: string, c: string) => svg(6, 6, `<rect width='6' height='6' fill='${a}'/><rect width='3' height='2' y='0.5' fill='${b}'/><rect x='3' y='3.5' width='3' height='2' fill='${b}'/><rect x='0.5' y='3' width='2' height='3' fill='${c}'/><rect x='3.5' width='2' height='3' fill='${c}'/>`);
let textures: Record<string, string> | null = null;
function texturesOnce(): Record<string, string> {
  textures ??= {
    "--hdr-walnut": svg(1000, 600, `${FILTER}<feTurbulence type='fractalNoise' baseFrequency='0.0016 0.028' numOctaves='5' seed='11' result='n'/><feTurbulence type='fractalNoise' baseFrequency='0.004 0.006' numOctaves='2' seed='20' result='d'/><feDisplacementMap in='n' in2='d' scale='70' xChannelSelector='R' yChannelSelector='G' result='w'/><feComponentTransfer in='w' result='rings'><feFuncR type='table' tableValues='0 .55 .15 .8 .3 1 .2 .7 .05 .6 .25 .9 .1'/></feComponentTransfer><feTurbulence type='fractalNoise' baseFrequency='0.9 0.018' numOctaves='2' seed='14' result='p'/><feComposite in='rings' in2='p' operator='arithmetic' k1='0' k2='.85' k3='.22' k4='-.06' result='m'/><feColorMatrix in='m' values='.41 0 0 0 .15  .22 0 0 0 .06  .09 0 0 0 .02  0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#f)'/>`),
    "--hdr-brushed": svg(1000, 440, `${FILTER}<feTurbulence type='fractalNoise' baseFrequency='0.0012 0.75' numOctaves='3' seed='5'/><feColorMatrix values='.22 0 0 0 .66  .22 0 0 0 .67  .22 0 0 0 .69  0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#f)'/>`),
    "--hdr-plastic": svg(300, 300, `${FILTER}<feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2' seed='2'/><feColorMatrix values='.07 0 0 0 .06  .07 0 0 0 .065  .07 0 0 0 .07  0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#f)'/>`),
    "--hdr-noise": svg(200, 200, "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='4'/></filter><rect width='100%' height='100%' filter='url(#n)'/>"),
    "--hdr-cloth-gold": weave("#7a5426", "#d6b07a", "#b58b52"),
    "--hdr-cloth-dark": weave("#241812", "#4a372a", "#3a2a20"),
    "--hdr-knit": weave("#7d776e", "#9a948a", "#8a847a"),
  };
  return textures;
}

/** The style sheet goes into the panel's shadow root the first time a radio shows. */
function useSheet(ref: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = ref.current?.getRootNode() as (ShadowRoot | Document) | undefined;
    if (!root) return;
    const host = root instanceof Document ? root.head : root;
    if (host.querySelector("style[data-hd-radio]")) return;
    const style = document.createElement("style");
    style.dataset.hdRadio = "";
    style.textContent = themeRadio;
    host.appendChild(style);
  }, [ref]);
}

// ---------- the styles ----------
const POWER_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/></svg>`;
const SPEAKER_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18.3 6.5a8 8 0 0 1 0 11"/></svg>`;
const LOGO = `<svg class="hdr-logo" viewBox="0 0 512 512" aria-hidden="true"><rect class="a" width="512" height="512" rx="116"/><rect class="b" x="104" y="104" width="136" height="184" rx="36"/><rect class="c" x="272" y="104" width="136" height="104" rx="36"/><rect class="c" x="104" y="320" width="136" height="88" rx="32"/><rect class="c" x="272" y="240" width="136" height="168" rx="36"/><circle class="d" cx="148" cy="152" r="18"/></svg>`;
const NOW = `<div class="now"><i class="art"></i><div class="what"><b data-station></b><em><span data-song></span></em></div><span class="clock" data-clock></span></div>`;
const TRACK = `<div class="track"><div class="names"></div><i class="line"></i><span class="band">FM</span><span class="mhz">MHz</span><div class="nums"></div><i class="ticks"></i><i class="needle"></i></div>`;
const knob = (kind: string, x: number, y: number, s: number) => `<div class="knob" data-knob="${kind}" role="slider" style="left:${x}px;top:${y}px;--s:${s}px"><i class="rot"></i><i class="gloss"></i></div>`;
const label = (text: string, x: number, y: number) => `<span class="label" style="left:${x}px;top:${y}px">${text}</span>`;

interface Skin { glow: string; marks?: number[]; markR?: number[]; html: (l: Record<string, string>) => string }
const SKINS: Record<RadioStyle, Skin> = {
  console: { glow: "rgba(120,62,20,.55)", marks: [-100, -40, 30, 95], markR: [62, 68, 68, 62], html: (l) => `
    <i class="shadow"></i><div class="body"></div><div class="plinth"></div>
    <i class="brass-h" style="left:34px;right:34px;top:24px"></i><i class="brass-h" style="left:34px;right:34px;bottom:40px"></i>
    <i class="brass-v" style="left:30px;top:30px;bottom:44px"></i><i class="brass-v" style="right:30px;top:30px;bottom:44px"></i>
    <i class="screw" style="left:40px;top:290px"></i><i class="screw" style="right:40px;top:290px"></i>
    <div class="speaker s-pulse"><div class="bar"></div><div class="plate">${LOGO}<span>HOMEDECK</span></div></div>
    <div class="tubes"><i class="tubeglow"></i>${'<b class="tube"><i></i></b>'.repeat(4)}</div>
    <div class="dial"><div class="glass">${NOW}${TRACK}<div class="static"></div><i class="reflect"></i></div></div>
    <div class="presets"></div><i class="pilot"></i>
    ${knob("volume", 625, 496, 86)}${label(l.volume, 625, 440)}
    ${knob("tune", 750, 496, 86)}${label(l.tune, 750, 440)}
    ${knob("band", 880, 496, 78)}` },
  bakelite: { glow: "rgba(140,30,30,.5)", marks: [-80, -30, 30, 80], markR: [58, 58, 58, 58], html: (l) => `
    <i class="shadow"></i><div class="body"></div><i class="rim"></i>
    <div class="grille"><div class="louvres">${"<i></i>".repeat(8)}</div></div>
    <div class="badge">${LOGO}<span>HOMEDECK</span></div>
    <div class="bezel"><div class="face">${TRACK}<i class="hub"></i>${NOW}<div class="static"></div><i class="reflect"></i></div></div>
    <i class="pilot"></i>
    ${knob("volume", 560, 548, 80)}${label(l.volume, 560, 498)}
    ${knob("band", 700, 562, 56)}
    ${knob("tune", 840, 548, 80)}${label(l.tune, 840, 498)}` },
  hifi: { glow: "rgba(40,90,160,.45)", marks: [-120, -60, 0, 60], markR: [56, 54, 50, 54], html: (l) => `
    <i class="shadow"></i><i class="side l"></i><i class="side r"></i><div class="face"></div>
    <div class="window"><div class="meter l"><i class="arc"></i><i></i><b>SIGNAL</b></div><div class="meter r"><i class="arc"></i><i></i><b>TUNING</b></div>
      <div class="scale">${NOW}${TRACK}<div class="static"></div></div><i class="reflect"></i></div>
    <div class="brand">${LOGO}<span>HOMEDECK</span><small>STEREO RECEIVER</small></div><span class="stereo">● FM STEREO</span>
    ${knob("band", 160, 340, 64)}
    <div class="presets"></div>
    <i class="switch" style="left:704px;top:308px"></i><span class="slab" style="left:711px;top:356px">LOUDNESS</span>
    <i class="switch" style="left:764px;top:308px"></i><span class="slab" style="left:771px;top:356px">MUTING</span>
    ${knob("tune", 870, 330, 96)}${label(l.tune, 870, 388)}
    ${knob("volume", 985, 330, 92)}${label(l.volume, 985, 388)}` },
  boombox: { glow: "rgba(200,60,40,.35)", html: (l) => `
    <i class="shadow"></i><i class="handle"></i><div class="lugs"><i style="left:0"></i><i style="right:0"></i></div>
    <div class="body"></div><i class="chrome"></i>
    <div class="tuner"><div class="glass">${TRACK}<div class="static"></div></div><i class="reflect"></i></div>
    ${knob("tune", 120, 174, 70)}${label(l.tune, 120, 226)}
    ${knob("volume", 940, 174, 70)}${label(l.volume, 940, 226)}
    <div class="spk l s-pulse"><div class="mesh"><i class="cone"></i></div><i class="shine"></i></div>
    <div class="spk r s-pulse"><div class="mesh"><i class="cone"></i></div><i class="shine"></i></div>
    <div class="logo">${LOGO}<span>HOMEDECK</span></div>
    <div class="deck"><div class="cass"><div class="lbl"><b data-tape></b></div><div class="win"><i class="reel a"></i><i class="reel b"></i></div></div><i class="reflect"></i></div>
    <div class="lcd">${NOW}</div>
    <div class="bands"></div>` },
  modern: { glow: "rgba(110,80,220,.45)", html: (l) => `
    <i class="shadow"></i><div class="body"></div>
    <div class="fabric s-pulse"><div class="tag">${LOGO}<span>HOMEDECK</span></div></div>
    <div class="panel">${NOW}${TRACK.replace('class="track"', `class="track" data-slide="tune" role="slider" aria-label="${l.tune}"`)}<div class="presets"></div><div class="bands"></div>
      <div class="ctl"><button class="pwr" data-act="power" aria-label="${l.power}" type="button">${POWER_ICON}</button><div class="vol" data-slide="volume" role="slider" aria-label="${l.volume}">${SPEAKER_ICON}<div class="bar"><i class="fill"></i><i class="thumb"></i></div><span class="volnum"></span></div></div></div>` },
};


const BAND_NAMES = ["FM", "AM", "SW", "LW"];
const PER_BAND = 5;
const STATIONS = 20;
const escape = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
/** A station's key: the first word of its name, short enough for a key. */
const GENERIC = /^(radio|rádio|radyo|the|la|le|el|il|de|fm|am|web)$/i;
const keyOf = (name: string) => { const words = name.split(/[\s·|:-]+/).filter(Boolean); return (words.find((word) => !GENERIC.test(word)) ?? words[0] ?? name).slice(0, 8).toUpperCase(); };
/** Where a station sits on the scale of its band. */
const spot = (index: number, count: number) => (count <= 1 ? 0.5 : 0.08 + (0.84 * index) / (count - 1));
const OFF = new Set(["off", "standby", "unavailable", "unknown"]);

/** What the radio shows and does, read from the player each time it changes. `onChoose` is called when Spotify has
 * nowhere to play: like its usual card, it asks for the speaker instead of failing. */
export function useRadioModel(entity: DiscoveredEntity, hass: HomeAssistant, t: (key: TranslationKey) => string, onChoose: () => void) {
  const state = hass.states[entity.entity_id];
  const attrs = state?.attributes ?? {};
  const playing = state?.state === "playing";
  usePlaybackClock(playing);
  const spotify = isSpotify(entity);
  const all = spotify ? [] : mediaSources(state).slice(0, STATIONS);
  const stations = all.length >= 2 && mediaCan(state, MEDIA.SELECT_SOURCE);
  const bands: string[][] = stations ? Array.from({ length: Math.ceil(all.length / PER_BAND) }, (_, index) => all.slice(index * PER_BAND, index * PER_BAND + PER_BAND)) : [[]];
  const source = typeof attrs.source === "string" ? attrs.source : "";
  const title = typeof attrs.media_title === "string" ? attrs.media_title : "";
  const artist = [attrs.media_artist ?? attrs.media_series_title, attrs.media_album_name].filter((part) => typeof part === "string" && part).join(" · ");
  const canPlay = mediaCan(state, MEDIA.PLAY) || mediaCan(state, MEDIA.PAUSE);
  const powered = Boolean(state) && !OFF.has(state!.state);
  const [position, duration] = mediaSeconds(state);
  const picture = typeof attrs.entity_picture === "string" && title ? attrs.entity_picture : "";
  const name = stations && source ? source : title || entity.name;
  const song = !powered ? t("off") : stations && source ? [title, artist].filter(Boolean).join(" · ") : title ? artist : spotify && !canPlay ? t("chooseWhereToPlay") : t("nothingPlaying");
  const volume = typeof attrs.volume_level === "number" ? Math.round(attrs.volume_level * 100) : null;
  const call = (service: string, data: Record<string, unknown> = {}) => void hass.callService("media_player", service, { entity_id: entity.entity_id, ...data });
  // The same as the play button of the usual card.
  const play = () => {
    if (!state || state.state === "unavailable") return;
    if (!powered && mediaCan(state, MEDIA.TURN_ON)) call("turn_on");
    else if (spotify) { if (!spotifyPlayPause(hass, entity.entity_id, state)) onChoose(); }
    else call(title && powered ? "media_play_pause" : "media_play");
  };
  return {
    powered, playing, stations, bands, source, name, song, picture, volume, call,
    progress: duration > 0 ? Math.min(1, position / duration) : 0,
    canStep: mediaCan(state, MEDIA.VOLUME_STEP) || mediaCan(state, MEDIA.VOLUME_SET),
    canSet: mediaCan(state, MEDIA.VOLUME_SET),
    play,
    skip: (next: boolean) => { if (powered && mediaCan(state, next ? MEDIA.NEXT : MEDIA.PREVIOUS)) call(next ? "media_next_track" : "media_previous_track"); },
    power: () => {
      if (powered && !spotify && Number(attrs.supported_features) > 0 && mediaCan(state, MEDIA.TURN_OFF)) call("turn_off");
      else play();
    },
    labels: { power: t("playerPower"), volume: t("volume").toUpperCase(), tune: t("radioTune").toUpperCase(), previous: t("previous"), next: t("next"), play: playing ? t("pause") : t("play") },
  };
}
type Model = ReturnType<typeof useRadioModel>;

interface Live { band: number; followed: string; vol: number | null; drag: number | null; hold: number | null; tuning: boolean; turned: number; sent: number; keys: string; volTimer?: number; holdTimer?: number }

/** The radio itself, scaled to the place it has: half a card or the whole screen. */
export function RadioView({ model, style, className }: { model: Model; style: RadioStyle; className?: string }) {
  const fit = useRef<HTMLDivElement>(null);
  const node = useRef<HTMLDivElement | null>(null);
  const latest = useRef(model);
  latest.current = model;
  const live = useRef<Live>({ band: 0, followed: "\u0000", vol: null, drag: null, hold: null, tuning: false, turned: 0, sent: 0, keys: "" });
  useSheet(fit);

  // The drawing of the style, built once per style; the knobs answer to the finger.
  useLayoutEffect(() => {
    const box = fit.current!;
    const skin = SKINS[style];
    const radio = document.createElement("div");
    radio.className = `hd-radio rs-${style}`;
    for (const [key, value] of Object.entries(texturesOnce())) radio.style.setProperty(key, value);
    radio.innerHTML = skin.html(Object.fromEntries(Object.entries(latest.current.labels).map(([key, value]) => [key, escape(value)])));
    const nums = radio.querySelector(".nums");
    if (nums) for (const n of [88, 92, 96, 100, 104, 108]) nums.insertAdjacentHTML("beforeend", `<span style="--p:${(n - 88) / 20}">${n}</span>`);
    box.appendChild(radio);
    node.current = radio;
    live.current.keys = "";
    const size = () => {
      const scale = Math.min(box.clientWidth / (radio.offsetWidth + 30), box.clientHeight / (radio.offsetHeight + 40));
      if (scale > 0) radio.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };
    size();
    const watch = new ResizeObserver(size);
    watch.observe(box);
    const unbind = bindKnobs(radio, latest, live, () => paint(radio, latest.current, live.current, skin));
    paint(radio, latest.current, live.current, skin);
    return () => { watch.disconnect(); unbind(); radio.remove(); node.current = null; };
  }, [style]);

  useLayoutEffect(() => { if (node.current) paint(node.current, model, live.current, SKINS[style]); });
  useEffect(() => { const timer = window.setInterval(() => node.current && paint(node.current, latest.current, live.current, SKINS[style]), 30000); return () => window.clearInterval(timer); }, [style]);
  return <div className={className ?? "hd-radio-fit"} ref={fit} />;
}

function paint(radio: HTMLElement, m: Model, ui: Live, skin: Skin) {
  // The band in view follows the station playing, unless turned to another one by hand.
  if (m.source !== ui.followed) { ui.followed = m.source; const at = m.bands.findIndex((band) => band.includes(m.source)); if (at >= 0) ui.band = at; }
  ui.band = Math.min(ui.band, m.bands.length - 1);
  const band = m.bands[ui.band] ?? [];
  const here = band.indexOf(m.source);
  const settled = ui.hold ?? (m.stations ? (here >= 0 ? spot(here, band.length) : 0.02) : m.progress);
  const pos = ui.drag ?? settled;
  const near = m.stations ? band.reduce((best, _, index) => (Math.abs(spot(index, band.length) - pos) < Math.abs(spot(best, band.length) - pos) ? index : best), 0) : -1;
  const close = !m.stations || ui.drag == null || Math.abs(spot(near, band.length) - pos) < 0.03;
  const volume = ui.vol ?? m.volume ?? 40;
  radio.classList.toggle("on", m.powered);
  radio.classList.toggle("playing", m.playing);
  radio.classList.toggle("tuning", m.powered && ui.tuning && !close);
  radio.style.setProperty("--pos", String(pos));
  radio.style.setProperty("--vol", String(m.playing ? volume / 100 : 0));
  radio.style.setProperty("--level", String(m.powered ? volume / 100 : 0));
  const name = close ? m.name : "· · ·";
  radio.querySelectorAll("[data-station]").forEach((el) => { el.textContent = name; });
  radio.querySelectorAll("[data-song]").forEach((el) => { el.textContent = close ? m.song : ""; });
  radio.querySelectorAll("[data-tape]").forEach((el) => { el.textContent = m.name; });
  radio.querySelectorAll<HTMLElement>(".art").forEach((el) => { el.style.setProperty("--art", m.picture ? `center / cover no-repeat url("${m.picture.replaceAll('"', "%22")}")` : "linear-gradient(135deg, #b58a45, #6b4a1c)"); });
  const now = new Date();
  radio.querySelectorAll("[data-clock]").forEach((el) => { el.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`; });
  // The scale, the keys and the band buttons are rebuilt only when what they list changes.
  const keys = JSON.stringify([ui.band, band, m.stations, m.labels.play, m.bands.length]);
  if (keys !== ui.keys) {
    ui.keys = keys;
    const names = radio.querySelector(".names");
    if (names) names.innerHTML = band.map((station, index) => `<span data-i="${index}" style="--p:${spot(index, band.length)}">${escape(keyOf(station))}</span>`).join("");
    // Without stations the keys go back, play or pause, and skip, on the keys or, without them, the band buttons.
    const transport = `<button data-do="media_previous_track" type="button">${escape(m.labels.previous.toUpperCase())}</button><button data-do="media_play_pause" type="button">${escape(m.labels.play.toUpperCase())}</button><button data-do="media_next_track" type="button">${escape(m.labels.next.toUpperCase())}</button>`;
    const presets = radio.querySelector(".presets");
    if (presets) presets.innerHTML = m.stations ? band.map((station, index) => `<button data-station-key="${index}" title="${escape(station)}" type="button">${escape(keyOf(station))}</button>`).join("") : transport;
    const bands = radio.querySelector(".bands");
    if (bands) bands.innerHTML = m.stations ? m.bands.map((_, index) => `<button data-band="${index}" type="button">${BAND_NAMES[index]}</button>`).join("") : presets ? "" : transport;
    radio.querySelectorAll(".mark").forEach((mark) => mark.remove());
    const bandKnob = radio.querySelector<HTMLElement>('[data-knob="band"]');
    if (bandKnob && skin.marks) {
      const x = parseFloat(bandKnob.style.left); const y = parseFloat(bandKnob.style.top);
      m.bands.forEach((_, index) => {
        const angle = (skin.marks![index] * Math.PI) / 180; const r = skin.markR![index];
        radio.insertAdjacentHTML("beforeend", `<span class="mark" data-mark="${index}" style="left:${x + Math.sin(angle) * r}px;top:${y - Math.cos(angle) * r}px">${BAND_NAMES[index]}</span>`);
      });
    }
  }
  const lit = close && here >= 0 && ui.drag == null ? here : close && ui.drag != null ? near : -1;
  radio.querySelectorAll<HTMLElement>(".names span").forEach((el) => el.classList.toggle("here", Number(el.dataset.i) === lit));
  radio.querySelectorAll<HTMLElement>("[data-station-key]").forEach((el) => el.classList.toggle("here", Number(el.dataset.stationKey) === here));
  radio.querySelectorAll<HTMLElement>("[data-band]").forEach((el) => el.classList.toggle("here", Number(el.dataset.band) === ui.band));
  radio.querySelectorAll<HTMLElement>("[data-mark]").forEach((el) => el.classList.toggle("here", Number(el.dataset.mark) === ui.band));
  const turn = (kind: string, degrees: number) => { const rot = radio.querySelector<HTMLElement>(`[data-knob="${kind}"] .rot`); if (rot) rot.style.transform = `rotate(${degrees}deg)`; };
  turn("volume", -135 + volume * 2.7);
  turn("tune", m.stations ? pos * 720 : ui.turned);
  if (skin.marks) turn("band", skin.marks[ui.band] ?? 0);
  radio.querySelectorAll<HTMLElement>('[data-knob="volume"], [data-slide="volume"]').forEach((el) => el.setAttribute("aria-valuenow", String(volume)));
  const volnum = radio.querySelector(".volnum"); if (volnum) volnum.textContent = m.powered ? String(volume) : "–";
}

/** Knobs follow the finger around their center; a tap without turning is a press. */
function bindKnobs(radio: HTMLElement, latest: React.MutableRefObject<Model>, live: React.MutableRefObject<Live>, repaint: () => void): () => void {
  const off: Array<() => void> = [];
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, handler: (event: HTMLElementEventMap[K]) => void) => { el.addEventListener(type, handler); off.push(() => el.removeEventListener(type, handler)); };
  const setBand = (index: number) => { const count = latest.current.bands.length; live.current.band = ((index % count) + count) % count; live.current.hold = null; repaint(); };
  // Keys and band buttons, wherever they are rebuilt.
  on(radio, "click", (event) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-station-key], [data-do], [data-band], [data-act]");
    if (!target) return;
    event.stopPropagation();
    const m = latest.current; const ui = live.current;
    if (target.dataset.act === "power") { m.power(); return; }
    if (target.dataset.band) { setBand(Number(target.dataset.band)); return; }
    if (target.dataset.do) { if (target.dataset.do === "media_play_pause") m.play(); else m.skip(target.dataset.do === "media_next_track"); return; }
    const station = m.bands[ui.band]?.[Number(target.dataset.stationKey)];
    if (station) { m.call("select_source", { source: station }); hold(spot(Number(target.dataset.stationKey), m.bands[ui.band].length)); }
  });
  // After a station is chosen the needle stays on it until the player says it changed.
  const hold = (value: number) => { const ui = live.current; ui.hold = value; window.clearTimeout(ui.holdTimer); ui.holdTimer = window.setTimeout(() => { ui.hold = null; repaint(); }, 4000); repaint(); };
  // The volume goes to the player at most four times a second while turning, and once more on release.
  const sendVolume = (final: boolean) => {
    const ui = live.current; const m = latest.current;
    if (ui.vol == null || m.volume == null || !m.canSet) return;
    const now = Date.now();
    if (!final && now - ui.sent < 250) return;
    ui.sent = now;
    m.call("volume_set", { volume_level: ui.vol / 100 });
    if (final) { window.clearTimeout(ui.volTimer); ui.volTimer = window.setTimeout(() => { ui.vol = null; repaint(); }, 2500); }
  };
  // On release the tuning lands on the nearest station of the band in view.
  const settle = () => {
    const ui = live.current; const m = latest.current;
    ui.tuning = false;
    if (ui.drag == null || !m.stations) return;
    const band = m.bands[ui.band] ?? [];
    const near = band.reduce((best, _, index) => (Math.abs(spot(index, band.length) - ui.drag!) < Math.abs(spot(best, band.length) - ui.drag!) ? index : best), 0);
    ui.drag = null;
    if (band[near] && band[near] !== m.source) m.call("select_source", { source: band[near] });
    if (band[near]) hold(spot(near, band.length));
  };
  // Sliders, for the styles without knobs: the station along the scale, the volume along its bar.
  radio.querySelectorAll<HTMLElement>("[data-slide]").forEach((slider) => {
    const kind = slider.dataset.slide!;
    let active = false;
    const at = (event: PointerEvent) => { const box = (slider.querySelector<HTMLElement>(".bar") ?? slider).getBoundingClientRect(); return Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)); };
    const move = (event: PointerEvent) => {
      const ui = live.current; const m = latest.current;
      if (kind === "volume" && m.volume != null) { ui.vol = Math.round(at(event) * 100); sendVolume(false); }
      if (kind === "tune") ui.drag = at(event);
      repaint();
    };
    on(slider, "pointerdown", (event) => {
      const ui = live.current; const m = latest.current;
      if ((kind === "tune" && !m.stations) || (kind === "volume" && (m.volume == null || !m.canSet))) return;
      event.stopPropagation(); slider.setPointerCapture(event.pointerId); active = true;
      if (kind === "tune") { ui.tuning = true; radio.classList.add("turning"); }
      if (kind === "volume") window.clearTimeout(ui.volTimer);
      move(event);
    });
    on(slider, "pointermove", (event) => { if (active) move(event); });
    const end = () => {
      if (!active) return;
      active = false; radio.classList.remove("turning");
      if (kind === "volume") sendVolume(true); else settle();
      repaint();
    };
    on(slider, "pointerup", end); on(slider, "pointercancel", end);
    on(slider, "click", (event) => { if (kind === "volume" || latest.current.stations) event.stopPropagation(); });
  });
  radio.querySelectorAll<HTMLElement>("[data-knob]").forEach((knob) => {
    const kind = knob.dataset.knob!;
    let last: number | null = null; let moved = 0; let acc = 0; let start = 0;
    const angleOf = (event: PointerEvent) => { const box = knob.getBoundingClientRect(); return (Math.atan2(event.clientX - (box.left + box.width / 2), -(event.clientY - (box.top + box.height / 2))) * 180) / Math.PI; };
    on(knob, "pointerdown", (event) => {
      event.stopPropagation();
      knob.setPointerCapture(event.pointerId);
      last = angleOf(event); moved = 0; acc = 0;
      const ui = live.current; const m = latest.current;
      if (kind !== "band") radio.classList.add("turning");
      if (kind === "tune" && m.stations) { start = ui.drag ?? (parseFloat(radio.style.getPropertyValue("--pos")) || 0); ui.tuning = true; }
      if (kind === "volume") window.clearTimeout(ui.volTimer);
    });
    on(knob, "pointermove", (event) => {
      if (last === null) return;
      const angle = angleOf(event); let delta = angle - last; if (delta > 180) delta -= 360; if (delta < -180) delta += 360; last = angle; moved += Math.abs(delta);
      const ui = live.current; const m = latest.current;
      if (moved < 4) return;
      if (kind === "volume") {
        if (m.volume != null && m.canSet) { ui.vol = Math.round(Math.max(0, Math.min(100, (ui.vol ?? m.volume) + delta / 2.7))); sendVolume(false); }
        else if (m.canStep) { acc += delta; if (Math.abs(acc) >= 30) { m.call(acc > 0 ? "volume_up" : "volume_down"); acc = 0; } }
      }
      if (kind === "tune") {
        if (m.stations) { start = Math.max(0, Math.min(1, start + delta / 720)); ui.drag = start; }
        else { ui.turned += delta; acc += delta; if (Math.abs(acc) >= 50) { m.skip(acc > 0); acc = 0; } }
      }
      if (kind === "band") { acc += delta; if (Math.abs(acc) > 30) { setBand(ui.band + (acc > 0 ? 1 : -1)); acc = 0; } }
      repaint();
    });
    const end = () => {
      if (last === null) return;
      last = null;
      radio.classList.remove("turning");
      const ui = live.current; const m = latest.current;
      if (moved < 4) {
        if (kind === "volume") m.power();
        if (kind === "band") setBand(ui.band + 1);
      } else if (kind === "volume") sendVolume(true);
      if (kind === "tune" && m.stations) settle();
      repaint();
    };
    on(knob, "pointerup", end); on(knob, "pointercancel", end);
    on(knob, "click", (event) => event.stopPropagation());
  });
  return () => { off.forEach((undo) => undo()); window.clearTimeout(live.current.holdTimer); window.clearTimeout(live.current.volTimer); };
}

/** The card: the radio on its own; a tap outside the knobs and keys opens the full-screen player. */
export default function RadioCard({ entity, hass, onOpen, style, t }: { entity: DiscoveredEntity; hass: HomeAssistant; onOpen: (entity: DiscoveredEntity) => void; style: RadioStyle; t: (key: TranslationKey) => string }) {
  const model = useRadioModel(entity, hass, t, () => onOpen(entity));
  return <div aria-label={`${entity.name}: ${model.name}`} className="widget-card hd-radio-card" onClick={() => onOpen(entity)} role="button" tabIndex={0}>
    <RadioView model={model} style={style} />
  </div>;
}


/** The full-screen player as the radio, and nothing else. On Spotify a tap on the display lists the speakers to play
 * on; the list comes by itself when Spotify is not playing anywhere, as nothing can play before one is chosen. */
export function RadioPlayer({ entity, hass, onClose, style, t }: { entity: DiscoveredEntity; hass: HomeAssistant; onClose: () => void; style: RadioStyle; t: (key: TranslationKey) => string }) {
  const state = hass.states[entity.entity_id];
  const speakers = isSpotify(entity) ? mediaSources(state).slice(0, 8) : [];
  const nowhere = speakers.length > 0 && !mediaCan(state, MEDIA.PLAY) && !mediaCan(state, MEDIA.PAUSE);
  const [choosing, setChoosing] = useState(nowhere);
  const model = useRadioModel(entity, hass, t, () => setChoosing(true));
  const display = (event: React.MouseEvent) => { if (speakers.length > 0 && (event.target as HTMLElement).closest(".now")) setChoosing(true); };
  return <div aria-label={entity.name} aria-modal="true" className={speakers.length > 0 ? "hd-player hd-player--radio hdr-speakers" : "hd-player hd-player--radio"} onClick={display} role="dialog" style={{ "--glow": SKINS[style].glow } as React.CSSProperties}>
    <button aria-label={t("close")} className="hd-close hd-player__close" onClick={onClose} type="button"><svg aria-hidden="true" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" viewBox="0 0 24 24" width="20"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
    <RadioView model={model} style={style} />
    {choosing && speakers.length > 0 && <div className="hdr-choose" onClick={(event) => { event.stopPropagation(); if (event.target === event.currentTarget) setChoosing(false); }}>
      <div aria-label={t("playOn")} role="group"><b>{t("playOn")}</b>
        {speakers.map((source) => <button aria-pressed={source === state?.attributes.source} key={source} onClick={() => { model.call("select_source", { source }); setChoosing(false); }} type="button">{source}</button>)}
      </div>
    </div>}
  </div>;
}
