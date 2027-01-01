// Names of the kinds of wall, railing and fence of the 3D house editor, in the same form as plan3d-house-i18n.ts:
// each language is one list, in the order of these keys.

export const WALL_KEYS = `w_wall|w_bars|w_rails|w_picket|w_boards|w_glass|w_wire|w_hedge|whole|half|low|fence|plainWall|allAround|hintLooks`.split("|");
export type WallKey = `w_${"wall" | "bars" | "rails" | "picket" | "boards" | "glass" | "wire" | "hedge"}` | "whole" | "half" | "low" | "fence" | "plainWall" | "allAround" | "hintLooks";

export const WALL_TEXTS: Record<string, string> = {
  en: `Wall|Railing|Horizontal bars|Picket fence|Wooden slats|Glass|Wire fence|Hedge|Full|Half wall|Low|Railing or fence|Back to a plain wall|Use all around the outdoor area|Tap a door, a window or any wall of the house. A wall can become a railing, a fence or a half wall.`,
  pt: `Parede|Grade|Barras horizontais|Cerca de madeira|Ripado|Vidro|Tela|Cerca viva|Inteira|Meia parede|Baixa|Grade ou cerca|Voltar à parede normal|Usar em volta de toda a área externa|Toque em uma porta, janela ou em qualquer parede da casa. A parede pode virar grade, cerca ou meia parede.`,
  es: `Pared|Barandilla|Barras horizontales|Valla de madera|Listones|Vidrio|Malla|Seto|Entera|Media pared|Baja|Barandilla o valla|Volver a la pared normal|Usar alrededor de toda la zona exterior|Toca una puerta, una ventana o cualquier pared de la casa. La pared puede ser barandilla, valla o media pared.`,
  de: `Wand|Geländer|Querstäbe|Lattenzaun|Holzlamellen|Glas|Maschendraht|Hecke|Ganz|Halbe Wand|Niedrig|Geländer oder Zaun|Zurück zur normalen Wand|Rund um den ganzen Außenbereich|Tippe auf eine Tür, ein Fenster oder eine beliebige Wand. Eine Wand kann Geländer, Zaun oder halbe Wand werden.`,
  pl: `Ściana|Balustrada|Poziome pręty|Płot drewniany|Lamele drewniane|Szkło|Siatka|Żywopłot|Pełna|Pół ściany|Niska|Balustrada lub płot|Wróć do zwykłej ściany|Użyj wokół całej strefy zewnętrznej|Dotknij drzwi, okna lub dowolnej ściany domu. Ściana może stać się balustradą, płotem lub niską ścianką.`,
  fr: `Mur|Garde-corps|Barres horizontales|Clôture en bois|Lames de bois|Verre|Grillage|Haie|Entier|Demi-mur|Bas|Garde-corps ou clôture|Revenir au mur normal|Utiliser autour de tout l'extérieur|Touchez une porte, une fenêtre ou n'importe quel mur. Un mur peut devenir garde-corps, clôture ou demi-mur.`,
  it: `Parete|Ringhiera|Barre orizzontali|Staccionata|Doghe di legno|Vetro|Rete|Siepe|Intera|Mezza parete|Bassa|Ringhiera o recinto|Torna alla parete normale|Usa intorno a tutta l'area esterna|Tocca una porta, una finestra o qualsiasi parete. Una parete può diventare ringhiera, recinto o mezza parete.`,
  nl: `Muur|Balustrade|Horizontale spijlen|Houten hek|Houten latten|Glas|Gaas|Haag|Heel|Halve muur|Laag|Balustrade of hek|Terug naar gewone muur|Rond het hele buitengedeelte gebruiken|Tik op een deur, een raam of een muur van het huis. Een muur kan een balustrade, hek of halve muur worden.`,
  sv: `Vägg|Räcke|Vågräta stänger|Trästaket|Träribbor|Glas|Nätstaket|Häck|Hel|Halvvägg|Låg|Räcke eller staket|Tillbaka till vanlig vägg|Använd runt hela uteplatsen|Tryck på en dörr, ett fönster eller valfri vägg. En vägg kan bli räcke, staket eller halvvägg.`,
  tr: `Duvar|Korkuluk|Yatay çubuklar|Ahşap çit|Ahşap lata|Cam|Tel çit|Bitki çiti|Tam|Yarım duvar|Alçak|Korkuluk veya çit|Normal duvara dön|Tüm dış alanın çevresinde kullan|Bir kapıya, pencereye veya herhangi bir duvara dokunun. Duvar korkuluk, çit ya da yarım duvar olabilir.`,
};
