// How the 3D plan is drawn (automatic, full or light), in every language of the panel.

const KEYS = ["title", "hint", "deviceHint", "auto", "full", "lite", "autoText", "fullText", "liteText", "switched", "struggling", "useLite", "options", "turn"] as const;
export type QualityKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["3D plan quality", "For every device. Each one can have its own choice in Settings → This device.", "Use Light on tablets and panels where the 3D plan is slow.", "Automatic", "Full", "Light",
    "Starts in full 3D and changes to Light by itself on a device that can't keep up.", "Always in full 3D: turns freely, with moving shadows and curtains. For recent devices.", "The same house and lights, in pictures made once on the device. It shows four sides instead of turning freely, and runs on modest tablets.",
    "The 3D was slow on this device, so the plan changed to Light.", "The 3D is slow on this device.", "Use Light", "Options", "See from another side"],
  pt: ["Qualidade da Planta 3D", "Para todos os dispositivos. Cada um pode ter a sua escolha em Configurações → Este dispositivo.", "Use a Leve em tablets e centrais em que a Planta 3D fica lenta.", "Automática", "Completa", "Leve",
    "Começa no 3D completo e passa sozinha para a Leve no dispositivo que não acompanhar.", "Sempre no 3D completo: gira livremente, com sombras e cortinas em movimento. Para dispositivos recentes.", "A mesma casa e as mesmas luzes, em imagens feitas uma vez no dispositivo. Mostra quatro lados em vez de girar livremente e roda em tablets simples.",
    "O 3D estava lento neste dispositivo, então a planta passou para a Leve.", "O 3D está lento neste dispositivo.", "Usar a Leve", "Opções", "Ver de outro lado"],
  es: ["Calidad del Plano 3D", "Para todos los dispositivos. Cada uno puede tener su elección en Ajustes → Este dispositivo.", "Usa Ligera en tablets y paneles donde el Plano 3D va lento.", "Automática", "Completa", "Ligera",
    "Empieza en 3D completo y pasa sola a Ligera en un dispositivo que no puede con él.", "Siempre en 3D completo: gira libremente, con sombras y cortinas en movimiento. Para dispositivos recientes.", "La misma casa y las mismas luces, en imágenes hechas una vez en el dispositivo. Muestra cuatro lados en vez de girar libremente y funciona en tablets modestas.",
    "El 3D iba lento en este dispositivo, así que el plano pasó a Ligera.", "El 3D va lento en este dispositivo.", "Usar Ligera", "Opciones", "Ver desde otro lado"],
  de: ["Qualität des 3D-Grundrisses", "Für alle Geräte. Jedes kann unter Einstellungen → Dieses Gerät eine eigene Wahl haben.", "Nimm Leicht auf Tablets und Panels, auf denen der 3D-Grundriss langsam ist.", "Automatisch", "Voll", "Leicht",
    "Beginnt in vollem 3D und wechselt von selbst zu Leicht, wenn ein Gerät nicht mitkommt.", "Immer volles 3D: frei drehbar, mit bewegten Schatten und Vorhängen. Für neuere Geräte.", "Dasselbe Haus und Licht, in Bildern, die einmal auf dem Gerät entstehen. Zeigt vier Seiten statt freier Drehung und läuft auf einfachen Tablets.",
    "Das 3D war auf diesem Gerät langsam, deshalb wurde zu Leicht gewechselt.", "Das 3D ist auf diesem Gerät langsam.", "Leicht nutzen", "Optionen", "Von einer anderen Seite ansehen"],
  pl: ["Jakość Planu 3D", "Dla wszystkich urządzeń. Każde może mieć własny wybór w Ustawienia → To urządzenie.", "Użyj Lekkiej na tabletach i panelach, gdzie Plan 3D działa wolno.", "Automatyczna", "Pełna", "Lekka",
    "Zaczyna w pełnym 3D i sama przechodzi na Lekką, gdy urządzenie nie nadąża.", "Zawsze pełne 3D: swobodny obrót, ruchome cienie i zasłony. Dla nowszych urządzeń.", "Ten sam dom i światła, na obrazach utworzonych raz na urządzeniu. Pokazuje cztery strony zamiast swobodnego obrotu i działa na słabszych tabletach.",
    "3D działało wolno na tym urządzeniu, więc plan przeszedł na Lekką.", "3D działa wolno na tym urządzeniu.", "Użyj Lekkiej", "Opcje", "Zobacz z innej strony"],
  fr: ["Qualité du Plan 3D", "Pour tous les appareils. Chacun peut avoir son propre choix dans Réglages → Cet appareil.", "Choisissez Légère sur les tablettes et panneaux où le Plan 3D est lent.", "Automatique", "Complète", "Légère",
    "Commence en 3D complète et passe d'elle-même en Légère sur un appareil qui ne suit pas.", "Toujours en 3D complète : rotation libre, ombres et rideaux animés. Pour les appareils récents.", "La même maison et les mêmes lumières, en images créées une seule fois sur l'appareil. Montre quatre côtés au lieu de tourner librement et fonctionne sur des tablettes modestes.",
    "La 3D était lente sur cet appareil, le plan est donc passé en Légère.", "La 3D est lente sur cet appareil.", "Utiliser Légère", "Options", "Voir d'un autre côté"],
  it: ["Qualità della Pianta 3D", "Per tutti i dispositivi. Ognuno può avere la sua scelta in Impostazioni → Questo dispositivo.", "Usa Leggera su tablet e pannelli dove la Pianta 3D è lenta.", "Automatica", "Completa", "Leggera",
    "Inizia in 3D completo e passa da sola a Leggera sul dispositivo che non ce la fa.", "Sempre in 3D completo: ruota liberamente, con ombre e tende in movimento. Per dispositivi recenti.", "La stessa casa e le stesse luci, in immagini create una volta sul dispositivo. Mostra quattro lati invece di ruotare liberamente e funziona su tablet modesti.",
    "Il 3D era lento su questo dispositivo, quindi la pianta è passata a Leggera.", "Il 3D è lento su questo dispositivo.", "Usa Leggera", "Opzioni", "Vedi da un altro lato"],
  nl: ["Kwaliteit van de 3D-plattegrond", "Voor alle apparaten. Elk apparaat kan een eigen keuze hebben in Instellingen → Dit apparaat.", "Kies Licht op tablets en panelen waar de 3D-plattegrond traag is.", "Automatisch", "Volledig", "Licht",
    "Begint in volledig 3D en gaat vanzelf over op Licht als een apparaat het niet bijhoudt.", "Altijd volledig 3D: vrij draaien, met bewegende schaduwen en gordijnen. Voor recente apparaten.", "Hetzelfde huis en licht, in beelden die één keer op het apparaat worden gemaakt. Toont vier kanten in plaats van vrij draaien en werkt op eenvoudige tablets.",
    "De 3D was traag op dit apparaat, dus de plattegrond ging over op Licht.", "De 3D is traag op dit apparaat.", "Licht gebruiken", "Opties", "Van een andere kant bekijken"],
  sv: ["3D-planritningens kvalitet", "För alla enheter. Varje enhet kan ha sitt eget val i Inställningar → Den här enheten.", "Använd Lätt på surfplattor och paneler där 3D-planritningen är långsam.", "Automatisk", "Full", "Lätt",
    "Börjar i full 3D och byter själv till Lätt på en enhet som inte hänger med.", "Alltid full 3D: vrids fritt, med rörliga skuggor och gardiner. För nyare enheter.", "Samma hus och ljus, i bilder som skapas en gång på enheten. Visar fyra sidor i stället för att vridas fritt och fungerar på enklare surfplattor.",
    "3D var långsamt på den här enheten, så planritningen bytte till Lätt.", "3D är långsamt på den här enheten.", "Använd Lätt", "Alternativ", "Visa från en annan sida"],
  tr: ["3B plan kalitesi", "Tüm cihazlar için. Her cihaz Ayarlar → Bu cihaz bölümünde kendi seçimini yapabilir.", "3B planın yavaş olduğu tabletlerde ve panellerde Hafif'i kullanın.", "Otomatik", "Tam", "Hafif",
    "Tam 3B ile başlar, yetişemeyen cihazda kendiliğinden Hafif'e geçer.", "Her zaman tam 3B: serbestçe döner, gölgeler ve perdeler hareket eder. Yeni cihazlar için.", "Aynı ev ve ışıklar, cihazda bir kez oluşturulan resimlerle. Serbestçe dönmek yerine dört yönü gösterir ve mütevazı tabletlerde çalışır.",
    "3B bu cihazda yavaştı, bu yüzden plan Hafif'e geçti.", "3B bu cihazda yavaş.", "Hafif'i kullan", "Seçenekler", "Başka bir yönden gör"],
};

export function qualityText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: QualityKey): string => texts[KEYS.indexOf(key)];
}
