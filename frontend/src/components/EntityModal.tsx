import { hourOptions } from "../clock";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CSSProperties, KeyboardEvent } from "react";
import { domainLabel, hvacLabel, presetLabel, type TranslationKey } from "../i18n";
import type { DiscoveredEntity } from "../types/discovery";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { DEVICE_ICONS, domainIcon, EntityIcon, HA_ICON, HDIcon, isIconName } from "./HDIcon";
import { IconChooser } from "./RoomOptions";
import { LightEffect, VolumeButtons } from "./WideControls";
import { ColorWheel } from "./ColorWheel";
import { MjpegImage } from "./CameraCard";
import { pauseCameras } from "../cameraPause";
import { AudienceEditor, ConditionEditor, CardLinksEditor } from "./CardLinks";
import { SpotifyPlayer } from "./SpotifyPlayer";
import { showsPlayer, usePlayers } from "../spotify";
import { usePlan } from "../plan";
import { isNumericState } from "../history";
import { HistoryChart } from "./HistoryChart";
import { MAX_NAME, useCustomize } from "../personalize";
import { HDSegmented, HDSelect } from "./HDSelect";
import { canJoinSecurity, isSecurityKind } from "../security";
import { ClimateRangeSteppers, useClimateRange, useClimateTarget } from "./ClimateRange";
import { RADIO_NAMES, RADIO_STYLES } from "../radioStyles";
import { FAMILY_DOMAINS, FamilyDetails, FamilyOptionsRows, numberIcon } from "./FamilyCards";
import { binarySensorText, coverMove, coverOn, friendlyDate, ALARM_ARMED, alarmCall, alarmCodeFormat, alarmModes, alarmStatus, cameraDetailsUsePlayer, cameraSnapshot, cameraStream, loadCameraPlayer, mediaArt, mediaSources, plantReadings, plantStatus, RUNNABLE, SELECTS, runEntity, selectOption, selectOptions, vacuumActions, vacuumStatus } from "../devices";

interface EntityModalProps {
  entity: DiscoveredEntity;
  hass: HomeAssistant;
  language?: string;
  onClose: () => void;
  roomName?: string;
  t: (key: TranslationKey) => string;
}

// The swatch shown on screen, and the fuller color sent to the lamp (soft tints look washed out on RGB lamps).
const LIGHT_SWATCHES: Array<[string, number[]]> = [["#ffd9a0", [255, 200, 130]], ["#ffffff", [255, 255, 255]], ["#9fd3ff", [0, 200, 255]], ["#7aa8ff", [0, 0, 255]], ["#8a7bff", [128, 0, 255]], ["#ff9ac1", [255, 0, 128]], ["#ff6b5e", [255, 0, 0]], ["#ffb36b", [255, 110, 0]], ["#7be0a0", [0, 255, 0]]];
const ACTIVE = new Set(["on", "open", "opening", "playing", "unlocked", "heat", "cool", "heat_cool", "auto", "dry", "fan_only", "cleaning", "returning", ...ALARM_ARMED]);
const COMMIT_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"]);

function num(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

/** Pill slider like the cards' brightness bar: a rounded fill with its marker set a little inside the
 * end. Follows the finger and sends the value when released; `off` (a light that is off) shows no fill
 * and no value. */
function Slider({ label, off = false, onCommit, suffix = "%", value }: { label: string; off?: boolean; onCommit: (value: number) => void; suffix?: string; value: number }) {
  const [draft, setDraft] = useState<number | null>(null);
  const shown = Math.round(draft ?? value);
  const empty = draft == null && (off || shown === 0);
  const commit = (next: number) => { setDraft(null); onCommit(next); };
  return <label className={empty ? "hd-slider hd-slider--off" : "hd-slider"}>
    <span className="hd-slider__label"><b>{label}</b><i>{empty && off ? "" : `${shown}${suffix}`}</i></span>
    <span className="hd-slider__track" style={{ "--value": `${shown}%` } as CSSProperties}>
      <b aria-hidden="true" />
      <input aria-label={label} max="100" min="0" onChange={(event) => setDraft(Number(event.target.value))}
        onKeyUp={(event: KeyboardEvent<HTMLInputElement>) => { if (COMMIT_KEYS.has(event.key)) commit(Number(event.currentTarget.value)); }}
        onPointerUp={(event) => commit(Number(event.currentTarget.value))} type="range" value={shown} />
    </span>
  </label>;
}

export function EntityModal(props: EntityModalProps) {
  const { pro } = usePlan();
  const everyPlayer = usePlayers();
  if (showsPlayer(props.entity, pro, everyPlayer)) return <SpotifyPlayer entity={props.entity} hass={props.hass} onClose={props.onClose} t={props.t} />;
  return <EntityDetails {...props} />;
}

function EntityDetails({ entity, hass, language, onClose, roomName, t }: EntityModalProps) {
  const customize = useCustomize();
  const state = hass.states[entity.entity_id];
  const attrs = state?.attributes ?? {};
  const unavailable = !state || ["unavailable", "unknown"].includes(state.state);
  const target = useClimateTarget(hass, entity.domain === "climate" ? state : undefined);
  const climateBand = useClimateRange(hass, entity.domain === "climate" ? state : undefined);
  const [busy, setBusy] = useState(false);
  const [wheel, setWheel] = useState(false);

  useEffect(() => {
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  const runOnce = async (action: () => Promise<unknown>) => {
    if (busy || unavailable) return;
    setBusy(true);
    try { await action(); } finally { setBusy(false); }
  };
  const call = (domain: string, service: string, data: Record<string, unknown> = {}) => runOnce(() => hass.callService(domain, service, { entity_id: entity.entity_id, ...data }));

  const domain = entity.domain;
  // The card's options (reversed state or position, buttons or bar only) apply here too.
  const own = customize?.lookup(entity.entity_id) ?? entity;
  const on = Boolean(state && (domain === "cover" ? coverOn(own, state.state) : ACTIVE.has(state.state)));
  const coverPosition = typeof attrs.current_position === "number" ? attrs.current_position : null;
  const coverBar = coverPosition != null && own.cover_control !== "buttons";
  const coverButtons = !(coverBar && own.cover_control === "slider");
  const colorModes = Array.isArray(attrs.supported_color_modes) ? attrs.supported_color_modes.map(String) : [];
  const dimmable = typeof attrs.brightness === "number" || colorModes.some((mode) => mode !== "onoff");
  const colorful = colorModes.some((mode) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(mode));
  const brightness = state?.state === "on" ? Math.round(num(attrs.brightness, 255) / 2.55) : 0;
  const unit = attrs.unit_of_measurement ? ` ${String(attrs.unit_of_measurement)}` : "";

  // Thermostat presets: shown and offered unless hidden in the thermostat's options.
  const presetsOff = Boolean((customize?.lookup(entity.entity_id) ?? entity).climate_no_presets);
  const presets = domain === "climate" && (num(attrs.supported_features, 0) & 16) !== 0 && Array.isArray(attrs.preset_modes) ? attrs.preset_modes.map(String).filter((preset) => preset !== "none") : [];
  const showPresets = domain === "climate" && !presetsOff;
  const status = (() => {
    if (unavailable) return t("unavailable");
    if (domain === "light") return state.state === "on" ? (dimmable ? `${brightness}%` : t("stateOn")) : t("stateOff");
    if (domain === "climate") return `${hvacLabel(state.state, language)}${showPresets && typeof attrs.preset_mode === "string" && !["none", ""].includes(attrs.preset_mode) ? ` · ${presetLabel(attrs.preset_mode, language)}` : ""}${typeof attrs.current_temperature === "number" ? ` · ${attrs.current_temperature}°` : ""}`;
    if (domain === "cover") {
      if (coverPosition != null) return `${own.cover_invert_state ? 100 - coverPosition : coverPosition}%`;
      const open = state.state === "open";
      return (own.cover_invert_state ? !open : open) ? t("open") : t("closed");
    }
    if (domain === "media_player") return state.state === "playing" ? String(attrs.media_title ?? t("on")) : state.state === "off" ? t("stateOff") : t("nothingPlaying");
    if (domain === "lock") return state.state === "locked" ? t("lock") : t("unlock");
    if (domain === "camera") return t("cameraLive");
    if (domain === "vacuum") return vacuumStatus(state, t);
    if (domain === "alarm_control_panel") return alarmStatus(state, t);
    if (domain === "plant") return plantStatus(state, t);
    if (domain === "script") return state.state === "on" ? t("scriptRunning") : t("runScript");
    if (domain === "button" || domain === "input_button") return t("pressButton");
    if (SELECTS.has(domain)) return state.state;
    if (domain === "binary_sensor") { const text = binarySensorText(state, t); if (text) return text; }
    if (state.state === "on") return t("stateOn");
    if (state.state === "off") return t("stateOff");
    return friendlyDate(state, language) ?? `${state.state.replaceAll("_", " ")}${unit}`;
  })();

  const primary = (() => {
    if (unavailable) return null;
    if (["light", "switch", "fan", "input_boolean"].includes(domain)) return { label: state.state === "on" ? t("turnOff") : t("turnOn"), run: () => call("homeassistant", "toggle") };
    if (domain === "climate") {
      // Only when the thermostat can do it: many (KNX room controllers, say) set a target and a preset but never turn off.
      const features = num(attrs.supported_features, 0);
      const modes = Array.isArray(attrs.hvac_modes) ? attrs.hvac_modes.map(String) : [];
      const canOff = (features & 128) !== 0 || modes.includes("off");
      const canOn = (features & 256) !== 0 || modes.some((mode) => mode !== "off");
      if (state.state === "off" ? !canOn : !canOff) return null;
      return { label: state.state === "off" ? t("turnOn") : t("turnOff"), run: () => call("climate", state.state === "off" ? "turn_on" : "turn_off") };
    }
    if (domain === "media_player") return { label: state.state === "off" ? t("turnOn") : t("turnOff"), run: () => call("media_player", state.state === "off" ? "turn_on" : "turn_off") };
    if (domain === "lock") return { label: state.state === "locked" ? t("unlock") : t("lock"), run: () => call("lock", state.state === "locked" ? "unlock" : "lock") };
    if (domain === "scene") return { label: t("activate"), run: () => call("scene", "turn_on") };
    if (domain === "cover") return { label: state.state === "closed" ? t("openAction") : t("closeAction"), run: () => call("cover", state.state === "closed" ? "open_cover" : "close_cover") };
    if (RUNNABLE.has(domain)) return { label: domain === "script" ? t("runScript") : t("pressButton"), run: () => runOnce(() => runEntity(hass, entity.entity_id)) };
    return null;
  })();

  // A plain number (a target temperature, minutes) has its unit's icon, unless one was chosen.
  const numberSign = (customize?.lookup(entity.entity_id) ?? entity).display_icon ? null : numberIcon(customize?.lookup(entity.entity_id) ?? entity, state);

  return <div aria-labelledby="hd-detail-title" aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
    <section className={`hd-sheet hd-detail ${domain === "camera" ? "hd-detail--camera" : ""} ${busy ? "hd-detail--busy" : ""}`}>
      <header className="hd-detail__header">
        <span className={on ? "hd-detail__icon hd-detail__icon--on" : "hd-detail__icon"}>{numberSign ? <HDIcon name={numberSign} size={24} /> : <EntityIcon entity={customize?.lookup(entity.entity_id) ?? entity} size={24} />}</span>
        <div><span className="eyebrow">{roomName ?? domainLabel(domain, language)}</span><h2 id="hd-detail-title">{(entity.room_screen && customize?.roomName(entity.room_screen, entity.entity_id)) || (customize?.lookup(entity.entity_id) ?? entity).name}</h2><p>{status}</p><EntitySource entity={customize?.lookup(entity.entity_id) ?? entity} t={t} /></div>
        <button aria-label={t("close")} className="hd-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </header>

      {!unavailable && <div className="hd-detail__body">
        {domain === "light" && dimmable && <Slider label={t("brightness")} off={state?.state !== "on"} onCommit={(value) => void (value === 0 ? call("light", "turn_off") : call("light", "turn_on", { brightness_pct: value }))} value={brightness} />}
        {domain === "light" && Array.isArray(attrs.effect_list) && attrs.effect_list.length > 0 && <div className="hd-detail__sources hd-detail__effect">
          <span className="eyebrow">{t("lightEffect")}</span>
          <LightEffect className="hd-detail__select" hass={hass} label={`${t("lightEffect")}: ${entity.name}`} state={state} t={t} />
        </div>}
        {domain === "light" && colorModes.includes("color_temp") && (() => {
          const low = num(attrs.min_color_temp_kelvin, 2000);
          const high = num(attrs.max_color_temp_kelvin, 6500);
          const current = state?.state === "on" && attrs.color_mode === "color_temp" ? num(attrs.color_temp_kelvin, 0) : 0;
          const temps: Array<[TranslationKey, number, string]> = [["colorWarm", 2700, "#ffb46b"], ["colorNormal", 4000, "#fff0dc"], ["colorCold", 6500, "#cfe0ff"]];
          return <div className="hd-temps" role="group" aria-label={t("colorTemperature")}>{temps.map(([label, kelvin, swatch]) => {
            const value = Math.max(low, Math.min(high, kelvin));
            return <button aria-pressed={current > 0 && Math.abs(current - value) < 400} key={label} onClick={() => void call("light", "turn_on", { color_temp_kelvin: value })} style={{ "--t": swatch } as CSSProperties} type="button"><i />{t(label)}</button>;
          })}</div>;
        })()}
        {domain === "light" && colorful && <div className="hd-swatches" role="group" aria-label={t("predefinedColors")}>
          {LIGHT_SWATCHES.map(([swatch, rgb]) => <button aria-label={`${t("color")} ${swatch}`} key={swatch} onClick={() => void call("light", "turn_on", { rgb_color: rgb })} style={{ background: swatch }} type="button" />)}
          <button aria-expanded={wheel} aria-label={t("otherColor")} className="hd-swatches__other" onClick={() => setWheel(!wheel)} title={t("otherColor")} type="button" />
        </div>}
        {domain === "light" && colorful && wheel && <ColorWheel hs={Array.isArray(attrs.hs_color) ? [Number(attrs.hs_color[0]), Number(attrs.hs_color[1])] : [30, 60]} label={t("otherColor")} onPick={(hs) => void hass.callService("light", "turn_on", { entity_id: entity.entity_id, hs_color: hs })} />}

        {domain === "climate" && <>
          {/* Two targets in heat_cool; one in heat or cool; none when the thermostat reports no target (off, fan only). */}
          {climateBand && <ClimateRangeSteppers language={language} range={climateBand} t={t} />}
          {target && <div className="hd-stepper">
            <button aria-label={t("decreaseTemperature")} disabled={!target.can(-1)} onClick={() => target.change(-1)} type="button"><HDIcon name="minus" size={22} /></button>
            <span><small>{t("targetTemperature")}</small><strong>{target.value}°</strong></span>
            <button aria-label={t("increaseTemperature")} disabled={!target.can(1)} onClick={() => target.change(1)} type="button"><HDIcon name="plus" size={22} /></button>
          </div>}
          {/* Presets (comfort, standby, eco...), when the thermostat has them and they are not hidden in its options. */}
          {showPresets && presets.length > 0 && <div className="hd-detail__presets"><span className="eyebrow">{t("climatePreset")}</span><div className="hd-options" role="group" aria-label={t("climatePreset")}>{presets.map((preset) => <button aria-pressed={attrs.preset_mode === preset} key={preset} onClick={() => void call("climate", "set_preset_mode", { preset_mode: preset })} type="button">{presetLabel(preset, language)}</button>)}</div></div>}
          {Array.isArray(attrs.hvac_modes) && attrs.hvac_modes.length > 1 && <div className="hd-segment" role="group" aria-label={t("mode")}>{attrs.hvac_modes.map(String).filter((mode) => mode !== "off").map((mode) => <button aria-pressed={state.state === mode} key={mode} onClick={() => void call("climate", "set_hvac_mode", { hvac_mode: mode })} type="button">{hvacLabel(mode, language)}</button>)}</div>}
        </>}

        {domain === "cover" && <>
          {coverBar && <Slider label={t("setPosition")} onCommit={(value) => void call("cover", "set_cover_position", { position: own.cover_invert_position ? 100 - value : value })} value={own.cover_invert_position ? 100 - num(attrs.current_position, 0) : num(attrs.current_position, 0)} />}
          {coverButtons && <div className="hd-segment"><button onClick={() => void call("cover", coverMove(customize?.lookup(entity.entity_id) ?? entity, "up"))} type="button">{t("openAction")}</button><button onClick={() => void call("cover", "stop_cover")} type="button">{t("stop")}</button><button onClick={() => void call("cover", coverMove(customize?.lookup(entity.entity_id) ?? entity, "down"))} type="button">{t("closeAction")}</button></div>}
          {/* Venetian blinds: the slats' angle (a bar when the cover can set it, buttons when it only opens and closes them). */}
          {(() => {
            const features = num(attrs.supported_features, 0);
            const setTilt = (features & 128) !== 0 && typeof attrs.current_tilt_position === "number";
            const tiltButtons = (features & 48) !== 0;
            if (!setTilt && !tiltButtons) return null;
            return <div className="hd-detail__tilt">
              {!setTilt && <span className="eyebrow">{t("coverTilt")}</span>}
              {setTilt && <Slider label={t("coverTilt")} onCommit={(value) => void call("cover", "set_cover_tilt_position", { tilt_position: value })} value={num(attrs.current_tilt_position, 0)} />}
              {tiltButtons && <div className="hd-segment">
                {(features & 16) !== 0 && <button onClick={() => void call("cover", "open_cover_tilt")} type="button">{t("coverTiltOpen")}</button>}
                {(features & 64) !== 0 && <button onClick={() => void call("cover", "stop_cover_tilt")} type="button">{t("stop")}</button>}
                {(features & 32) !== 0 && <button onClick={() => void call("cover", "close_cover_tilt")} type="button">{t("coverTiltClose")}</button>}
              </div>}
            </div>;
          })()}
        </>}

        {domain === "media_player" && <>
          {mediaArt(state) && <div className="hd-detail__art" style={{ backgroundImage: mediaArt(state)! }} />}
          {attrs.media_artist != null && <p className="hd-detail__meta">{String(attrs.media_artist)}</p>}
          <div className="hd-transport">
            <button aria-label={t("previous")} onClick={() => void call("media_player", "media_previous_track")} type="button"><HDIcon name="arrow" size={22} /></button>
            <button aria-label={t("playPause")} className="hd-transport__play" onClick={() => void call("media_player", "media_play_pause")} type="button"><HDIcon name={state.state === "playing" ? "pause" : "media"} size={24} /></button>
            <button aria-label={t("next")} onClick={() => void call("media_player", "media_next_track")} type="button"><HDIcon name="chevron" size={22} /></button>
          </div>
          <VolumeButtons className="hd-volume hd-volume--large" onStep={(service) => void call("media_player", service)} state={state} t={t} />
          {mediaSources(state).length > 1 && <div className="hd-detail__sources">
            <span className="eyebrow">{t("mediaSources")}</span>
            <div className="hd-options" role="group" aria-label={t("mediaSources")}>{mediaSources(state).map((source) => <button aria-pressed={attrs.source === source} key={source} onClick={() => void call("media_player", "select_source", { source })} type="button">{source}</button>)}</div>
          </div>}
        </>}

        {domain === "fan" && typeof attrs.percentage === "number" && <Slider label={t("fanSpeed")} off={state?.state !== "on"} onCommit={(value) => void call("fan", "set_percentage", { percentage: value })} value={num(attrs.percentage, 0)} />}

        {domain === "camera" && <CameraLive entity={entity} hass={hass} t={t} />}
        {FAMILY_DOMAINS.has(domain) && <FamilyDetails entity={entity} hass={hass} language={language} />}

        {domain === "vacuum" && (() => {
          const actions = vacuumActions(hass, state, t);
          return <div className="hd-segment">{[actions.main, actions.stop, actions.dock].map((action) => <button key={action.label} onClick={() => void runOnce(action.run)} type="button">{action.label}</button>)}</div>;
        })()}

        {domain === "alarm_control_panel" && <AlarmPanel busy={busy} hass={hass} run={runOnce} state={state} t={t} />}

        {domain === "plant" && <PlantPanel hass={hass} state={state} t={t} />}

        {SELECTS.has(domain) && <div className="hd-options" role="group" aria-label={t("chooseOption")}>
          {selectOptions(state).map((option) => <button aria-pressed={state.state === option} key={option} onClick={() => void runOnce(() => selectOption(hass, entity.entity_id, option))} type="button">{option}</button>)}
        </div>}

        {["sensor", "binary_sensor"].includes(domain) && <div className="hd-detail__reading"><strong>{status}</strong><small>{t("lastChanged")} {new Intl.DateTimeFormat(language, { ...hourOptions(), hour: "2-digit", minute: "2-digit" }).format(new Date(state.last_changed))}</small></div>}
        {domain === "sensor" && isNumericState(state) && <HistoryChart entityId={entity.entity_id} hass={hass} language={language} t={t} unit={typeof attrs.unit_of_measurement === "string" ? attrs.unit_of_measurement : undefined} />}
      </div>}

      {primary && <button className={on ? "hd-detail__primary" : "hd-detail__primary hd-detail__primary--off"} disabled={busy} onClick={() => void primary.run()} type="button"><HDIcon name={domain === "scene" ? "scene" : domain === "lock" ? "lock" : RUNNABLE.has(domain) ? "play" : "power"} size={18} />{primary.label}</button>}
    </section>
  </div>;
}

/** The device's own options, behind a small button: its tile icon (automatic, Home Assistant's, or a
 * HomeDeck icon) and, for what a tap switches, asking for a second tap first. */
/** Edit mode, a tap on a card: its name, icon and the card's own options. */
export function EntityEditSheet({ entityId, hass, linkable, onClose, roomScreen, t }: { entityId: string; hass: HomeAssistant; linkable: boolean; onClose: () => void; roomScreen?: string; t: (key: TranslationKey) => string }) {
  const customize = useCustomize();
  useEffect(() => {
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);
  const entity = customize?.lookup(entityId);
  if (!entity) return null;
  return <div aria-labelledby="hd-detail-title" aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog">
    <section className="hd-sheet hd-detail">
      <header className="hd-detail__header">
        <span className="hd-detail__icon"><EntityIcon entity={entity} size={24} /></span>
        <div><span className="eyebrow">{t("deviceOptions")}</span><EntityName entity={roomScreen ? { ...entity, room_screen: roomScreen } : entity} t={t} /><EntitySource entity={entity} t={t} /></div>
        <button aria-label={t("close")} className="hd-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </header>
      <DeviceOptions entity={entity} hass={hass} state={hass.states[entityId]} t={t} />
      {roomScreen === "room:__unassigned__" && customize && <MoveToRoom entityId={entityId} onMoved={onClose} t={t} />}
      <section className="room-options hd-detail__options">{linkable && !["camera", "media_player"].includes(entity.domain) && <CardLinksEditor itemKey={`entity:${entityId}`} ownId={entityId} t={t} />}<ConditionEditor entity={entity} hass={hass} t={t} /><AudienceEditor hass={hass} itemKey={`entity:${entityId}`} t={t} /></section>
    </section>
  </div>;
}

function DeviceOptions({ entity: opened, hass, state, t }: { entity: DiscoveredEntity; hass: HomeAssistant; state?: HassEntity; t: (key: TranslationKey) => string }) {
  const customize = useCustomize();
  if (!customize) return null;
  const entity = customize.lookup(opened.entity_id) ?? opened;
  const chosen = entity.display_icon ?? "";
  const switches = ["light", "switch", "fan", "input_boolean", "automation", "scene", "cover", ...RUNNABLE].includes(entity.domain);
  // Home Assistant's icon can be offered when HA can draw it here (its state icon), or the entity has one set.
  const haIcon = typeof customElements !== "undefined" && (customElements.get("ha-state-icon") || (entity.icon?.includes(":") && customElements.get("ha-icon"))) ? (entity.icon ?? "ha") : null;
  const pick = (icon: string) => customize.setEntity(entity.entity_id, { icon });
  const modes = Array.isArray(state?.attributes.supported_color_modes) ? state.attributes.supported_color_modes.map(String) : [];
  const colorLight = entity.domain === "light" && modes.some((mode) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(mode));
  return <section className="room-options hd-detail__options" aria-label={t("deviceOptions")}>
    <div className="room-options__row">
      <span className="eyebrow">{t("tileIcon")}</span>
      <IconChooser current={chosen === HA_ICON && haIcon ? <EntityIcon entity={{ ...entity, display_icon: HA_ICON }} size={18} /> : <HDIcon name={chosen && chosen !== HA_ICON && isIconName(chosen) ? chosen : domainIcon(entity.domain)} size={18} />} action={t("changeIcon")} label={t("tileIcon")}>
        <button aria-checked={chosen === ""} aria-label={t("iconAuto")} className="room-options__auto" onClick={() => pick("")} role="radio" type="button"><HDIcon name={domainIcon(entity.domain)} size={18} /><span>{t("iconAuto")}</span></button>
        {haIcon && <button aria-checked={chosen === HA_ICON} aria-label={t("iconFromArea")} className="room-options__auto" onClick={() => pick(HA_ICON)} role="radio" type="button"><EntityIcon entity={{ ...entity, display_icon: HA_ICON }} size={18} /><span>{t("iconFromArea")}</span></button>}
        {DEVICE_ICONS.map((icon) => <button aria-checked={chosen === icon} aria-label={icon} key={icon} onClick={() => pick(icon)} role="radio" type="button"><HDIcon name={icon} size={18} /></button>)}
      </IconChooser>
    </div>
    {!["sensor", "binary_sensor", "weather", "person", "calendar", "todo", "event"].includes(entity.domain) && <label className="hd-detail__confirm"><span><b>{t("childLockCard")}</b><small>{t("childLockCardDescription")}</small></span><input checked={Boolean(entity.child_lock)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { child_lock: event.target.checked })} type="checkbox" /></label>}
    {["scene", "script"].includes(entity.domain) && <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("sceneHighlight")}</b><small>{t("sceneHighlightDescription")}</small></span><HDSelect ariaLabel={t("sceneHighlight")} onChange={(id) => customize.setEntity(entity.entity_id, { highlight_entity: id || undefined })} options={[{ value: "", label: t("humidityNone") }, ...Object.values(hass.states).filter((item) => /^(light|switch|input_boolean|fan|media_player|climate|cover|lock|binary_sensor|person|alarm_control_panel|automation|script)\./.test(item.entity_id) && item.entity_id !== entity.entity_id).map((item) => ({ value: item.entity_id, label: String(item.attributes.friendly_name ?? item.entity_id) })).sort((a, b) => a.label.localeCompare(b.label))]} value={customize.lookup(entity.entity_id)?.highlight_entity ?? ""} /></div>}
    {entity.domain === "climate" && Array.isArray(state?.attributes.preset_modes) && <label className="hd-detail__confirm"><span><b>{t("climateHidePresets")}</b><small>{t("climateHidePresetsDescription")}</small></span><input checked={Boolean(entity.climate_no_presets)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { climate_no_presets: event.target.checked || undefined })} type="checkbox" /></label>}
    {entity.domain === "media_player" && <PlayerOptions entity={entity} hass={hass} t={t} />}
    {entity.domain === "sensor" && <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("sensorPill")}</b><small>{t("sensorPillDescription")}</small></span>
      <HDSegmented ariaLabel={t("noticeStyle")} onChange={(value) => customize.setEntity(entity.entity_id, { pill_style: value === "icon" || value === "text" ? value : undefined })} options={[{ value: "", label: t("noticeStyleBoth") }, { value: "icon", label: t("noticeStyleIcon") }, { value: "text", label: t("noticeStyleText") }]} value={customize.lookup(entity.entity_id)?.pill_style ?? ""} />
      {customize.lookup(entity.entity_id)?.pill_style !== "icon" && <input aria-label={t("noticeText")} className="st-input st-input--framed hd-pill-text" defaultValue={customize.lookup(entity.entity_id)?.pill_text ?? ""} maxLength={40} onBlur={(event) => customize.setEntity(entity.entity_id, { pill_text: event.target.value.trim() || undefined })} placeholder={entity.name} />}
    </div>}
    {switches && <label className="hd-detail__confirm"><span><b>{t("confirmToggle")}</b><small>{t("confirmToggleDescription")}</small></span><input checked={Boolean(entity.confirm)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { confirm: event.target.checked })} type="checkbox" /></label>}
    {colorLight && <label className="hd-detail__confirm"><span><b>{t("lightAccent")}</b><small>{t("lightAccentDescription")}</small></span><input checked={Boolean(entity.light_accent)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { light_accent: event.target.checked })} type="checkbox" /></label>}
    {entity.domain === "cover" && <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("coverControl")}</b><small>{t("coverControlDescription")}</small></span><HDSegmented ariaLabel={t("coverControl")} onChange={(value) => customize.setEntity(entity.entity_id, { cover_control: value === "both" ? undefined : value as "buttons" | "slider" })} options={[{ value: "both", label: t("coverControlBoth") }, { value: "buttons", label: t("coverControlButtons") }, { value: "slider", label: t("coverControlSlider") }]} value={entity.cover_control ?? "both"} /></div>}
    {entity.domain === "cover" && ([["cover_no_tap", "coverNoTap", "coverNoTapDescription"], ["cover_swap_buttons", "coverSwapButtons", "coverSwapButtonsDescription"], ["cover_invert_position", "coverInvertPosition", "coverInvertPositionDescription"], ["cover_invert_state", "coverInvertState", "coverInvertStateDescription"], ["cover_side_buttons", "coverSideButtons", "coverSideButtonsDescription"], ["cover_no_highlight", "coverNoHighlight", "coverNoHighlightDescription"], ["cover_no_status", "coverNoStatus", "coverNoStatusDescription"]] as const).map(([flag, label, description]) => <label className="hd-detail__confirm" key={flag}><span><b>{t(label)}</b><small>{t(description)}</small></span><input checked={Boolean(entity[flag])} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { [flag]: event.target.checked })} type="checkbox" /></label>)}
    {entity.domain === "alarm_control_panel" && <label className="hd-detail__confirm"><span><b>{t("alarmButtons")}</b><small>{t("alarmButtonsDescription")}</small></span><input checked={Boolean(entity.alarm_buttons)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { alarm_buttons: event.target.checked })} type="checkbox" /></label>}
    <FamilyOptionsRows entity={entity} hass={hass} language={languageOf(hass)} />
    {entity.domain === "camera" && <label className="hd-detail__confirm"><span><b>{t("cameraMjpeg")}</b><small>{t("cameraMjpegDescription")}</small></span><input checked={Boolean(entity.camera_mjpeg)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { camera_mjpeg: event.target.checked })} type="checkbox" /></label>}
    {isSecurityKind(entity, state)
      ? <label className="hd-detail__confirm"><span><b>{t("securityItem")}</b><small>{t("securityItemDescription")}</small></span><input checked={!entity.not_security} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { not_security: !event.target.checked })} type="checkbox" /></label>
      : canJoinSecurity(entity) && <label className="hd-detail__confirm"><span><b>{t("securityItem")}</b><small>{t("securityItemAddDescription")}</small></span><input checked={Boolean(entity.security_item)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { security_item: event.target.checked })} type="checkbox" /></label>}
  </section>;
}

/** Arm in the modes the panel supports, or disarm; the code field appears when the panel asks for
 * a code, and is cleared after each command. */
function AlarmPanel({ busy, hass, run, state, t }: { busy: boolean; hass: HomeAssistant; run: (action: () => Promise<unknown>) => Promise<void>; state: HassEntity; t: (key: TranslationKey) => string }) {
  const [code, setCode] = useState("");
  const armed = ALARM_ARMED.has(state.state) || ["arming", "pending", "triggered"].includes(state.state);
  // Many panels arm without a code and only ask for it to disarm.
  const format = armed || state.attributes.code_arm_required !== false ? alarmCodeFormat(state) : null;
  const [lastMode, setLastMode] = useState<string | null>(null);
  const send = (service: string) => { setLastMode(service); void run(async () => { try { await alarmCall(hass, state, service, code); } finally { setCode(""); } }); };
  // Alarmo doesn't raise an error when a door or window is open: it stays disarmed and lists them here.
  const open = !armed && state.attributes.open_sensors && typeof state.attributes.open_sensors === "object" ? Object.keys(state.attributes.open_sensors as Record<string, unknown>) : [];
  const alarmoMode: Record<string, string> = { alarm_arm_away: "away", alarm_arm_home: "home", alarm_arm_night: "night", alarm_arm_vacation: "vacation", alarm_arm_custom_bypass: "custom" };
  const force = () => { const mode = lastMode ? alarmoMode[lastMode] : undefined; if (mode) void run(async () => { try { await hass.callService("alarmo", "arm", { entity_id: state.entity_id, mode, force: true, ...(code ? { code } : {}) }); } finally { setCode(""); } }); };
  return <div className="hd-alarm">
    {open.length > 0 && <div className="hd-alarm__open">
      <b>{t("alarmNotArmed")}</b>
      <span>{open.map((id) => String(hass.states[id]?.attributes.friendly_name ?? id)).join(", ")}</span>
      {lastMode && alarmoMode[lastMode] && <button disabled={busy || (format != null && !code)} onClick={force} type="button">{t("alarmArmAnyway")}</button>}
    </div>}
    {format && <input aria-label={t("alarmCode")} autoComplete="off" className="hd-alarm__code" inputMode={format === "number" ? "numeric" : "text"} onChange={(event) => setCode(event.target.value)} placeholder={t("alarmCode")} type="password" value={code} />}
    {armed
      ? <button className="hd-detail__primary" disabled={busy || (format != null && !code)} onClick={() => send("alarm_disarm")} type="button"><HDIcon name="lock" size={18} />{t("alarmDisarm")}</button>
      : <div className="hd-options" role="group" aria-label={t("alarmArm")}>{alarmModes(state, t).map((mode) => <button disabled={busy || (format != null && !code)} key={mode.service} onClick={() => send(mode.service)} type="button">{mode.label}</button>)}</div>}
  </div>;
}

/** A plant's readings, with the ones out of range marked. */
function PlantPanel({ hass, state, t }: { hass: HomeAssistant; state: HassEntity; t: (key: TranslationKey) => string }) {
  const readings = plantReadings(hass, state);
  const picture = typeof state.attributes.entity_picture === "string" ? state.attributes.entity_picture : null;
  const species = typeof state.attributes.species === "string" ? state.attributes.species : null;
  return <div className="hd-plant">
    {(picture || species) && <div className="hd-plant__head">{picture && <img alt="" src={picture} />}{species && <span>{species}</span>}</div>}
    {readings.length > 0
      ? <ul className="hd-plant__readings">{readings.map((reading) => <li className={reading.problem ? "hd-plant__reading--problem" : undefined} key={reading.key}><span>{t(reading.label)}</span><b>{reading.value}</b>{reading.problem && <i>{t("plantCheck")}</i>}</li>)}</ul>
      : <p className="hd-detail__meta">{t("plantNoReadings")}</p>}
  </div>;
}

/** A device with no area in Home Assistant, put into one of the rooms inside HomeDeck. Setting its area in
 * Home Assistant does the same for every dashboard; this is the quick way from here. */
function MoveToRoom({ entityId, onMoved, t }: { entityId: string; onMoved: () => void; t: (key: TranslationKey) => string }) {
  const customize = useCustomize();
  if (!customize) return null;
  const rooms = customize.rooms().filter((room) => room.id !== "__unassigned__");
  if (rooms.length === 0) return null;
  return <section className="room-options hd-detail__options">
    <div className="hd-detail__confirm"><span><b>{t("moveToRoom")}</b><small>{t("moveToRoomDescription")}</small></span></div>
    <HDSelect ariaLabel={t("moveToRoom")} onChange={(roomId) => { if (roomId) { customize.moveToRoom(entityId, "__unassigned__", roomId); onMoved(); } }} options={[{ value: "", label: t("chooseRoom") }, ...rooms.map((room) => ({ value: room.id, label: room.name }))]} value="" />
  </section>;
}

/** The device's name, with a pencil to give it a nickname inside HomeDeck (Home Assistant keeps its
 * own name). An empty name goes back to the one from Home Assistant. */
/** Where the card comes from: its device in Home Assistant and its entity id, for names that say little. */
function EntitySource({ entity, t }: { entity: DiscoveredEntity; t: (key: TranslationKey) => string }) {
  const device = entity.device_name?.trim();
  return <p className="hd-detail__source">
    {device && device !== entity.name && <span>{t("entityDevice")}: <b>{device}</b></span>}
    <code>{entity.entity_id}</code>
  </p>;
}

function EntityName({ entity: opened, t }: { entity: DiscoveredEntity; t: (key: TranslationKey) => string }) {
  const customize = useCustomize();
  const entity = customize?.lookup(opened.entity_id) ?? opened;
  const original = entity.original_name ?? entity.name;
  // Opened from a room: the name can be given for this room only, while the device keeps its name elsewhere.
  const screen = opened.room_screen;
  const here = (screen && customize?.roomName(screen, entity.entity_id)) || "";
  const shown = here || entity.name;
  const [draft, setDraft] = useState<string | null>(null);
  const [onlyHere, setOnlyHere] = useState(Boolean(here));
  if (!customize) return <h2 id="hd-detail-title">{shown}</h2>;
  if (draft == null) {
    return <h2 className="hd-detail__name" id="hd-detail-title"><span>{shown}</span><button aria-label={`${t("renameDevice")}: ${shown}`} className="hd-detail__rename" onClick={() => { setOnlyHere(Boolean(here)); setDraft(shown); }} type="button"><HDIcon name="pencil" size={14} /></button></h2>;
  }
  const save = () => {
    if (screen && onlyHere) customize.setRoomName(screen, entity.entity_id, draft.trim() === entity.name ? "" : draft);
    else {
      customize.rename(entity.entity_id, draft, original);
      if (screen && here) customize.setRoomName(screen, entity.entity_id, "");
    }
    setDraft(null);
  };
  return <div className="hd-detail__naming">
    <input aria-label={t("renameDevice")} autoFocus id="hd-detail-title" onFocus={(event) => event.currentTarget.select()} maxLength={MAX_NAME} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") save(); if (event.key === "Escape") { event.stopPropagation(); setDraft(null); } }} placeholder={onlyHere ? entity.name : original} value={draft} />
    <button aria-label={t("save")} onClick={save} type="button"><HDIcon name="check" size={16} /></button>
    {screen && <label className="hd-detail__only-here"><input checked={onlyHere} className="st-switch" onChange={(event) => setOnlyHere(event.target.checked)} type="checkbox" /><span>{t(screen.startsWith("room:") ? "nameOnlyHere" : "nameOnlyThisScreen")}</span></label>}
    {onlyHere ? <small>{t("nameElsewhere")}: {entity.name}</small> : entity.original_name && <small>{t("nameInHomeAssistant")}: {original}</small>}
  </div>;
}

/** Home Assistant's camera player, given the same hass and state the panel has. */
export function HaCameraPlayer({ fit = "contain", hass, state }: { fit?: "contain" | "cover"; hass: HomeAssistant; state: HassEntity }) {
  const element = useRef<HTMLElement & Record<string, unknown>>(null);
  useEffect(() => {
    const player = element.current;
    if (!player) return;
    player.hass = hass;
    player.stateObj = state;
  }, [hass, state]);
  useEffect(() => {
    const player = element.current;
    if (!player) return;
    player.muted = true;
    player.controls = false;
    player.fitMode = fit;
  }, [fit]);
  return <ha-camera-stream class="hd-camera__player" ref={element} />;
}

/** The camera's live view: MJPEG, else Home Assistant's player (WebRTC / HLS), else stills every 2 seconds. */
export function CameraLive({ entity, hass, t }: { entity: DiscoveredEntity; hass: HomeAssistant; t: (key: TranslationKey) => string }) {
  const state = hass.states[entity.entity_id];
  // MJPEG first (what every camera that works today keeps using); WebRTC-only cameras, or MJPEG that
  // fails, use Home Assistant's own player (WebRTC / HLS); stills every 2 seconds when neither works.
  const [mode, setMode] = useState<"probe" | "mjpeg" | "player" | "still">("probe");
  const [tick, setTick] = useState(() => Date.now());
  useEffect(() => {
    if (mode !== "still") return;
    const timer = window.setInterval(() => setTick(Date.now()), 2000);
    return () => window.clearInterval(timer);
  }, [mode]);
  const stream = cameraStream(state);
  // The order: Home Assistant's player (when the camera offers WebRTC or HLS), else MJPEG, else stills.
  // A step that fails goes to the next; MJPEG gets one retry first, since some cameras (Tapo) take a
  // moment to free the stream the card behind was using.
  const tried = useRef({ player: false, mjpeg: false, retried: false });
  const next = (from: "player" | "mjpeg") => {
    if (from === "player" && !tried.current.mjpeg && stream) { tried.current.mjpeg = true; setMode("mjpeg"); return; }
    if (from === "mjpeg" && !tried.current.retried) { tried.current.retried = true; setMode("probe"); window.setTimeout(() => setMode("mjpeg"), 1500); return; }
    if (from === "mjpeg" && !tried.current.player) { tried.current.player = true; void loadCameraPlayer(hass, entity.entity_id).then((ready) => setMode(ready ? "player" : "still")); return; }
    setMode("still");
  };
  const fallBack = () => next("mjpeg");
  useEffect(() => {
    if (mode !== "probe" || tried.current.player || tried.current.mjpeg) return;
    let cancelled = false;
    // A short wait first, so the stream of the card behind (paused below) is closed before this one opens.
    const wait = new Promise((resolve) => window.setTimeout(resolve, 700));
    void Promise.all([cameraDetailsUsePlayer(hass, entity), wait]).then(([usePlayer]) => {
      if (cancelled) return;
      if (usePlayer) { tried.current.player = true; void loadCameraPlayer(hass, entity.entity_id).then((ready) => { if (!cancelled) { if (ready) setMode("player"); else next("player"); } }); }
      else { tried.current.mjpeg = true; setMode("mjpeg"); }
    });
    return () => { cancelled = true; };
  }, [entity.entity_id, mode]);
  useEffect(() => { if (!stream && mode === "mjpeg") next("mjpeg"); }, [stream, mode]);
  const source = mode === "still" || mode === "probe" ? cameraSnapshot(state, tick) : mode === "mjpeg" ? stream : null;
  const frame = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  // The browser's full screen when it allows it (not in every webview); otherwise the picture covers
  // the whole panel (drawn at the panel's root, since the details sheet would clip it).
  const enter = () => {
    const element = frame.current;
    if (element?.requestFullscreen) element.requestFullscreen().catch(() => setFull(true));
    else setFull(true);
  };
  const shell = frame.current?.closest(".app-shell") ?? null;
  const live = mode === "player" && Boolean(state);
  // Only one stream at a time: the cards behind wait while this one is open.
  useEffect(() => {
    pauseCameras("open-camera", true);
    return () => pauseCameras("open-camera", false);
  }, []);
  const picture = live ? <HaCameraPlayer hass={hass} state={state} />
    : source && mode === "mjpeg" ? <MjpegImage alt={entity.name} onError={fallBack} src={source} />
    : source ? <img alt={entity.name} src={source} />
      : mode === "mjpeg" || mode === "probe" ? <span className="mini-spinner" /> : <p>{t("cameraOffline")}</p>;
  // In the panel-wide view the picture is drawn there only: two players would open two streams, and many
  // cameras (Tapo among them) serve only one or two at a time.
  const modeLabel = mode === "player" ? t("cameraModePlayer") : mode === "mjpeg" ? t("cameraModeMjpeg") : mode === "still" ? t("cameraModeStill") : "";
  return <div className="hd-camera" ref={frame}>
    {!full && picture}
    {modeLabel && <span className="hd-camera__mode">{modeLabel}</span>}
    {(source || live) && <button aria-label={t("fullScreen")} className="hd-camera__full" onClick={() => (document.fullscreenElement ? void document.exitFullscreen() : enter())} type="button"><HDIcon name="expand" size={18} /></button>}
    {full && shell && createPortal(<div className="hd-camera hd-camera--full" onClick={() => setFull(false)} role="dialog" aria-label={entity.name}>
      {picture}
      <button aria-label={t("exitFullScreen")} className="hd-camera__full" onClick={() => setFull(false)} type="button"><HDIcon name="shrink" size={18} /></button>
    </div>, shell)}
  </div>;
}

const PLAYER_PARTS: Array<[string, TranslationKey]> = [["art", "playerArt"], ["track", "playerTrack"], ["modes", "playerModes"], ["volume", "playerVolume"], ["sources", "playerSources"], ["power", "playerPower"]];
const BUTTON_DOMAINS = /^(script|scene|button|input_button|automation|switch|input_boolean|light|fan|media_player)\./;

/** A media player's options: open as a window, which parts show, and its own buttons. */
function PlayerOptions({ entity, hass, t }: { entity: DiscoveredEntity; hass: HomeAssistant; t: (key: TranslationKey) => string }) {
  const customize = useCustomize()!;
  const current = customize.lookup(entity.entity_id) ?? entity;
  const hide = current.player_hide ?? [];
  const buttons = current.player_buttons ?? [];
  const nameOf = (id: string) => customize.lookup(id)?.name ?? String(hass.states[id]?.attributes.friendly_name ?? id);
  const setButtons = (next: string[]) => customize.setEntity(entity.entity_id, { player_buttons: next.length ? next : undefined });
  const { pro } = usePlan();
  return <>
    <label className="hd-detail__confirm"><span><b>{t("playerVolumeBar")}</b><small>{t("playerVolumeBarDescription")}</small></span><input checked={Boolean(current.player_volume_bar)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { player_volume_bar: event.target.checked || undefined })} type="checkbox" /></label>
    <label className="hd-detail__confirm"><span><b>{t("playerWindow")}</b><small>{t("playerWindowDescription")}</small></span><input checked={Boolean(current.player_window)} className="st-switch" onChange={(event) => customize.setEntity(entity.entity_id, { player_window: event.target.checked || undefined })} type="checkbox" /></label>
    {pro && <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("radioStyle")}</b><small>{t("radioStyleDescription")}</small></span>
      <HDSelect ariaLabel={t("radioStyle")} onChange={(value) => customize.setEntity(entity.entity_id, { player_radio: RADIO_STYLES.find((style) => style === value) })} options={[{ value: "", label: t("radioOff") }, ...RADIO_STYLES.map((style) => ({ value: style, label: t(RADIO_NAMES[style]) }))]} value={current.player_radio ?? ""} />
    </div>}
    <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("playerParts")}</b><small>{t("playerPartsDescription")}</small></span>
      <div className="hd-player-parts">{PLAYER_PARTS.map(([part, label]) => <button aria-pressed={!hide.includes(part)} className="hd-pill" key={part} onClick={() => { const next = hide.includes(part) ? hide.filter((item) => item !== part) : [...hide, part]; customize.setEntity(entity.entity_id, { player_hide: next.length ? next : undefined }); }} type="button">{t(label)}</button>)}</div>
    </div>
    <div className="hd-detail__confirm hd-detail__choice"><span><b>{t("playerButtons")}</b><small>{t("playerButtonsDescription")}</small></span>
      {buttons.length > 0 && <ul className="hd-player-buttons-edit">{buttons.map((id, index) => <li key={id}><span>{nameOf(id)}</span>
        <button aria-label={t("moveUp")} disabled={index === 0} onClick={() => { const next = [...buttons]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; setButtons(next); }} type="button"><HDIcon name="chevron" size={14} /></button>
        <button aria-label={t("playerRemoveButton")} onClick={() => setButtons(buttons.filter((item) => item !== id))} type="button"><HDIcon name="close" size={14} /></button></li>)}</ul>}
      <HDSelect ariaLabel={t("playerAddButton")} onChange={(id) => { if (id && !buttons.includes(id)) setButtons([...buttons, id]); }} options={[{ value: "", label: t("playerAddButton") }, ...Object.values(hass.states).filter((item) => BUTTON_DOMAINS.test(item.entity_id) && item.entity_id !== entity.entity_id && !buttons.includes(item.entity_id)).map((item) => ({ value: item.entity_id, label: String(item.attributes.friendly_name ?? item.entity_id) })).sort((a, b) => a.label.localeCompare(b.label))]} value="" />
    </div>
  </>;
}

/** The panel's language, for parts that only get hass. */
function languageOf(hass: HomeAssistant): string | undefined {
  return hass.locale?.language ?? hass.language;
}
