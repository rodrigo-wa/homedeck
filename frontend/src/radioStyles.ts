import type { TranslationKey } from "./i18n";
import type { RadioStyle } from "./types/config";

/** The radio styles of a media player (Pro), in the order they are offered. */
export const RADIO_STYLES: RadioStyle[] = ["console", "bakelite", "hifi", "boombox", "modern"];
export const RADIO_NAMES: Record<RadioStyle, TranslationKey> = { console: "radioConsole", bakelite: "radioBakelite", hifi: "radioHifi", boombox: "radioBoombox", modern: "radioModern" };
