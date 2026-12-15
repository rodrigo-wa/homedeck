import { homeStatusText } from "../homeStatus";
import { isRoomLight } from "../personalize";
import { useMemo, useState } from "react";
import type { TranslationKey } from "../i18n";
import type { HomeDeckConfig } from "../types/config";
import type { DiscoveryResponse } from "../types/discovery";
import type { HomeAssistant } from "../types/home-assistant";
import { HDIcon } from "./HDIcon";

interface HomeStatusProps {
  config: HomeDeckConfig;
  data: DiscoveryResponse;
  hass: HomeAssistant;
  t: (key: TranslationKey) => string;
}

/** The lights of the whole house: which they are, how many are on, and how to switch them all. */
export function useHomeLights(config: HomeDeckConfig, data: DiscoveryResponse, hass: HomeAssistant) {
  const [busy, setBusy] = useState(false);
  // The rooms' lights, plus lights added by hand anywhere in the panel (rooms, Home, pages, folders and
  // lists): light group helpers usually have no area, so discovery never puts them in a room.
  const lightIds = useMemo(() => {
    const added = JSON.stringify(config.layouts ?? {}).match(/"light\.[a-z0-9_]+"/g) ?? [];
    return Array.from(new Set([
      ...data.rooms.flatMap((room) => room.entities.filter(isRoomLight).map((entity) => entity.entity_id)),
      ...added.map((item) => item.slice(1, -1)).filter((id) => hass.states[id]),
    ]));
  }, [data.rooms, config.layouts, Object.keys(hass.states).length]);
  // A light group whose members are also here is counted through them, not as one more light.
  const listed = new Set(lightIds);
  const counted = (id: string) => {
    const members = hass.states[id]?.attributes.entity_id;
    return !(Array.isArray(members) && members.some((member) => listed.has(String(member))));
  };
  const on = lightIds.filter((id) => hass.states[id]?.state === "on" && counted(id)).length;

  const set = async (service: "turn_on" | "turn_off") => {
    if (busy || lightIds.length === 0) return;
    setBusy(true);
    try {
      await hass.callService("light", service, { entity_id: lightIds });
    } finally {
      setBusy(false);
    }
  };

  const total = lightIds.filter(counted).length;
  return { ids: lightIds, on, total, busy, set };
}

export function HomeStatus({ config, data, hass, t }: HomeStatusProps) {
  const { busy, ids: lightIds, on: activeLights, set: setLights } = useHomeLights(config, data, hass);

  return (
    <section className="home-status" aria-label={t("homeStatus")}>
      <div>
        <span className="eyebrow">{t("homeStatus")}</span>
        <h1>{homeStatusText(config, hass, activeLights, t)}</h1>
        <p>{data.counts.rooms} {t("rooms")} · {data.counts.devices} {t("devices")}</p>
      </div>
      <div className="global-actions">
        {config.global_actions.lights_on && <button disabled={busy || lightIds.length === 0} onClick={() => void setLights("turn_on")} type="button"><HDIcon name="light" size={18} />{t("turnAllOn")}</button>}
        {config.global_actions.lights_off && <button disabled={busy || lightIds.length === 0} onClick={() => void setLights("turn_off")} type="button"><HDIcon name="power" size={18} />{t("turnAllOff")}</button>}
      </div>
    </section>
  );
}
