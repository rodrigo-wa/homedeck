import type { HomeDeckConfig } from "./types/config";
import type { HomeAssistant } from "./types/home-assistant";

// The "Live sky" background: the sky over the home right now, from Home Assistant's sun (dawn, day,
// dusk or night, and where the sun or moon stands) and from the weather (clouds, rain, snow, fog, storms).

export type SkyPhase = "dawn" | "day" | "dusk" | "night";
export type SkyWeather = "clear" | "partly" | "cloudy" | "rain" | "storm" | "snow" | "fog";
type Palette = [string, string, string, string];

export interface Sky {
  phase: SkyPhase;
  weather: SkyWeather;
  /** Where the sun (or, at night, the moon) stands: 0–1 across the screen and 0–1 from the top. */
  x: number;
  y: number;
  /** The ambient colors for the cards' glass. */
  palette: Palette;
}

const PALETTES: Record<SkyPhase, Palette> = {
  dawn: ["#e98aa0", "#5a4a92", "#ffc08f", "#231d47"],
  day: ["#3f8fd6", "#1c4f93", "#7dbbe6", "#0f2f5e"],
  dusk: ["#e2734f", "#5b2a6e", "#ffb15c", "#21143c"],
  night: ["#2c3e78", "#141c3c", "#3b4d8f", "#070b1c"],
};
// Overcast skies lose their color: mixed with a grey of the same depth.
const GREY: Palette = ["#6b7384", "#3a404d", "#8a93a6", "#171a21"];

const mix = (a: string, b: string, amount: number) => {
  const channel = (hex: string, at: number) => Number.parseInt(hex.slice(1 + at * 2, 3 + at * 2), 16);
  return `#${[0, 1, 2].map((at) => Math.round(channel(a, at) * (1 - amount) + channel(b, at) * amount).toString(16).padStart(2, "0")).join("")}`;
};

export function skyWeather(condition?: string): SkyWeather {
  const value = (condition ?? "").toLowerCase();
  if (/lightning|thunder/.test(value)) return "storm";
  if (/snow|hail/.test(value)) return "snow";
  if (/rain|pouring|drizzle/.test(value)) return "rain";
  if (/fog|mist|haze/.test(value)) return "fog";
  if (value === "cloudy" || value === "overcast") return "cloudy";
  if (/partly|cloud/.test(value)) return "partly";
  return "clear";
}

/** The weather entity the panel uses (the one chosen in Settings → Weather, else the first one). */
function weatherState(hass: HomeAssistant, config: HomeDeckConfig) {
  const chosen = config.weather?.entity_id;
  if (chosen && chosen.startsWith("weather.") && hass.states[chosen]) return hass.states[chosen];
  return Object.values(hass.states).find((state) => state.entity_id.startsWith("weather."));
}

export function currentSky(hass: HomeAssistant, config: HomeDeckConfig, now = new Date()): Sky {
  const sun = hass.states["sun.sun"];
  const elevation = Number(sun?.attributes.elevation);
  const azimuth = Number(sun?.attributes.azimuth);
  const rising = sun?.attributes.rising;
  let phase: SkyPhase;
  if (Number.isFinite(elevation)) {
    phase = elevation > 8 ? "day" : elevation < -6 ? "night" : (rising === true || (rising == null && now.getHours() < 12)) ? "dawn" : "dusk";
  } else {
    const hour = now.getHours();
    phase = hour >= 21 || hour < 5 ? "night" : hour < 8 ? "dawn" : hour < 18 ? "day" : "dusk";
  }
  // The sun crosses from east (left) to west (right) and climbs with its elevation; the moon sits high.
  const x = Number.isFinite(azimuth) ? Math.min(0.9, Math.max(0.1, (azimuth - 60) / 240)) : 0.7;
  const y = phase === "night" ? 0.18 : Number.isFinite(elevation) ? Math.min(0.78, Math.max(0.14, 0.72 - elevation / 70)) : 0.4;
  const weather = skyWeather(weatherState(hass, config)?.state);
  const overcast = weather === "cloudy" || weather === "rain" || weather === "storm" || weather === "snow" || weather === "fog" ? 0.55 : weather === "partly" ? 0.15 : 0;
  const palette = PALETTES[phase].map((color, at) => mix(color, GREY[at], overcast)) as Palette;
  return { phase, weather, x, y, palette };
}
