import { qualityText, type QualityKey } from "./plan3d-quality-i18n";

// The Stage layout, in every language of the panel: its quality choices, the whole house and its Edit mode.

const KEYS = ["title", "hint", "deviceHint", "autoText", "fullText", "liteText", "everything", "look", "editHint"] as const;
export type StageKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["Stage effects", "For every device. Each one can have its own choice in Settings → This device.", "Use Light on tablets and panels where the Stage is slow.",
    "Starts with every effect and changes to Light by itself on a device that can't keep up.", "Always with the glass blur and every animation. For recent devices.", "The same cards and panel, without the glass blur and the longer animations. Runs on modest tablets.",
    "All", "View", "Drag the rooms to change their order. Tap a room to change its cards."],
  pt: ["Efeitos do Palco", "Para todos os dispositivos. Cada um pode ter a sua escolha em Configurações → Este dispositivo.", "Use a Leve em tablets e centrais em que o Palco fica lento.",
    "Começa com todos os efeitos e passa sozinha para a Leve no dispositivo que não acompanhar.", "Sempre com o desfoque do vidro e todas as animações. Para dispositivos recentes.", "Os mesmos cards e painel, sem o desfoque do vidro e as animações mais longas. Roda em tablets simples.",
    "Tudo", "Visual", "Arraste os ambientes para mudar a ordem. Toque em um ambiente para mudar os cards dele."],
  es: ["Efectos del Escenario", "Para todos los dispositivos. Cada uno puede tener su elección en Ajustes → Este dispositivo.", "Usa Ligera en tablets y paneles donde el Escenario va lento.",
    "Empieza con todos los efectos y pasa sola a Ligera en un dispositivo que no puede con ellos.", "Siempre con el desenfoque del cristal y todas las animaciones. Para dispositivos recientes.", "Las mismas tarjetas y panel, sin el desenfoque del cristal ni las animaciones más largas. Funciona en tablets modestas.",
    "Todo", "Vista", "Arrastra las habitaciones para cambiar su orden. Toca una habitación para cambiar sus tarjetas."],
  de: ["Effekte der Bühne", "Für alle Geräte. Jedes kann unter Einstellungen → Dieses Gerät eine eigene Wahl haben.", "Nimm Leicht auf Tablets und Panels, auf denen die Bühne langsam ist.",
    "Beginnt mit allen Effekten und wechselt von selbst zu Leicht, wenn ein Gerät nicht mitkommt.", "Immer mit Glasunschärfe und allen Animationen. Für neuere Geräte.", "Dieselben Karten und dasselbe Panel, ohne Glasunschärfe und längere Animationen. Läuft auf einfachen Tablets.",
    "Alles", "Ansicht", "Ziehe die Räume, um ihre Reihenfolge zu ändern. Tippe auf einen Raum, um seine Karten zu ändern."],
  pl: ["Efekty Podium", "Dla wszystkich urządzeń. Każde może mieć własny wybór w Ustawienia → To urządzenie.", "Użyj Lekkiej na tabletach i panelach, gdzie Podium działa wolno.",
    "Zaczyna ze wszystkimi efektami i sama przechodzi na Lekką, gdy urządzenie nie nadąża.", "Zawsze z rozmyciem szkła i wszystkimi animacjami. Dla nowszych urządzeń.", "Te same karty i panel, bez rozmycia szkła i dłuższych animacji. Działa na słabszych tabletach.",
    "Wszystko", "Widok", "Przeciągnij pomieszczenia, aby zmienić kolejność. Dotknij pomieszczenia, aby zmienić jego karty."],
  fr: ["Effets du Plateau", "Pour tous les appareils. Chacun peut avoir son propre choix dans Réglages → Cet appareil.", "Choisissez Légère sur les tablettes et panneaux où le Plateau est lent.",
    "Commence avec tous les effets et passe d'elle-même en Légère sur un appareil qui ne suit pas.", "Toujours avec le flou du verre et toutes les animations. Pour les appareils récents.", "Les mêmes cartes et le même panneau, sans le flou du verre ni les animations les plus longues. Fonctionne sur des tablettes modestes.",
    "Tout", "Affichage", "Faites glisser les pièces pour changer leur ordre. Touchez une pièce pour modifier ses cartes."],
  it: ["Effetti del Palco", "Per tutti i dispositivi. Ognuno può avere la sua scelta in Impostazioni → Questo dispositivo.", "Usa Leggera su tablet e pannelli dove il Palco è lento.",
    "Inizia con tutti gli effetti e passa da sola a Leggera sul dispositivo che non ce la fa.", "Sempre con la sfocatura del vetro e tutte le animazioni. Per dispositivi recenti.", "Le stesse schede e lo stesso pannello, senza la sfocatura del vetro e le animazioni più lunghe. Funziona su tablet modesti.",
    "Tutto", "Vista", "Trascina le stanze per cambiarne l'ordine. Tocca una stanza per modificare le sue schede."],
  nl: ["Effecten van het Podium", "Voor alle apparaten. Elk apparaat kan een eigen keuze hebben in Instellingen → Dit apparaat.", "Kies Licht op tablets en panelen waar het Podium traag is.",
    "Begint met alle effecten en gaat vanzelf over op Licht als een apparaat het niet bijhoudt.", "Altijd met het vervaagde glas en alle animaties. Voor recente apparaten.", "Dezelfde kaarten en hetzelfde paneel, zonder het vervaagde glas en de langere animaties. Werkt op eenvoudige tablets.",
    "Alles", "Weergave", "Sleep de ruimtes om hun volgorde te wijzigen. Tik op een ruimte om de kaarten te wijzigen."],
  sv: ["Podiets effekter", "För alla enheter. Varje enhet kan ha sitt eget val i Inställningar → Den här enheten.", "Använd Lätt på surfplattor och paneler där Podiet är långsamt.",
    "Börjar med alla effekter och byter själv till Lätt på en enhet som inte hänger med.", "Alltid med glasoskärpan och alla animationer. För nyare enheter.", "Samma kort och panel, utan glasoskärpan och de längre animationerna. Fungerar på enklare surfplattor.",
    "Allt", "Vy", "Dra rummen för att ändra ordningen. Tryck på ett rum för att ändra dess kort."],
  tr: ["Podyum efektleri", "Tüm cihazlar için. Her cihaz Ayarlar → Bu cihaz bölümünde kendi seçimini yapabilir.", "Podyumun yavaş olduğu tabletlerde ve panellerde Hafif'i kullanın.",
    "Tüm efektlerle başlar, yetişemeyen cihazda kendiliğinden Hafif'e geçer.", "Her zaman cam bulanıklığı ve tüm animasyonlarla. Yeni cihazlar için.", "Aynı kartlar ve panel, cam bulanıklığı ve uzun animasyonlar olmadan. Mütevazı tabletlerde çalışır.",
    "Tümü", "Görünüm", "Sıralarını değiştirmek için odaları sürükleyin. Kartlarını değiştirmek için bir odaya dokunun."],
};

export function stageText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: StageKey): string => texts[KEYS.indexOf(key)];
}

/** The words of the quality choice: its own where they differ, the 3D plan's for the rest. */
export function stageQualityText(language?: string) {
  const own = stageText(language); const plan = qualityText(language);
  return (key: QualityKey): string => ((KEYS as readonly string[]).includes(key) ? own(key as StageKey) : plan(key));
}
