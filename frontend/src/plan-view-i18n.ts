// Which plan the floor plan page opens (Settings → the menu), in every language of the panel.

const KEYS = ["title", "simple", "hint"] as const;
type PlanViewKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["Plan to open", "Simple", "The house in 3D takes the place of the simple plan, inside your layout. Slower tablets do better with Light."],
  pt: ["Planta que abre", "Simples", "A casa em 3D entra no lugar da planta simples, dentro do seu layout. Em tablets mais lentos, prefira a Leve."],
  es: ["Plano que se abre", "Simple", "La casa en 3D ocupa el lugar del plano simple, dentro de tu diseño. En tablets más lentas, mejor Ligera."],
  de: ["Grundriss beim Öffnen", "Einfach", "Das Haus in 3D steht an der Stelle des einfachen Grundrisses, in deinem Layout. Für langsamere Tablets eignet sich Leicht besser."],
  pl: ["Otwierany plan", "Prosty", "Dom w 3D zajmuje miejsce prostego planu, w twoim układzie. Na wolniejszych tabletach lepsza jest Lekka."],
  fr: ["Plan à ouvrir", "Simple", "La maison en 3D prend la place du plan simple, dans votre disposition. Sur les tablettes plus lentes, préférez Légère."],
  it: ["Pianta da aprire", "Semplice", "La casa in 3D prende il posto della pianta semplice, dentro il tuo layout. Sui tablet più lenti è meglio Leggera."],
  nl: ["Plattegrond die opent", "Eenvoudig", "Het huis in 3D komt op de plaats van de eenvoudige plattegrond, binnen je eigen lay-out. Op tragere tablets werkt Licht beter."],
  sv: ["Planritning som öppnas", "Enkel", "Huset i 3D tar den enkla planritningens plats, i din layout. På långsammare surfplattor passar Lätt bättre."],
  tr: ["Açılacak plan", "Basit", "3D ev, kendi düzeninizin içinde basit planın yerini alır. Daha yavaş tabletlerde Hafif daha uygundur."],
};

export function planViewText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: PlanViewKey): string => texts[KEYS.indexOf(key)];
}
