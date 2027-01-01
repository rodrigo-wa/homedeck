import type { HomeDeckHousePiece, HomeDeckVehicle } from "../types/config";
import type { CarLook } from "./types";

// The cars somebody can choose for the garage and for a vehicle card, by brand. Only names and measures: no logos and no
// pictures. One line per model: id, name, body, length, width and height in cm, and "e" for the smooth face of an electric
// car. Measures are of the usual version, rounded. The 3D plan draws the shape nearest to the model, in its measures.

export type Body = "city" | "hatch" | "sedan" | "fastback" | "wagon" | "suv" | "coupesuv" | "boxy" | "coupe" | "pickup" | "van" | "minivan" | "beetle" | "bus" | "wedge";
export interface CarModel { id: string; brand: string; name: string; body: Body; l: number; w: number; h: number; electric: boolean }

const LIST: Record<string, string> = {
  Audi: `a1,A1,hatch,403,174,141;a3,A3,hatch,434,182,143;a4,A4,sedan,476,185,143;a5,A5,fastback,483,186,144;a6,A6,sedan,494,189,146;q2,Q2,suv,421,179,151;q3,Q3,suv,448,185,162;q5,Q5,suv,468,189,166;q7,Q7,suv,506,197,174;q4,Q4 e-tron,suv,459,187,163;q8,Q8,coupesuv,500,200,171;tt,TT,coupe,419,183,135`,
  BMW: `1,1 Series,hatch,436,180,146;2,2 Series,coupe,454,184,139;3,3 Series,sedan,471,183,144;4,4 Series,coupe,477,185,138;5,5 Series,sedan,506,190,152;x1,X1,suv,450,185,164;x2,X2,coupesuv,455,185,159;x3,X3,suv,476,192,166;x5,X5,suv,494,200,177;x6,X6,coupesuv,496,200,170;i3,i3,city,401,178,160;i4,i4,fastback,478,185,145;ix,iX,suv,495,197,170`,
  BYD: `dolphin,Dolphin,hatch,429,177,157,e;mini,Dolphin Mini / Seagull,city,378,172,154,e;seal,Seal,fastback,480,188,146,e;atto3,Atto 3 / Yuan Plus,suv,446,188,162,e;song,Song Plus / Seal U,suv,478,189,167;king,King,sedan,478,184,150;tan,Tan,suv,487,195,173;shark,Shark,pickup,546,197,193`,
  Chevrolet: `onix,Onix,hatch,416,175,148;onixplus,Onix Plus,sedan,447,175,147;tracker,Tracker,suv,427,179,163;montana,Montana,pickup,472,180,166;s10,S10 / Colorado,pickup,541,187,184;spin,Spin,minivan,442,174,169;equinox,Equinox,suv,465,190,167;silverado,Silverado,pickup,589,206,192;tahoe,Tahoe,suv,535,206,193;camaro,Camaro,coupe,478,190,135;corvette,Corvette,wedge,463,193,123,e;bolt,Bolt,hatch,415,177,161,e;celta,Celta,hatch,379,163,143;corsa,Corsa,hatch,382,165,143`,
  Chery: `tiggo5,Tiggo 5x,suv,434,183,165;tiggo7,Tiggo 7,suv,450,184,175;tiggo8,Tiggo 8,suv,472,186,175;arrizo6,Arrizo 6,sedan,467,181,149;omoda5,Omoda 5,coupesuv,440,183,159,e`,
  Citroën: `c3,C3,hatch,398,173,160;aircross,C3 Aircross,suv,432,180,167;basalt,Basalt,coupesuv,434,182,159;c4,C4,coupesuv,436,180,152;c5,C5 Aircross,suv,450,184,167;berlingo,Berlingo,van,440,185,180;2cv,2CV,beetle,383,148,160`,
  Cupra: `born,Born,hatch,432,181,154;formentor,Formentor,coupesuv,445,184,151;leon,Leon,hatch,440,180,146;tavascan,Tavascan,coupesuv,464,186,160`,
  Dacia: `sandero,Sandero,hatch,409,185,150;duster,Duster,suv,434,181,166;jogger,Jogger,wagon,455,178,163;spring,Spring,city,370,162,152,e;logan,Logan,sedan,440,185,150`,
  Dodge: `challenger,Challenger,coupe,502,192,146;charger,Charger,sedan,504,191,148;durango,Durango,suv,511,193,180`,
  Fiat: `mobi,Mobi,city,360,163,150;argo,Argo,hatch,400,172,150;cronos,Cronos,sedan,436,172,151;pulse,Pulse,suv,410,177,158;fastback,Fastback,coupesuv,443,177,155;strada,Strada,pickup,447,173,159;toro,Toro,pickup,495,184,174;500,500,beetle,357,163,149,e;500e,500e,beetle,363,168,153,e;panda,Panda,city,365,164,155;tipo,Tipo,hatch,437,179,150;uno,Uno,city,377,164,148;palio,Palio,hatch,387,167,150;ducato,Ducato,van,541,205,252`,
  Ford: `ka,Ka,hatch,395,170,153;fiesta,Fiesta,hatch,404,174,148;focus,Focus,hatch,438,183,147;ecosport,EcoSport,suv,410,177,165;puma,Puma,suv,419,181,154;kuga,Kuga / Escape,suv,461,188,168;territory,Territory,suv,463,194,171;bronco,Bronco,boxy,481,193,184;ranger,Ranger,pickup,537,192,188;maverick,Maverick,pickup,507,184,175;f150,F-150,pickup,589,203,196;mustang,Mustang,coupe,481,192,140;mache,Mustang Mach-E,coupesuv,471,188,162,e;transit,Transit,van,553,206,253`,
  GWM: `h6,Haval H6,suv,468,189,173;h9,Haval H9,boxy,495,198,193;ora,Ora 03,beetle,424,183,160,e;tank300,Tank 300,boxy,476,193,190;poer,Poer,pickup,541,194,189`,
  Honda: `fit,Fit / Jazz,city,409,169,154,e;city,City,sedan,455,175,148;cityhatch,City Hatchback,hatch,434,175,150;civic,Civic,sedan,468,180,142;civichatch,Civic Hatchback,fastback,455,180,141;accord,Accord,sedan,497,186,145;hrv,HR-V,coupesuv,434,179,158;wrv,WR-V,suv,433,179,165;zrv,ZR-V,suv,457,184,162;crv,CR-V,suv,471,187,168;pilot,Pilot,suv,508,199,180;e,Honda e,city,389,175,151,e`,
  Hyundai: `hb20,HB20,hatch,402,172,147;hb20s,HB20S,sedan,433,172,147;i10,i10,city,367,168,148;i20,i20,hatch,404,178,145;i30,i30,hatch,434,180,146;creta,Creta,suv,430,179,163;kona,Kona,suv,435,183,158;tucson,Tucson,suv,451,187,165;santafe,Santa Fe,boxy,483,190,172;elantra,Elantra,sedan,471,183,142;ioniq5,Ioniq 5,hatch,464,189,161,e;ioniq6,Ioniq 6,fastback,486,188,150,e;palisade,Palisade,suv,500,198,175`,
  Jaguar: `epace,E-Pace,suv,440,190,165;fpace,F-Pace,suv,475,194,166;xe,XE,sedan,468,185,142;ftype,F-Type,coupe,447,192,131;ipace,I-Pace,coupesuv,468,190,157`,
  Jeep: `renegade,Renegade,boxy,427,181,170;compass,Compass,suv,440,182,163;commander,Commander,suv,477,186,170;avenger,Avenger,suv,408,178,153;cherokee,Cherokee,suv,465,186,167;grand,Grand Cherokee,suv,491,197,180;wrangler,Wrangler,boxy,488,188,184;gladiator,Gladiator,pickup,554,188,186`,
  Kia: `picanto,Picanto,city,360,160,149;rio,Rio,hatch,407,173,145;ceed,Ceed,hatch,431,180,145;stonic,Stonic,suv,414,176,152;soul,Soul,boxy,420,180,160;niro,Niro,suv,442,183,155;sportage,Sportage,suv,452,187,165;sorento,Sorento,suv,482,190,170;telluride,Telluride,boxy,500,199,176;ev3,EV3,suv,430,185,156,e;ev6,EV6,coupesuv,470,189,155;ev9,EV9,boxy,501,198,176,e;cerato,Cerato / K3,sedan,464,180,144`,
  "Land Rover": `defender,Defender 110,boxy,502,200,197;defender90,Defender 90,boxy,458,200,197;evoque,Range Rover Evoque,coupesuv,437,190,165;velar,Range Rover Velar,suv,480,193,168;sport,Range Rover Sport,suv,495,200,182;range,Range Rover,suv,505,200,187;discovery,Discovery,suv,496,200,189`,
  Lexus: `ux,UX,suv,450,184,154;nx,NX,suv,466,187,166;rx,RX,suv,489,192,170;es,ES,sedan,498,187,145;is,IS,sedan,471,184,144`,
  Mazda: `2,Mazda 2,hatch,407,170,150;3,Mazda 3,hatch,446,180,144;3s,Mazda 3 Sedan,sedan,466,180,144;cx30,CX-30,suv,440,180,154;cx5,CX-5,suv,458,185,168;cx60,CX-60,suv,475,189,168;mx5,MX-5,wedge,392,174,123`,
  "Mercedes-Benz": `a,A-Class,hatch,443,180,144;c,C-Class,sedan,475,182,144;e,E-Class,sedan,495,188,147;s,S-Class,sedan,518,195,150;cla,CLA,fastback,469,183,144;gla,GLA,suv,441,183,161;glb,GLB,boxy,463,183,166;glc,GLC,suv,472,189,164;gle,GLE,suv,493,195,180;g,G-Class,boxy,487,198,197;eqa,EQA,suv,446,183,162;sprinter,Sprinter,van,593,202,265;vito,Vito / V-Class,van,514,193,191`,
  MG: `3,MG3,hatch,411,180,150;4,MG4,hatch,429,184,150,e;zs,ZS,suv,443,182,164;hs,HS,suv,466,189,166;5,MG5,wagon,460,182,154,e`,
  MINI: `cooper,Cooper,beetle,386,175,146;cooper5,Cooper 5-door,beetle,404,174,146;clubman,Clubman,wagon,427,180,144;countryman,Countryman,suv,444,184,166`,
  Mitsubishi: `l200,L200 / Triton,pickup,532,186,180;outlander,Outlander,suv,471,186,175;asx,ASX,suv,437,181,164;eclipse,Eclipse Cross,coupesuv,455,181,169;pajero,Pajero Sport,suv,483,182,184`,
  Nissan: `kicks,Kicks,suv,431,176,161;versa,Versa,sedan,450,174,147;sentra,Sentra,sedan,464,182,145;march,March / Micra,hatch,399,174,146;juke,Juke,coupesuv,421,180,160;qashqai,Qashqai,suv,443,184,163;xtrail,X-Trail / Rogue,suv,468,184,173;leaf,Leaf,hatch,449,179,154,e;ariya,Ariya,coupesuv,460,185,166,e;frontier,Frontier / Navara,pickup,526,185,186`,
  Opel: `corsa,Corsa,hatch,406,177,144;astra,Astra,hatch,437,186,144,e;mokka,Mokka,suv,415,179,153,e;grandland,Grandland,suv,465,191,167,e;crossland,Crossland,suv,422,177,161;combo,Combo,van,440,185,180`,
  Peugeot: `208,208,hatch,406,175,143;308,308,hatch,437,185,144;2008,2008,suv,430,177,155;3008,3008,coupesuv,454,190,164;408,408,coupesuv,469,186,148;508,508,fastback,475,186,140;5008,5008,suv,479,190,169;partner,Partner / Rifter,van,440,185,180`,
  Porsche: `911,911,wedge,452,185,130,e;718,718 Cayman,wedge,438,180,130,e;taycan,Taycan,fastback,496,197,138,e;panamera,Panamera,fastback,505,194,142;macan,Macan,coupesuv,473,193,162;cayenne,Cayenne,suv,493,198,170`,
  RAM: `rampage,Rampage,pickup,503,189,178;1500,1500,pickup,592,208,197;2500,2500,pickup,607,212,203`,
  Renault: `kwid,Kwid,city,368,158,148;clio,Clio,hatch,405,180,144;sandero,Sandero,hatch,407,173,150;logan,Logan,sedan,435,173,151;stepway,Stepway,hatch,409,176,157;captur,Captur,suv,424,180,158;duster,Duster,suv,434,181,166;kardian,Kardian,suv,412,175,154;megane,Megane E-Tech,hatch,420,178,150,e;5,5 E-Tech,hatch,392,177,150,e;austral,Austral,suv,451,183,162;oroch,Oroch,pickup,472,182,170;zoe,Zoe,hatch,409,179,156,e;kangoo,Kangoo,van,449,186,184;twingo,Twingo,city,362,165,156,e`,
  SEAT: `ibiza,Ibiza,hatch,406,178,144;leon,Leon,hatch,437,180,146;arona,Arona,suv,415,178,154;ateca,Ateca,suv,438,184,161`,
  Škoda: `fabia,Fabia,hatch,411,178,146;scala,Scala,hatch,436,179,147;octavia,Octavia,fastback,469,183,147;superb,Superb,fastback,491,185,148;kamiq,Kamiq,suv,424,179,153;karoq,Karoq,suv,438,184,161;kodiaq,Kodiaq,suv,476,186,166;enyaq,Enyaq,suv,465,188,162`,
  Smart: `fortwo,Fortwo,city,270,166,156;1,#1,suv,427,182,164`,
  Subaru: `impreza,Impreza,hatch,449,178,150;xv,XV / Crosstrek,suv,448,180,158;forester,Forester,suv,466,183,173;outback,Outback,wagon,487,187,167`,
  Suzuki: `swift,Swift,hatch,386,174,149;vitara,Vitara,suv,419,178,160;jimny,Jimny,boxy,365,165,172;ignis,Ignis,city,370,169,160;scross,S-Cross,suv,430,179,159`,
  Tesla: `3,Model 3,fastback,472,185,144,e;y,Model Y,coupesuv,479,192,162,e;s,Model S,fastback,502,199,143,e;x,Model X,coupesuv,506,200,168,e;cybertruck,Cybertruck,pickup,568,203,179,e`,
  Toyota: `yaris,Yaris,hatch,394,175,150;yariscross,Yaris Cross,suv,418,177,156;etios,Etios,hatch,378,170,151;corolla,Corolla,sedan,463,178,144;corollahatch,Corolla Hatchback,hatch,437,179,144;corollacross,Corolla Cross,suv,446,183,162;camry,Camry,sedan,492,184,145;prius,Prius,fastback,460,178,143;chr,C-HR,coupesuv,436,183,156;rav4,RAV4,suv,460,186,169;hilux,Hilux,pickup,533,186,182;sw4,SW4 / Fortuner,suv,480,186,184;landcruiser,Land Cruiser,boxy,493,198,187;tacoma,Tacoma,pickup,541,195,189;aygo,Aygo X,city,370,174,151;gr86,GR86,coupe,427,178,131`,
  Volkswagen: `polo,Polo,hatch,407,175,147;golf,Golf,hatch,428,179,149;gol,Gol,hatch,389,166,147;virtus,Virtus,sedan,456,175,148;jetta,Jetta,sedan,474,180,148;nivus,Nivus,coupesuv,427,176,149;tcross,T-Cross,suv,422,176,157;tera,Tera,suv,415,177,150;troc,T-Roc,suv,424,182,157;taos,Taos,suv,446,184,163;tiguan,Tiguan,suv,454,184,166;up,up!,city,360,165,150,e;saveiro,Saveiro,pickup,450,171,157;amarok,Amarok,pickup,535,191,188;id3,ID.3,hatch,426,181,157,e;id4,ID.4,suv,458,185,164,e;passat,Passat,wagon,492,185,150;touareg,Touareg,suv,488,198,172;idbuzz,ID. Buzz,bus,471,199,194,e;fusca,Fusca,beetle,408,154,150,e;kombi,Kombi,bus,451,172,204,e;caddy,Caddy,van,450,186,180`,
  Volvo: `ex30,EX30,suv,423,184,155,e;xc40,XC40,suv,444,186,165;xc60,XC60,suv,471,190,166;xc90,XC90,suv,495,196,178;s60,S60,sedan,476,185,143;v60,V60,wagon,478,185,143;ex90,EX90,suv,504,196,175,e`,
};

/** For a brand or a model that isn't in the list: the kinds of car there are. */
const PLAIN = `hatch,hatch,hatch,415,177,148;sedan,sedan,sedan,465,182,146;suv,suv,suv,445,184,165;wagon,wagon,wagon,468,182,148;coupe,coupe,coupe,460,186,138;pickup,pickup,pickup,535,188,184;van,van,van,450,186,184;boxy,offroad,boxy,475,190,186;city,city,city,365,165,150;beetle,classic,beetle,390,160,150,e`;

const code = (brand: string) => brand.normalize("NFD").replace(/[^a-z]/gi, "").toLowerCase();
const read = (brand: string, text: string): CarModel[] => text.split(";").map((line) => {
  const [id, name, body, l, w, h, e] = line.split(",");
  return { id: `${brand === "" ? "other" : code(brand)}-${id}`, brand, name, body: body as Body, l: +l / 100, w: +w / 100, h: +h / 100, electric: e === "e" };
});
/** Every brand with its models; the last one, without a name, is "other". */
export const CARS: Array<{ brand: string; models: CarModel[] }> = [...Object.entries(LIST).map(([brand, text]) => ({ brand, models: read(brand, text) })), { brand: "", models: read("", PLAIN) }];
const BY_ID = new Map(CARS.flatMap(({ models }) => models.map((model) => [model.id, model] as const)));
export const carOf = (id?: string) => (id ? BY_ID.get(id) : undefined);

/** The colors cars come in. */
export const CAR_COLORS = ["#f3f3f0", "#c9ccd0", "#83888e", "#3f444a", "#101215", "#8f1d1f", "#c8202a", "#d9622b", "#e8b92f", "#2f5a3c", "#7d8f86", "#1f3f73", "#3f7fb8", "#6a4a34", "#cdbf9f"];
export const CAR_COLOR = CAR_COLORS[1];

const OFFROAD = /bronco|haval|tank|wrangler|defender|gclass|jimny|cruiser|offroad/;
/** The shape (a file of frontend/cars) nearest to a model. */
export function shapeOf({ body, electric, id, l, name }: CarModel): string {
  const word = `${id} ${name}`.toLowerCase().replace(/[^a-z0-9]/g, "");
  switch (body) {
    case "city": return l < 3 ? "city" : "compact";
    case "beetle": return id.startsWith("mini-") ? "mini" : electric || /fiat500/.test(word) ? "compact" : "beetle";
    case "bus": return electric && !/kombi/.test(word) ? "minivan" : "camper";
    case "hatch": return electric || l >= 4.15 ? "hatchnew" : "hatch";
    case "sedan": return l < 4.72 ? "sedan" : "sedanlong";
    case "fastback": return "sedan";
    case "wagon": return "wagon";
    case "suv": return electric ? "suvsleek" : l >= 4.62 ? "suvlarge" : l < 4.3 ? "suvsmall" : "suv";
    case "coupesuv": return electric || l >= 4.5 ? "suvsleek" : "suvsmall";
    case "boxy": return OFFROAD.test(word) ? "offroad" : "suvlarge";
    case "coupe": case "wedge": return "coupe";
    case "pickup": return l < 4.6 ? "pickupold" : "pickup";
    case "van": return l >= 5.3 ? "van" : l >= 5 ? "minivan" : "cargo";
    case "minivan": return "minivan";
  }
}

const words = (text: string) => ` ${text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const ALIASES: Record<string, string> = { Volkswagen: "vw", "Mercedes-Benz": "mercedes", "Land Rover": "landrover", Chevrolet: "chevy" };
/** The model Home Assistant's device speaks of ("Volkswagen", "ID.3 Pro"), when the list has it: the longest name wins. */
export function guessCar(...texts: Array<string | null | undefined>): CarModel | undefined {
  const text = words(texts.filter(Boolean).join(" "));
  const brands = CARS.filter(({ brand }) => brand && (text.includes(words(brand)) || (ALIASES[brand] && text.includes(words(ALIASES[brand])))));
  return brands.flatMap(({ models }) => models.flatMap((model) => model.name.split(" / ").filter((name) => text.includes(words(name))).map((name) => ({ model, size: name.length })))).sort((a, b) => b.size - a.size)[0]?.model;
}

/** The vehicle cards with a car chosen, of every screen, by key. */
export function carCards(layouts?: Record<string, { vehicles?: Record<string, HomeDeckVehicle> }>): Array<{ id: string; vehicle: HomeDeckVehicle }> {
  const cards = new Map<string, HomeDeckVehicle>();
  for (const layout of Object.values(layouts ?? {})) for (const [id, vehicle] of Object.entries(layout?.vehicles ?? {})) if (carOf(vehicle.car) && !cards.has(id)) cards.set(id, vehicle);
  return [...cards].map(([id, vehicle]) => ({ id, vehicle }));
}
export type CarCards = ReturnType<typeof carCards>;

/** What a car of the plan looks like: the one of its vehicle card, or its own; none when it stays as drawn. A car nobody
 * chose anything for takes the vehicle card in its place (`turn`: the first car, the second...). */
export function carLook({ c, m, v }: Pick<HomeDeckHousePiece, "c" | "m" | "v">, cards: CarCards, turn = 0): CarLook | undefined {
  const card = v ? cards.find((item) => item.id === v) : m === undefined ? cards[turn] : undefined;
  const model = carOf(card ? card.vehicle.car : m);
  if (!model) return undefined;
  return { shape: shapeOf(model), l: model.l, w: model.w, h: model.h, color: (card ? card.vehicle.color : c) ?? CAR_COLOR, ...(card ? { card: card.id } : {}) };
}
