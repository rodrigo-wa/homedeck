import type { HomeAssistant } from "../types/home-assistant";

export const MAP_CREDIT = "© OpenStreetMap, OpenFreeMap, Overture Maps, Sentinel-2 cloudless 2016 + Black Marble by EOX (Copernicus, NASA)";

/** Brings pieces of the map through Home Assistant (maps_view.py); null when there is nothing there. */
export const mapsOf = (hass: () => HomeAssistant) => async (path: string): Promise<Blob | null> => {
  const { fetchWithAuth } = hass();
  if (!fetchWithAuth) throw new Error("no way to ask for maps");
  const answer = await hass().fetchWithAuth!(`/api/homedeck/map/${path}`);
  if (answer.status === 204) return null;
  if (!answer.ok) throw new Error(`map ${answer.status}`);
  return answer.blob();
};

export interface FoundPlace { name: string; lat: number; lon: number }
export const findPlace = (hass: HomeAssistant, words: string, language = "en") =>
  hass.connection.sendMessagePromise<FoundPlace[]>({ type: "homedeck/map/search", words, language: language.slice(0, 12) });
