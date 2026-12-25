// The Prisma layout, in every language of the panel: its look and its Edit mode.

const KEYS = ["look", "dark", "light", "sun", "editHint", "editRoom", "allOff", "sound", "lens"] as const;
export type PrismaKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["Look", "Dark", "Light", "Follow the sun", "Drag the bands to change the order of the rooms. Tap one to change what is in it.", "Lights, climate, curtains, fans and players become bands. A light, curtain or fan at ½ stays a small card, and a double one is a wider band.", "All off", "Sound", "What the bands show"],
  pt: ["Aparência", "Escura", "Clara", "Pelo sol", "Arraste as faixas para mudar a ordem dos ambientes. Toque em uma para mudar o que há nela.", "Luzes, clima, cortinas, ventiladores e players viram faixas. Uma luz, cortina ou ventilador em ½ fica como card pequeno, e em tamanho duplo vira uma faixa mais larga.", "Tudo apagado", "Som", "O que as faixas mostram"],
  es: ["Aspecto", "Oscuro", "Claro", "Según el sol", "Arrastra las franjas para cambiar el orden de las habitaciones. Toca una para cambiar lo que contiene.", "Luces, clima, cortinas, ventiladores y reproductores son franjas. Una luz, cortina o ventilador a ½ queda como tarjeta pequeña, y en tamaño doble es una franja más ancha.", "Todo apagado", "Sonido", "Lo que muestran las franjas"],
  de: ["Aussehen", "Dunkel", "Hell", "Nach der Sonne", "Ziehe die Streifen, um die Reihenfolge der Räume zu ändern. Tippe auf einen, um seinen Inhalt zu ändern.", "Lichter, Klima, Vorhänge, Ventilatoren und Player werden zu Streifen. Licht, Vorhang oder Ventilator in ½ bleibt eine kleine Karte, doppelt wird der Streifen breiter.", "Alles aus", "Ton", "Was die Streifen zeigen"],
  pl: ["Wygląd", "Ciemny", "Jasny", "Według słońca", "Przeciągnij pasy, aby zmienić kolejność pomieszczeń. Dotknij pasa, aby zmienić jego zawartość.", "Światła, klimat, zasłony, wentylatory i odtwarzacze stają się pasami. Światło, zasłona lub wentylator w rozmiarze ½ zostaje małą kartą, a w podwójnym jest szerszym pasem.", "Wszystko wyłączone", "Dźwięk", "Co pokazują pasy"],
  fr: ["Apparence", "Sombre", "Claire", "Selon le soleil", "Faites glisser les bandes pour changer l'ordre des pièces. Touchez-en une pour modifier son contenu.", "Lumières, climat, rideaux, ventilateurs et lecteurs deviennent des bandes. Une lumière, un rideau ou un ventilateur en ½ reste une petite carte, et en taille double la bande est plus large.", "Tout est éteint", "Son", "Ce que montrent les bandes"],
  it: ["Aspetto", "Scuro", "Chiaro", "Secondo il sole", "Trascina le fasce per cambiare l'ordine delle stanze. Toccane una per modificare il suo contenuto.", "Luci, clima, tende, ventilatori e lettori diventano fasce. Una luce, tenda o ventilatore a ½ resta una scheda piccola, e in formato doppio è una fascia più larga.", "Tutto spento", "Audio", "Cosa mostrano le fasce"],
  nl: ["Uiterlijk", "Donker", "Licht", "Volgt de zon", "Sleep de banen om de volgorde van de ruimtes te wijzigen. Tik op een baan om de inhoud te wijzigen.", "Lampen, klimaat, gordijnen, ventilatoren en spelers worden banen. Een lamp, gordijn of ventilator op ½ blijft een kleine kaart, en dubbel wordt het een bredere baan.", "Alles uit", "Geluid", "Wat de banen tonen"],
  sv: ["Utseende", "Mörkt", "Ljust", "Följ solen", "Dra banden för att ändra rummens ordning. Tryck på ett för att ändra vad som finns i det.", "Lampor, klimat, gardiner, fläktar och spelare blir band. En lampa, gardin eller fläkt i ½ förblir ett litet kort, och i dubbel storlek blir bandet bredare.", "Allt är släckt", "Ljud", "Vad banden visar"],
  tr: ["Görünüm", "Koyu", "Açık", "Güneşe göre", "Odaların sırasını değiştirmek için şeritleri sürükleyin. İçindekileri değiştirmek için bir şeride dokunun.", "Işıklar, iklim, perdeler, fanlar ve oynatıcılar şerit olur. ½ boyuttaki ışık, perde veya fan küçük kart olarak kalır, çift boyutta şerit genişler.", "Her şey kapalı", "Ses", "Şeritlerin gösterdiği"],
};

export function prismaText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: PrismaKey): string => texts[KEYS.indexOf(key)];
}
