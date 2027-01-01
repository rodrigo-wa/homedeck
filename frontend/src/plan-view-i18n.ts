// Which plan the floor plan page opens (Settings → Floor plan), in every language of the panel.

const KEYS = ["title", "simple", "hint", "intro", "show", "options", "lite"] as const;
type PlanViewKey = (typeof KEYS)[number];

const all: Record<string, string[]> = {
  en: ["Plan to open", "Simple", "The house in 3D takes the place of the simple plan, inside your layout. Slower tablets do better with Light.", "How the plan of your home looks, simple or in 3D. To show or hide it in the menu, go to Navigation.", "Show it in the menu", "Plan options", "The Lite layout always shows the simple plan."],
  pt: ["Planta que abre", "Simples", "A casa em 3D entra no lugar da planta simples, dentro do seu layout. Em tablets mais lentos, prefira a Leve.", "Como a planta da casa aparece, simples ou em 3D. Para mostrar ou esconder no menu, use Navegação.", "Mostrar no menu", "Opções da planta", "No layout Lite, a planta é sempre a simples."],
  es: ["Plano que se abre", "Simple", "La casa en 3D ocupa el lugar del plano simple, dentro de tu diseño. En tablets más lentas, mejor Ligera.", "Cómo se ve el plano de tu casa, simple o en 3D. Para mostrarlo u ocultarlo en el menú, ve a Navegación.", "Mostrar en el menú", "Opciones del plano", "En el diseño Lite, el plano es siempre el simple."],
  de: ["Grundriss beim Öffnen", "Einfach", "Das Haus in 3D steht an der Stelle des einfachen Grundrisses, in deinem Layout. Für langsamere Tablets eignet sich Leicht besser.", "Wie der Grundriss aussieht, einfach oder in 3D. Ein- und ausblenden kannst du ihn im Menü unter Navigation.", "Im Menü anzeigen", "Optionen zum Grundriss", "Im Layout Lite ist der Grundriss immer einfach."],
  pl: ["Otwierany plan", "Prosty", "Dom w 3D zajmuje miejsce prostego planu, w twoim układzie. Na wolniejszych tabletach lepsza jest Lekka.", "Jak wygląda plan domu: prosty lub w 3D. Aby pokazać go lub ukryć w menu, przejdź do sekcji Nawigacja.", "Pokaż w menu", "Opcje planu", "W układzie Lite plan jest zawsze prosty."],
  fr: ["Plan à ouvrir", "Simple", "La maison en 3D prend la place du plan simple, dans votre disposition. Sur les tablettes plus lentes, préférez Légère.", "L’apparence du plan de la maison, simple ou en 3D. Pour l’afficher ou le masquer dans le menu, allez dans Navigation.", "Afficher dans le menu", "Options du plan", "Dans la disposition Lite, le plan est toujours le simple."],
  it: ["Pianta da aprire", "Semplice", "La casa in 3D prende il posto della pianta semplice, dentro il tuo layout. Sui tablet più lenti è meglio Leggera.", "Come appare la pianta della casa, semplice o in 3D. Per mostrarla o nasconderla nel menu, vai in Navigazione.", "Mostra nel menu", "Opzioni della pianta", "Nel layout Lite la pianta è sempre quella semplice."],
  nl: ["Plattegrond die opent", "Eenvoudig", "Het huis in 3D komt op de plaats van de eenvoudige plattegrond, binnen je eigen lay-out. Op tragere tablets werkt Licht beter.", "Hoe de plattegrond eruitziet, eenvoudig of in 3D. Tonen of verbergen in het menu doe je bij Navigatie.", "In het menu tonen", "Opties van de plattegrond", "In de lay-out Lite is de plattegrond altijd de eenvoudige."],
  sv: ["Planritning som öppnas", "Enkel", "Huset i 3D tar den enkla planritningens plats, i din layout. På långsammare surfplattor passar Lätt bättre.", "Hur planritningen ser ut, enkel eller i 3D. Visa eller dölj den i menyn under Navigering.", "Visa i menyn", "Alternativ för planritningen", "I layouten Lite visas alltid den enkla planritningen."],
  tr: ["Açılacak plan", "Basit", "3D ev, kendi düzeninizin içinde basit planın yerini alır. Daha yavaş tabletlerde Hafif daha uygundur.", "Ev planının görünümü: basit veya 3D. Menüde göstermek ya da gizlemek için Gezinme bölümüne gidin.", "Menüde göster", "Plan seçenekleri", "Lite düzeninde plan her zaman basittir."],
};

export function planViewText(language?: string) {
  const texts = all[(language ?? "en").toLowerCase().split(/[-_]/)[0]] ?? all.en;
  return (key: PlanViewKey): string => texts[KEYS.indexOf(key)];
}
