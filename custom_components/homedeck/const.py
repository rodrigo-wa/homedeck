"""Constants for HomeDeck."""

from typing import Final

DOMAIN: Final = "homedeck"
NAME: Final = "HomeDeck"
VERSION: Final = "0.19.4"

PANEL_URL: Final = "/homedeck_static"
PANEL_PATH: Final = "homedeck"
PANEL_TITLE: Final = "HomeDeck"
PANEL_ICON: Final = "mdi:view-dashboard-variant"
PANEL_ELEMENT: Final = "homedeck-panel"

SUPPORTED_DOMAINS: Final = {
    "alarm_control_panel",
    # Only where the person adds them (the panel leaves them out of the rooms on their own).
    "automation",
    "binary_sensor",
    "button",
    "calendar",
    "camera",
    "climate",
    # Family cards (points, to-do lists): only where the person adds them, like automations.
    "counter",
    "cover",
    "fan",
    "input_boolean",
    "input_button",
    "input_number",
    "input_select",
    "light",
    "lock",
    "media_player",
    # People: only where someone adds them (a person card).
    "person",
    "plant",
    "scene",
    "script",
    "select",
    "sensor",
    "switch",
    "todo",
    "vacuum",
}

STORAGE_KEY: Final = "homedeck.config"
STORAGE_VERSION: Final = 1

