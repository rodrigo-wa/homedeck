// Texts of the 3D plan layout, in every language of the panel; English fills any gap.

const en = {
  running: "{on} of {total} on", opened: "{on} of {total} open", playing: "{on} of {total} playing", guards: "Doors and locks", secure: "All closed and locked", allClosed: "All closed", openAll: "Open all", closeAll: "Close all", stopAll: "Stop all", pauseAll: "Pause all", climateOff: "Turn all climate off",
  lights: "Lights", climate: "Climate", covers: "Covers", media: "Media", all: "All devices", house: "The whole house", pages: "Menu", cards: "Home cards",
  zoomIn: "Zoom in", zoomOut: "Zoom out", plan: "3D plan of the house", shows: "What the plan shows",
  temperature: "Temperature", bright: "Full brightness", night: "Night light", nextColor: "Next color", details: "Details", lightsOn: "Lights on", power: "Power usage", nowHere: "Right now",
  cooler: "Cooler", warmer: "Warmer", previous: "Previous", next: "Next", play: "Play", pause: "Pause", floor: "Floor",
  none: "Nothing of this kind in this room.", flat: "This device can't keep up with the 3D plan, so it shows the simple one.", retry: "Try 3D again", loading: "Building the house…", editPlan: "Edit plan",
};
export type Plan3DKey = keyof typeof en;
type Texts = Partial<Record<Plan3DKey, string>>;

const pt: Texts = {
  running: "{on} de {total} ligados", opened: "{on} de {total} abertas", playing: "{on} de {total} tocando", guards: "Portas e fechaduras", secure: "Tudo fechado e trancado", allClosed: "Todas fechadas", openAll: "Abrir todas", closeAll: "Fechar todas", stopAll: "Parar todas", pauseAll: "Pausar tudo", climateOff: "Desligar todo o clima",
  lights: "Luzes", climate: "Clima", covers: "Cortinas", media: "Mídia", all: "Todos os dispositivos", house: "A casa inteira", pages: "Menu", cards: "Cards do Início",
  zoomIn: "Aproximar", zoomOut: "Afastar", plan: "Planta da casa em 3D", shows: "O que a planta mostra",
  temperature: "Temperatura", bright: "Brilho total", night: "Luz noturna", nextColor: "Próxima cor", details: "Detalhes", lightsOn: "Luzes acesas", power: "Consumo", nowHere: "Agora",
  cooler: "Mais frio", warmer: "Mais quente", previous: "Anterior", next: "Próxima", play: "Tocar", pause: "Pausar", floor: "Andar",
  none: "Nada deste tipo neste cômodo.", flat: "Este aparelho não dá conta da planta em 3D, então mostra a simples.", retry: "Tentar 3D de novo", loading: "Montando a casa…", editPlan: "Editar planta",
};
const es: Texts = {
  running: "{on} de {total} encendidos", opened: "{on} de {total} abiertas", playing: "{on} de {total} reproduciendo", guards: "Puertas y cerraduras", secure: "Todo cerrado con llave", allClosed: "Todas cerradas", openAll: "Abrir todas", closeAll: "Cerrar todas", stopAll: "Detener todas", pauseAll: "Pausar todo", climateOff: "Apagar todo el clima",
  lights: "Luces", climate: "Clima", covers: "Cortinas", media: "Multimedia", all: "Todos los dispositivos", house: "Toda la casa", pages: "Menú", cards: "Tarjetas de Inicio",
  zoomIn: "Acercar", zoomOut: "Alejar", plan: "Plano de la casa en 3D", shows: "Lo que muestra el plano",
  temperature: "Temperatura", bright: "Brillo máximo", night: "Luz nocturna", nextColor: "Color siguiente", details: "Detalles", lightsOn: "Luces encendidas", power: "Consumo", nowHere: "Ahora",
  cooler: "Más frío", warmer: "Más calor", previous: "Anterior", next: "Siguiente", play: "Reproducir", pause: "Pausar", floor: "Planta",
  none: "Nada de este tipo en esta habitación.", flat: "Este aparato no puede con el plano en 3D, así que muestra el sencillo.", retry: "Probar 3D de nuevo", loading: "Construyendo la casa…", editPlan: "Editar plano",
};
const de: Texts = {
  running: "{on} von {total} an", opened: "{on} von {total} offen", playing: "{on} von {total} spielen", guards: "Türen und Schlösser", secure: "Alles zu und verriegelt", allClosed: "Alle geschlossen", openAll: "Alle öffnen", closeAll: "Alle schließen", stopAll: "Alle stoppen", pauseAll: "Alles pausieren", climateOff: "Klima überall ausschalten",
  lights: "Licht", climate: "Klima", covers: "Rollläden", media: "Medien", all: "Alle Geräte", house: "Das ganze Haus", pages: "Menü", cards: "Start-Karten",
  zoomIn: "Vergrößern", zoomOut: "Verkleinern", plan: "3D-Grundriss des Hauses", shows: "Was der Grundriss zeigt",
  temperature: "Temperatur", bright: "Volle Helligkeit", night: "Nachtlicht", nextColor: "Nächste Farbe", details: "Details", lightsOn: "Lichter an", power: "Verbrauch", nowHere: "Gerade jetzt",
  cooler: "Kühler", warmer: "Wärmer", previous: "Zurück", next: "Weiter", play: "Abspielen", pause: "Pause", floor: "Etage",
  none: "Nichts dieser Art in diesem Raum.", flat: "Dieses Gerät ist zu langsam für den 3D-Grundriss und zeigt deshalb den einfachen.", retry: "3D erneut versuchen", loading: "Das Haus wird gebaut…", editPlan: "Grundriss bearbeiten",
};
const pl: Texts = {
  running: "Włączone: {on} z {total}", opened: "Otwarte: {on} z {total}", playing: "Odtwarza: {on} z {total}", guards: "Drzwi i zamki", secure: "Wszystko zamknięte", allClosed: "Wszystkie zamknięte", openAll: "Otwórz wszystkie", closeAll: "Zamknij wszystkie", stopAll: "Zatrzymaj wszystkie", pauseAll: "Wstrzymaj wszystko", climateOff: "Wyłącz cały klimat",
  lights: "Światła", climate: "Klimat", covers: "Rolety", media: "Multimedia", all: "Wszystkie urządzenia", house: "Cały dom", pages: "Menu", cards: "Karty ekranu głównego",
  zoomIn: "Przybliż", zoomOut: "Oddal", plan: "Plan domu w 3D", shows: "Co pokazuje plan",
  temperature: "Temperatura", bright: "Pełna jasność", night: "Światło nocne", nextColor: "Następny kolor", details: "Szczegóły", lightsOn: "Włączone światła", power: "Zużycie energii", nowHere: "Teraz",
  cooler: "Chłodniej", warmer: "Cieplej", previous: "Poprzedni", next: "Następny", play: "Odtwórz", pause: "Wstrzymaj", floor: "Piętro",
  none: "W tym pomieszczeniu nie ma nic takiego.", flat: "To urządzenie nie radzi sobie z planem 3D, więc pokazuje prosty.", retry: "Spróbuj 3D ponownie", loading: "Budowanie domu…", editPlan: "Edytuj plan",
};
const fr: Texts = {
  running: "{on} sur {total} en marche", opened: "{on} sur {total} ouverts", playing: "{on} sur {total} en lecture", guards: "Portes et serrures", secure: "Tout est fermé et verrouillé", allClosed: "Tous fermés", openAll: "Tout ouvrir", closeAll: "Tout fermer", stopAll: "Tout arrêter", pauseAll: "Tout mettre en pause", climateOff: "Éteindre tout le climat",
  lights: "Lumières", climate: "Climat", covers: "Volets", media: "Médias", all: "Tous les appareils", house: "Toute la maison", pages: "Menu", cards: "Cartes de l'accueil",
  zoomIn: "Agrandir", zoomOut: "Réduire", plan: "Plan de la maison en 3D", shows: "Ce que montre le plan",
  temperature: "Température", bright: "Pleine luminosité", night: "Veilleuse", nextColor: "Couleur suivante", details: "Détails", lightsOn: "Lumières allumées", power: "Consommation", nowHere: "En ce moment",
  cooler: "Plus frais", warmer: "Plus chaud", previous: "Précédent", next: "Suivant", play: "Lecture", pause: "Pause", floor: "Étage",
  none: "Rien de ce type dans cette pièce.", flat: "Cet appareil n'arrive pas à suivre le plan 3D, il affiche donc le plan simple.", retry: "Réessayer la 3D", loading: "Construction de la maison…", editPlan: "Modifier le plan",
};
const it: Texts = {
  running: "{on} di {total} accesi", opened: "{on} di {total} aperte", playing: "{on} di {total} in riproduzione", guards: "Porte e serrature", secure: "Tutto chiuso e bloccato", allClosed: "Tutte chiuse", openAll: "Apri tutte", closeAll: "Chiudi tutte", stopAll: "Ferma tutte", pauseAll: "Metti tutto in pausa", climateOff: "Spegni tutto il clima",
  lights: "Luci", climate: "Clima", covers: "Tapparelle", media: "Media", all: "Tutti i dispositivi", house: "Tutta la casa", pages: "Menu", cards: "Schede della Home",
  zoomIn: "Ingrandisci", zoomOut: "Riduci", plan: "Pianta della casa in 3D", shows: "Cosa mostra la pianta",
  temperature: "Temperatura", bright: "Luminosità massima", night: "Luce notturna", nextColor: "Colore successivo", details: "Dettagli", lightsOn: "Luci accese", power: "Consumo", nowHere: "Adesso",
  cooler: "Più fresco", warmer: "Più caldo", previous: "Precedente", next: "Successivo", play: "Riproduci", pause: "Pausa", floor: "Piano",
  none: "Niente di questo tipo in questa stanza.", flat: "Questo dispositivo non regge la pianta 3D, quindi mostra quella semplice.", retry: "Riprova il 3D", loading: "Costruzione della casa…", editPlan: "Modifica pianta",
};
const nl: Texts = {
  running: "{on} van {total} aan", opened: "{on} van {total} open", playing: "{on} van {total} speelt", guards: "Deuren en sloten", secure: "Alles dicht en op slot", allClosed: "Alles dicht", openAll: "Alles openen", closeAll: "Alles sluiten", stopAll: "Alles stoppen", pauseAll: "Alles pauzeren", climateOff: "Alle klimaat uitzetten",
  lights: "Lampen", climate: "Klimaat", covers: "Gordijnen", media: "Media", all: "Alle apparaten", house: "Het hele huis", pages: "Menu", cards: "Startkaarten",
  zoomIn: "Inzoomen", zoomOut: "Uitzoomen", plan: "3D-plattegrond van het huis", shows: "Wat de plattegrond toont",
  temperature: "Temperatuur", bright: "Volle helderheid", night: "Nachtlampje", nextColor: "Volgende kleur", details: "Details", lightsOn: "Lampen aan", power: "Verbruik", nowHere: "Op dit moment",
  cooler: "Koeler", warmer: "Warmer", previous: "Vorige", next: "Volgende", play: "Afspelen", pause: "Pauzeren", floor: "Verdieping",
  none: "Niets van dit soort in deze ruimte.", flat: "Dit apparaat kan de 3D-plattegrond niet bijhouden en toont daarom de eenvoudige.", retry: "3D opnieuw proberen", loading: "Het huis wordt gebouwd…", editPlan: "Plattegrond bewerken",
};
const sv: Texts = {
  running: "{on} av {total} på", opened: "{on} av {total} öppna", playing: "{on} av {total} spelar", guards: "Dörrar och lås", secure: "Allt stängt och låst", allClosed: "Alla stängda", openAll: "Öppna alla", closeAll: "Stäng alla", stopAll: "Stoppa alla", pauseAll: "Pausa alla", climateOff: "Stäng av all klimat",
  lights: "Lampor", climate: "Klimat", covers: "Gardiner", media: "Media", all: "Alla enheter", house: "Hela huset", pages: "Meny", cards: "Hemkort",
  zoomIn: "Zooma in", zoomOut: "Zooma ut", plan: "3D-planritning av huset", shows: "Vad planritningen visar",
  temperature: "Temperatur", bright: "Full ljusstyrka", night: "Nattlampa", nextColor: "Nästa färg", details: "Detaljer", lightsOn: "Tända lampor", power: "Förbrukning", nowHere: "Just nu",
  cooler: "Svalare", warmer: "Varmare", previous: "Föregående", next: "Nästa", play: "Spela", pause: "Pausa", floor: "Våning",
  none: "Inget av det här slaget i rummet.", flat: "Den här enheten orkar inte med 3D-planritningen och visar därför den enkla.", retry: "Försök med 3D igen", loading: "Bygger huset…", editPlan: "Redigera planritning",
};
const tr: Texts = {
  running: "{on}/{total} açık", opened: "{on}/{total} açık", playing: "{on}/{total} çalıyor", guards: "Kapılar ve kilitler", secure: "Hepsi kapalı ve kilitli", allClosed: "Hepsi kapalı", openAll: "Hepsini aç", closeAll: "Hepsini kapat", stopAll: "Hepsini durdur", pauseAll: "Hepsini duraklat", climateOff: "Tüm iklimi kapat",
  lights: "Işıklar", climate: "İklim", covers: "Perdeler", media: "Medya", all: "Tüm cihazlar", house: "Bütün ev", pages: "Menü", cards: "Ana sayfa kartları",
  zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", plan: "Evin 3B planı", shows: "Planın gösterdikleri",
  temperature: "Sıcaklık", bright: "Tam parlaklık", night: "Gece lambası", nextColor: "Sonraki renk", details: "Ayrıntılar", lightsOn: "Açık ışıklar", power: "Tüketim", nowHere: "Şu anda",
  cooler: "Daha serin", warmer: "Daha sıcak", previous: "Önceki", next: "Sonraki", play: "Oynat", pause: "Duraklat", floor: "Kat",
  none: "Bu odada bu türden bir şey yok.", flat: "Bu cihaz 3B plana yetişemiyor, bu yüzden basit planı gösteriyor.", retry: "3B'yi yeniden dene", loading: "Ev kuruluyor…", editPlan: "Planı düzenle",
};

const all: Record<string, Texts> = { en, pt, es, de, pl, fr, it, nl, sv, tr };

export function plan3dText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? en;
  return (key: Plan3DKey): string => texts[key] ?? en[key];
}
