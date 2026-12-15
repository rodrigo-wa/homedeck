import type { ReactNode } from "react";
import { useHomeLights } from "../components/HomeStatus";
import { SceneStrip } from "../components/SceneStrip";
import { childLocked, childLockNote } from "../devicePrefs";
import { coverMove } from "../devices";
import type { Plan3DKey } from "../plan3d-i18n";
import type { ScreenProps } from "../screens/types";
import type { DiscoveredEntity } from "../types/discovery";
import { Icon, type PlanIcon } from "./Controls";
import { hangs } from "./covers";
import { coverOpen } from "./Panes";

// The panel of the 3D plan with no room chosen: how the whole house is, and what can be done to all of it.

type Kind = "light" | "climate" | "cover" | "media";
const OPENINGS = new Set(["door", "window", "garage_door", "opening"]);
const UNSAFE = new Set(["unlocked", "open", "jammed"]);
const GONE = new Set(["unavailable", "unknown"]);

interface HousePaneProps {
  /** What the plan is showing: its line is marked. */
  current: string;
  onSecurity?: () => void;
  onShow: (kind: Kind) => void;
  p: (key: Plan3DKey) => string;
  props: ScreenProps;
}

export function HousePane({ current, onSecurity, onShow, p, props }: HousePaneProps) {
  const { config, data, hass, language, t } = props;
  const lights = useHomeLights(config, data, hass);
  const seen = new Set<string>();
  const entities = data.rooms.flatMap((room) => room.entities).filter((entity) => !entity.hidden && !seen.has(entity.entity_id) && seen.add(entity.entity_id));
  const stateOf = (entity: DiscoveredEntity) => hass.states[entity.entity_id];
  const alive = (entity: DiscoveredEntity) => { const state = stateOf(entity); return Boolean(state) && !GONE.has(state.state); };
  const ids = (list: DiscoveredEntity[]) => list.map((entity) => entity.entity_id);
  // What asks before acting, or is under the child lock, is left out of an action on everything.
  const act = (list: DiscoveredEntity[], run: (free: DiscoveredEntity[]) => void) => {
    const free = list.filter((entity) => !entity.confirm && !(entity.child_lock && childLocked()));
    if (free.length > 0) run(free); else if (list.length > 0) childLockNote("blocked");
  };
  const call = (domain: string, service: string, list: DiscoveredEntity[]) => void hass.callService(domain, service, { entity_id: ids(list) }).catch(() => undefined);
  const count = (key: Plan3DKey, on: number, total = 0) => p(key).replace("{on}", String(on)).replace("{total}", String(total));

  const climates = entities.filter((entity) => entity.domain === "climate");
  const running = climates.filter((entity) => alive(entity) && stateOf(entity).state !== "off");
  const canStop = running.filter((entity) => { const { hvac_modes: modes, supported_features: features } = stateOf(entity).attributes; return (Number(features) & 128) !== 0 || (Array.isArray(modes) && modes.includes("off")); });
  const readings = climates.map((entity) => stateOf(entity)?.attributes.current_temperature).filter((value): value is number => typeof value === "number" && Number.isFinite(value));
  const inside = readings.length > 0 ? `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(readings.reduce((sum, value) => sum + value, 0) / readings.length)}°` : "";

  // Curtains and blinds only: gates and garage doors never move with the rest.
  const covers = entities.filter(hangs);
  const open = covers.filter((entity) => alive(entity) && coverOpen(entity, stateOf(entity)) > 0);
  const moving = covers.filter((entity) => ["opening", "closing"].includes(stateOf(entity)?.state ?? ""));
  const move = (way: "up" | "down") => act(covers.filter(alive), (free) => {
    const byService = new Map<string, DiscoveredEntity[]>();
    for (const entity of free) { const service = coverMove(entity, way); byService.set(service, [...(byService.get(service) ?? []), entity]); }
    for (const [service, list] of byService) call("cover", service, list);
  });

  const players = entities.filter((entity) => entity.domain === "media_player");
  const playing = players.filter((entity) => stateOf(entity)?.state === "playing");

  const guards = entities.filter((entity) => entity.domain === "lock" || (entity.domain === "binary_sensor" && OPENINGS.has(entity.device_class ?? "")));
  const unsafe = guards.filter((entity) => { const state = stateOf(entity)?.state ?? ""; return entity.domain === "lock" ? UNSAFE.has(state) : state === "on"; });

  const button = (icon: PlanIcon, label: string, run: () => void, disabled = false) => <button aria-label={label} className="p3-sum__act" disabled={disabled} key={icon} onClick={run} title={label} type="button"><Icon name={icon} size={20} /></button>;
  const row = (id: string, icon: PlanIcon, name: string, status: string, lit: boolean, press: (() => void) | undefined, actions?: ReactNode) => <li className={`p3-sum__row${lit ? " p3-sum__row--on" : ""}${id === "guard" && lit ? " p3-sum__row--alert" : ""}`} key={id}>
    <button aria-pressed={id === "guard" ? undefined : current === id} className="p3-sum__main" disabled={!press} onClick={press} type="button"><i><Icon name={icon} size={21} /></i><span><b>{name}</b><small>{status}</small></span></button>
    {actions && <div>{actions}</div>}
  </li>;

  return <div className="p3-scroll p3-house">
    <ul className="p3-sum">
      {lights.ids.length > 0 && row("light", "lamp", p("lights"), lights.on === 0 ? t("allOff") : t("roomLitOf").replace("{on}", String(lights.on)).replace("{total}", String(lights.total)), lights.on > 0, () => onShow("light"), <>
        {config.global_actions.lights_on && button("sun", t("turnAllOn"), () => void lights.set("turn_on"), lights.busy)}
        {config.global_actions.lights_off && button("power", t("turnAllOff"), () => void lights.set("turn_off"), lights.busy || lights.on === 0)}
      </>)}
      {climates.length > 0 && row("climate", "wind", p("climate"), [running.length > 0 ? count("running", running.length, climates.length) : t("stateOff"), inside].filter(Boolean).join(" · "), running.length > 0, () => onShow("climate"),
        button("power", p("climateOff"), () => act(canStop, (free) => call("climate", "turn_off", free)), canStop.length === 0))}
      {covers.length > 0 && row("cover", "blind", p("covers"), open.length > 0 ? count("opened", open.length, covers.length) : p("allClosed"), open.length > 0, () => onShow("cover"), <>
        {button("up", p("openAll"), () => move("up"))}
        {moving.length > 0 && button("stop", p("stopAll"), () => call("cover", "stop_cover", moving))}
        {button("chevron", p("closeAll"), () => move("down"), open.length === 0)}
      </>)}
      {players.length > 0 && row("media", "music", p("media"), playing.length > 0 ? count("playing", playing.length, players.length) : t("nothingPlaying"), playing.length > 0, () => onShow("media"),
        button("pause", p("pauseAll"), () => act(playing, (free) => call("media_player", "media_pause", free)), playing.length === 0))}
      {guards.length > 0 && row("guard", "door", p("guards"), unsafe.length > 0 ? unsafe.map((entity) => entity.name).join(", ") : p("secure"), unsafe.length > 0, onSecurity)}
    </ul>
    {config.visibility.home_cards.scenes && <SceneStrip props={props} />}
  </div>;
}

/** The line under the title: what the house uses now, from the energy card's sensor, and its size. */
export function HouseLine({ p, props }: Pick<HousePaneProps, "p" | "props">) {
  const { config, data, hass, language, t } = props;
  const state = config.energy?.consumption ? hass.states[config.energy.consumption] : undefined;
  const value = Number.parseFloat(state?.state ?? "");
  const unit = String(state?.attributes.unit_of_measurement ?? "W");
  const watts = unit === "kW" ? value * 1000 : value;
  const power = !Number.isFinite(watts) ? null : watts >= 1000 ? `${new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(watts / 1000)} kW` : `${Math.round(watts)} W`;
  const line = (icon: PlanIcon, shown: string, label: string) => <p className="p3-panel__power"><Icon name={icon} size={26} /><span><b>{shown}</b><small>{label}</small></span></p>;
  return <div className="p3-lines">
    {power && line("bolt", power, p("power"))}
    {line("grid", `${data.counts.devices} ${t("devices")}`, `${data.counts.rooms} ${t("rooms")}`)}
  </div>;
}
