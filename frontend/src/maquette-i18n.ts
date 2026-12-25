// The Maquette layout, in every language of the panel.

const KEYS = ["miniature", "auto", "plan", "turn", "modelNote", "brightness"] as const;
export type MaquetteKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["Miniature", "Automatic", "Furniture of my 3D plan", "Drag to turn the room", "Automatic uses the furniture you placed in the 3D plan, or a model for this kind of room.", "Brightness of the room"],
  pt: ["Miniatura", "Automática", "Móveis da minha Planta 3D", "Arraste para girar o ambiente", "A automática usa os móveis que você colocou na Planta 3D, ou um modelo para este tipo de ambiente.", "Brilho do ambiente"],
  es: ["Miniatura", "Automática", "Muebles de mi plano 3D", "Arrastra para girar la habitación", "La automática usa los muebles que colocaste en el plano 3D, o un modelo para este tipo de habitación.", "Brillo de la habitación"],
  de: ["Miniatur", "Automatisch", "Möbel aus meinem 3D-Plan", "Ziehen, um den Raum zu drehen", "Automatisch nimmt die Möbel aus dem 3D-Plan oder ein Modell für diese Raumart.", "Helligkeit des Raums"],
  pl: ["Miniatura", "Automatyczna", "Meble z mojego planu 3D", "Przeciągnij, aby obrócić pomieszczenie", "Automatyczna używa mebli ustawionych w planie 3D albo modelu dla tego rodzaju pomieszczenia.", "Jasność pomieszczenia"],
  fr: ["Miniature", "Automatique", "Meubles de mon plan 3D", "Faites glisser pour tourner la pièce", "L'automatique utilise les meubles placés dans le plan 3D, ou un modèle pour ce type de pièce.", "Luminosité de la pièce"],
  it: ["Miniatura", "Automatica", "Mobili della mia pianta 3D", "Trascina per ruotare la stanza", "Quella automatica usa i mobili messi nella pianta 3D, o un modello per questo tipo di stanza.", "Luminosità della stanza"],
  nl: ["Miniatuur", "Automatisch", "Meubels uit mijn 3D-plattegrond", "Sleep om de ruimte te draaien", "Automatisch gebruikt de meubels uit de 3D-plattegrond, of een model voor dit soort ruimte.", "Helderheid van de ruimte"],
  sv: ["Miniatyr", "Automatisk", "Möblerna i min 3D-plan", "Dra för att vrida rummet", "Automatisk använder möblerna du ställt i 3D-planen, eller en modell för den här typen av rum.", "Rummets ljusstyrka"],
  tr: ["Minyatür", "Otomatik", "3B planımdaki mobilyalar", "Odayı döndürmek için sürükleyin", "Otomatik, 3B plana koyduğunuz mobilyaları veya bu oda türü için bir modeli kullanır.", "Odanın parlaklığı"],
};

export function maquetteText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: MaquetteKey): string => texts[KEYS.indexOf(key)];
}
