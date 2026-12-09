import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { DiscoveredEntity } from "../types/discovery";
import type { HassEntity, HomeAssistant } from "../types/home-assistant";
import { binarySensorText, friendlyDate } from "../devices";
import type { TranslationKey } from "../i18n";
import { useEscape } from "../useEscape";
import { useTallTile, useWideTile } from "./EditableGrid";
import { HDIcon, type IconName } from "./HDIcon";

// A person: where they are (home, a zone, away) and since when, on Home Assistant's own map, with the
// sensors of their phone (battery, charging, address, activity, steps...). Opens from the people in the
// header, and as a card that can be added to any screen.

type PT = (key: PersonKey, vars?: Record<string, string | number>) => string;

const en = {
  home: "Home", away: "Away", unknown: "Unknown", since: "since {t}", forTime: "for {t}", map: "Open in Maps",
  noLocation: "No location shared", phone: "Phone", battery: "Battery", charging: "Charging", updated: "Updated {t} ago",
};
type PersonKey = keyof typeof en;
const texts: Record<string, Partial<Record<PersonKey, string>>> = {
  en,
  pt: { home: "Em casa", away: "Fora", unknown: "Desconhecido", since: "desde {t}", forTime: "há {t}", map: "Abrir no Mapas", noLocation: "Sem localização", phone: "Celular", battery: "Bateria", charging: "Carregando", updated: "Atualizado há {t}" },
  es: { home: "En casa", away: "Fuera", unknown: "Desconocido", since: "desde {t}", forTime: "hace {t}", map: "Abrir en Mapas", noLocation: "Sin ubicación", phone: "Móvil", battery: "Batería", charging: "Cargando", updated: "Actualizado hace {t}" },
  de: { home: "Zu Hause", away: "Unterwegs", unknown: "Unbekannt", since: "seit {t}", forTime: "seit {t}", map: "In Karten öffnen", noLocation: "Kein Standort", phone: "Handy", battery: "Akku", charging: "Lädt", updated: "Vor {t} aktualisiert" },
  pl: { home: "W domu", away: "Poza domem", unknown: "Nieznane", since: "od {t}", forTime: "od {t}", map: "Otwórz w Mapach", noLocation: "Brak lokalizacji", phone: "Telefon", battery: "Bateria", charging: "Ładuje", updated: "Zaktualizowano {t} temu" },
  fr: { home: "À la maison", away: "Absent", unknown: "Inconnu", since: "depuis {t}", forTime: "depuis {t}", map: "Ouvrir dans Plans", noLocation: "Pas de position", phone: "Téléphone", battery: "Batterie", charging: "En charge", updated: "Mis à jour il y a {t}" },
  it: { home: "A casa", away: "Fuori", unknown: "Sconosciuto", since: "dalle {t}", forTime: "da {t}", map: "Apri in Mappe", noLocation: "Nessuna posizione", phone: "Telefono", battery: "Batteria", charging: "In carica", updated: "Aggiornato {t} fa" },
  nl: { home: "Thuis", away: "Weg", unknown: "Onbekend", since: "sinds {t}", forTime: "{t}", map: "Openen in Kaarten", noLocation: "Geen locatie", phone: "Telefoon", battery: "Batterij", charging: "Laadt op", updated: "{t} geleden bijgewerkt" },
  sv: { home: "Hemma", away: "Borta", unknown: "Okänt", since: "sedan {t}", forTime: "i {t}", map: "Öppna i Kartor", noLocation: "Ingen plats", phone: "Telefon", battery: "Batteri", charging: "Laddar", updated: "Uppdaterad för {t} sedan" },
  tr: { home: "Evde", away: "Dışarıda", unknown: "Bilinmiyor", since: "{t} itibarıyla", forTime: "{t}", map: "Haritalar'da aç", noLocation: "Konum yok", phone: "Telefon", battery: "Pil", charging: "Şarj oluyor", updated: "{t} önce güncellendi" },
};
function personText(language?: string): PT {
  const base = (language ?? "en").toLowerCase().split(/[-_]/)[0];
  const own = texts[base] ?? en;
  return (key, vars) => {
    let text = own[key] ?? en[key];
    if (vars) for (const [name, value] of Object.entries(vars)) text = text.split(`{${name}}`).join(String(value));
    return text;
  };
}

function ago(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / 60_000));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.round(minutes / 60);
  return hours < 48 ? `${hours} h` : `${Math.round(hours / 24)} d`;
}

/** Where the person is: home, the zone's name, or away. */
function whereText(state: HassEntity | undefined, hass: HomeAssistant, p: PT): string {
  if (!state) return p("unknown");
  if (state.state === "home") return p("home");
  if (state.state === "not_home") return p("away");
  if (["unknown", "unavailable"].includes(state.state)) return p("unknown");
  const zone = Object.values(hass.states).find((item) => item.entity_id.startsWith("zone.") && String(item.attributes.friendly_name ?? "").toLowerCase() === state.state.toLowerCase());
  return String(zone?.attributes.friendly_name ?? state.state);
}

interface PhoneSensor { id: string; label: string; value: string; icon: IconName; rank: number; level?: number }

/** The sensors of the person's phone: the devices of their trackers, the most useful first. */
function phoneSensors(hass: HomeAssistant, person: HassEntity | undefined, language: string | undefined, t: (key: TranslationKey) => string, p: PT): PhoneSensor[] {
  const trackers = Array.isArray(person?.attributes.device_trackers) ? person!.attributes.device_trackers.map(String) : [];
  const devices = new Set(trackers.map((id) => hass.entities?.[id]?.device_id).filter((id): id is string => Boolean(id)));
  if (!devices.size) return [];
  const list: PhoneSensor[] = [];
  for (const entry of Object.values(hass.entities ?? {})) {
    if (!entry.device_id || !devices.has(entry.device_id)) continue;
    const domain = entry.entity_id.split(".")[0];
    if (domain !== "sensor" && domain !== "binary_sensor") continue;
    const state = hass.states[entry.entity_id];
    if (!state || ["unavailable", "unknown", ""].includes(state.state)) continue;
    const kind = String(state.attributes.device_class ?? "");
    const id = entry.entity_id.toLowerCase();
    const unit = typeof state.attributes.unit_of_measurement === "string" ? state.attributes.unit_of_measurement : "";
    const name = String(state.attributes.friendly_name ?? entry.entity_id);
    let rank = 20; let icon: IconName = "sensor"; let level: number | undefined;
    if (kind === "battery" && unit === "%") { rank = 0; icon = "battery"; level = Number(state.state); }
    else if (id.includes("battery_state") || kind === "battery_charging" || id.includes("charging")) { rank = 1; icon = "bolt"; }
    else if (id.includes("geocoded")) { rank = 2; icon = "pin"; }
    else if (id.includes("activity")) { rank = 3; icon = "people"; }
    else if (id.includes("steps")) { rank = 4; icon = "people"; }
    else if (id.includes("wifi") || id.includes("ssid") || id.includes("connection_type") || kind === "connectivity") { rank = 5; icon = "wifi"; }
    else if (id.includes("next_alarm")) { rank = 6; icon = "clock"; }
    else if (id.includes("focus") || id.includes("do_not_disturb")) { rank = 7; icon = "moon"; }
    else if (kind === "temperature" || kind === "pressure" || kind === "illuminance" || id.includes("storage") || id.includes("app_") || id.includes("last_update") || id.includes("sim_") || id.includes("audio") || id.includes("distance") || id.includes("floors")) continue;
    if (rank === 20) continue;
    const value = domain === "binary_sensor" ? binarySensorText(state, t) ?? state.state : friendlyDate(state, language) ?? `${state.state}${unit ? ` ${unit}` : ""}`;
    const label = rank === 0 ? p("battery") : name.replace(/^.*?\b(phone|iphone|pixel|galaxy|android)\b\s*/i, "").trim() || name;
    list.push({ id: entry.entity_id, label, value, icon, rank, level });
  }
  return list.sort((a, b) => a.rank - b.rank).filter((item, index, all) => all.findIndex((other) => other.rank === item.rank && other.rank < 2) === index || item.rank >= 2).slice(0, 8);
}

function Avatar({ person, size }: { person?: HassEntity; size: number }) {
  const name = String(person?.attributes.friendly_name ?? "?");
  const initials = name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const home = person?.state === "home";
  return <span className={home ? "pc-avatar pc-avatar--home" : "pc-avatar"} style={{ width: size, height: size }}>
    {person?.attributes.entity_picture ? <img alt="" src={String(person.attributes.entity_picture)} /> : <b style={{ fontSize: size * 0.36 }}>{initials}</b>}
  </span>;
}

/** Home Assistant's own map card with the person (and the zones), when the frontend can make one. */
function HaMap({ hass, personId }: { hass: HomeAssistant; personId: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const card = useRef<(HTMLElement & { hass?: unknown }) | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const helpers = await (window as unknown as { loadCardHelpers?: () => Promise<{ createCardElement: (config: object) => HTMLElement & { hass?: unknown } }> }).loadCardHelpers?.();
        if (!helpers) throw new Error("no card helpers");
        const element = helpers.createCardElement({ type: "map", entities: [{ entity: personId }], default_zoom: 14, aspect_ratio: "16:10", theme_mode: "auto" });
        if (cancelled) return;
        element.hass = hass;
        card.current = element;
        holder.current?.replaceChildren(element);
      } catch { if (!cancelled) setFailed(true); }
    })();
    return () => { cancelled = true; card.current = null; };
  }, [personId]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (card.current) card.current.hass = hass; }, [hass]);
  if (failed) return null;
  return <div className="pc-map" ref={holder} />;
}

export function PersonSheet({ hass, language, onClose, personId, shell, t }: { hass: HomeAssistant; language?: string; onClose: () => void; personId: string; shell: Element; t: (key: TranslationKey) => string }) {
  const p = useMemo(() => personText(language), [language]);
  const person = hass.states[personId];
  useEscape(onClose);
  const sensors = phoneSensors(hass, person, language, t, p);
  const lat = Number(person?.attributes.latitude); const lon = Number(person?.attributes.longitude);
  const located = Number.isFinite(lat) && Number.isFinite(lon);
  const changed = person ? Date.now() - Date.parse(person.last_changed) : 0;
  const updated = person ? Date.now() - Date.parse(person.last_updated) : 0;
  const mapsUrl = located ? (/iPad|iPhone|Mac/.test(navigator.userAgent) ? `https://maps.apple.com/?ll=${lat},${lon}&q=${encodeURIComponent(String(person?.attributes.friendly_name ?? ""))}` : `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`) : "";
  return createPortal(<div aria-modal="true" className="hd-sheet-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} role="dialog" aria-label={String(person?.attributes.friendly_name ?? personId)}>
    <section className="hd-sheet pc-sheet">
      <header className="pc-sheet__head">
        <Avatar person={person} size={64} />
        <div>
          <h2>{String(person?.attributes.friendly_name ?? personId)}</h2>
          <p className={person?.state === "home" ? "pc-where pc-where--home" : "pc-where"}><i />{whereText(person, hass, p)}<small>{person ? p("forTime", { t: ago(changed) }) : ""}</small></p>
        </div>
        <button aria-label={t("close")} className="hd-close" onClick={onClose} type="button"><HDIcon name="close" size={20} /></button>
      </header>
      {located ? <HaMap hass={hass} personId={personId} /> : <p className="pc-nomap"><HDIcon name="pin" size={18} />{p("noLocation")}</p>}
      {located && <div className="pc-row"><small>{p("updated", { t: ago(updated) })}{typeof person?.attributes.gps_accuracy === "number" ? ` · ±${Math.round(person.attributes.gps_accuracy as number)} m` : ""}</small><a className="pc-maps" href={mapsUrl} rel="noreferrer" target="_blank"><HDIcon name="pin" size={15} />{p("map")}</a></div>}
      {sensors.length > 0 && <>
        <h3 className="pc-title">{p("phone")}</h3>
        <div className="pc-sensors">{sensors.map((sensor) => <div className={sensor.level != null ? "pc-sensor pc-sensor--battery" : "pc-sensor"} key={sensor.id} style={sensor.level != null ? { "--lvl": `${Math.max(0, Math.min(100, sensor.level))}%` } as CSSProperties : undefined}>
          <HDIcon name={sensor.icon} size={18} /><span><small>{sensor.label}</small><b>{sensor.value}</b></span>
          {sensor.level != null && <i className={sensor.level <= 20 ? "pc-bar pc-bar--low" : "pc-bar"} />}
        </div>)}</div>
      </>}
    </section>
  </div>, shell);
}

/** The person as a card: avatar, where they are and since when, and the phone's battery. A tap opens the sheet. */
export function PersonCard({ entity, hass, language, t }: { entity: DiscoveredEntity; hass: HomeAssistant; language?: string; t: (key: TranslationKey) => string }) {
  const p = useMemo(() => personText(language), [language]);
  const wide = useWideTile();
  const tall = useTallTile();
  const [shell, setShell] = useState<Element | null>(null);
  const person = hass.states[entity.entity_id];
  const sensors = phoneSensors(hass, person, language, t, p);
  const battery = sensors.find((sensor) => sensor.level != null);
  const charging = sensors.find((sensor) => sensor.rank === 1);
  const home = person?.state === "home";
  const changed = person ? Date.now() - Date.parse(person.last_changed) : 0;
  return <>
    <button className={`device-tile pc-card ${home ? "pc-card--home" : ""} ${wide ? "pc-card--wide" : ""}`} onClick={(event) => setShell(event.currentTarget.closest(".app-shell"))} type="button">
      <div className="pc-card__top"><Avatar person={person} size={wide ? 58 : 46} />
        {battery && <span className={battery.level! <= 20 ? "pc-battery pc-battery--low" : "pc-battery"}><i style={{ width: `${battery.level}%` }} /><b>{Math.round(battery.level!)}%</b>{charging && /charg|carreg|lad|carg/i.test(charging.value) && <HDIcon name="bolt" size={12} />}</span>}
      </div>
      <div className="device-tile__copy"><strong>{entity.name}</strong><span className={home ? "pc-where pc-where--home" : "pc-where"}><i />{whereText(person, hass, p)} · {ago(changed)}</span></div>
      {(wide || tall) && sensors.filter((sensor) => sensor.level == null).slice(0, tall ? 5 : 2).map((sensor) => <span className="pc-card__line" key={sensor.id}><HDIcon name={sensor.icon} size={14} />{sensor.value}</span>)}
    </button>
    {shell && <PersonSheet hass={hass} language={language} onClose={() => setShell(null)} personId={entity.entity_id} shell={shell} t={t} />}
  </>;
}
