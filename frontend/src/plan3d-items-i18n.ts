// Names of the larger library of the 3D house editor and of the curtain models, in the same form as
// plan3d-house-i18n.ts: each language is one list, in the order of these keys.

export const MORE_KEYS = `tall|lift|find|nothing|model
|c_slats|c_vertical|c_roller|c_zebra|c_roman|c_shutter|c_curtain|c_left|c_right|c_sheer
|g_sofas|g_living|g_kitchen|g_bedroom|g_kids|g_office|g_fun|g_bath|g_laundry|g_decor|g_outside|g_garage|g_other
|i_loveseat|i_chaise|i_usofa|i_chester|i_sofabed|i_wing|i_lounge|i_recliner|i_egg|i_rocker|i_beanbag|i_divan|i_bench
|i_roundcoffee|i_sidetable|i_console|i_sideboard|i_tvpanel|i_tvstand|i_projscreen|i_soundbar|i_speaker|i_tallshelf|i_wallshelf|i_cabinet|i_barcart|i_fireplace
|i_ovaltable|i_bartable|i_padchair|i_barchair|i_lcounter|i_cooktop|i_hood|i_oventower|i_pantry|i_widefridge|i_minibar|i_dishwasher|i_microwave|i_coffeemaker|i_waterer|i_bin
|i_canopy|i_lowbed|i_vanity|i_closet|i_slidedoors|i_trunk|i_floormirror|i_clothesrack
|i_loftbed|i_changing|i_toybox|i_kidtable|i_highchair|i_teepee|i_cubby|i_horse|i_slide
|i_cornerdesk|i_standdesk|i_dualdesk|i_gamerchair|i_laptop|i_monitor|i_pctower|i_printer|i_filecab|i_serverrack|i_whiteboard
|i_simracing|i_gamingdesk|i_arcade|i_pooltable|i_pingpong|i_foosball|i_treadmill|i_spinbike|i_elliptical|i_weightbench|i_dumbbells|i_punchbag|i_yogarug|i_piano|i_grandpiano|i_drums|i_guitar|i_aquarium|i_petbed|i_cattree
|i_bidet|i_doublesink|i_pedestal|i_cornershower|i_freetub|i_mirrorcab|i_towelrail|i_hamper
|i_dryer|i_washtower|i_ironing|i_dryrack|i_boiler|i_robot
|i_tallplant|i_palm|i_cactus|i_flowers|i_vase|i_books|i_tablelamp|i_arclamp|i_pendant|i_chandelier|i_picture|i_gallery|i_wallmirror|i_clock|i_sculpture|i_drape|i_divider|i_coatrack|i_longrug
|i_pine|i_bush|i_hedge|i_planter|i_parasol|i_lounger|i_hammock|i_swing|i_gardenbench|i_grill|i_barbecue|i_pool|i_hottub|i_firepit|i_trampoline|i_pergola|i_doghouse
|i_suv|i_motorbike|i_bicycle|i_charger|i_workbench
|i_acportable|i_fan|i_ceilingfan|i_radiator|i_spiral|i_column|i_roundcolumn|i_halfwall|i_railing|i_watertank`.replace(/\n/g, "").split("|");

export const MORE_TEXTS: Record<string, string> = {
  en: `Height|Height off the floor|Search|Nothing found|Style
|Horizontal blind|Vertical blind|Roller|Day and night roller|Roman|Roller shutter|Curtain, both sides|Curtain to the left|Curtain to the right|Sheer curtain
|Sofas and armchairs|Living|Kitchen and dining|Bedroom|Kids|Office|Leisure and fitness|Bathroom|Laundry|Decor|Garden|Garage|Structure and climate
|Two-seater sofa|Chaise sofa|U-shaped sofa|Chesterfield sofa|Sofa bed|Wing chair|Lounge chair with footrest|Recliner|Egg chair|Rocking chair|Bean bag|Chaise longue|Bench
|Round coffee table|Side table|Console table|Sideboard|TV panel|TV on a stand|Projector screen|Soundbar|Speaker|Tall bookcase|Wall shelf|Display cabinet|Bar cart|Fireplace
|Oval table|Bistro table|Upholstered chair|Bar stool with back|Corner counter|Cooktop|Range hood|Oven tower|Tall cabinet|Side-by-side fridge|Minibar|Dishwasher|Microwave|Coffee maker|Water dispenser|Bin
|Canopy bed|Platform bed|Vanity table|Open closet|Sliding-door wardrobe|Trunk|Floor mirror|Clothes rack
|Loft bed|Changing table|Toy box|Kids' table|High chair|Play tent|Toy shelf|Rocking horse|Slide
|Corner desk|Standing desk|Desk with two screens|Gaming chair|Laptop|Monitor|PC tower|Printer|Filing cabinet|Server rack|Whiteboard
|Racing simulator|Gaming desk|Arcade machine|Pool table|Ping-pong table|Foosball table|Treadmill|Exercise bike|Elliptical|Weight bench|Dumbbells|Punching bag|Yoga mat|Piano|Grand piano|Drum kit|Guitar|Aquarium|Pet bed|Cat tree
|Bidet|Double washbasin|Pedestal washbasin|Corner shower|Freestanding bathtub|Mirror cabinet|Towel rail|Laundry basket
|Dryer|Washer-dryer tower|Ironing board|Drying rack|Water heater|Robot vacuum
|Tall plant|Palm|Cactus|Flowers|Vase|Books|Table lamp|Arc lamp|Pendant lamp|Chandelier|Picture|Picture wall|Round mirror|Wall clock|Sculpture|Decorative curtain|Room divider|Coat rack|Runner rug
|Pine tree|Bush|Hedge|Planter|Table with parasol|Sun lounger|Hammock|Garden swing|Garden bench|Gas grill|Brick barbecue|Pool|Hot tub|Fire pit|Trampoline|Pergola|Doghouse
|SUV|Motorcycle|Bicycle|Car charger|Workbench
|Portable air conditioner|Fan|Ceiling fan|Radiator|Spiral staircase|Column|Round column|Half wall|Railing|Water tank`,
  pt: `Altura|Altura do chão|Buscar|Nada encontrado|Modelo
|Persiana horizontal|Persiana vertical|Rolô|Rolô double vision|Romana|Persiana de enrolar|Cortina dos dois lados|Cortina para a esquerda|Cortina para a direita|Cortina de voil
|Sofás e poltronas|Sala|Cozinha e jantar|Quarto|Infantil|Escritório|Lazer e esporte|Banheiro|Lavanderia|Decoração|Área externa|Garagem|Estrutura e clima
|Sofá de 2 lugares|Sofá com chaise|Sofá em U|Sofá Chesterfield|Sofá-cama|Poltrona com orelhas|Poltrona com apoio para os pés|Poltrona reclinável|Poltrona ovo|Cadeira de balanço|Puff gota|Divã|Banco
|Mesa de centro redonda|Mesa lateral|Aparador|Buffet|Painel de TV|TV em pedestal|Tela de projeção|Soundbar|Caixa de som|Estante alta|Prateleira|Cristaleira|Carrinho de bar|Lareira
|Mesa oval|Mesa bistrô|Cadeira estofada|Banqueta com encosto|Bancada em L|Cooktop|Coifa|Torre de fornos|Armário alto|Geladeira side by side|Frigobar|Lava-louças|Micro-ondas|Cafeteira|Bebedouro|Lixeira
|Cama com dossel|Cama baixa|Penteadeira|Closet aberto|Guarda-roupa de correr|Baú|Espelho de chão|Arara de roupas
|Cama alta|Trocador|Caixa de brinquedos|Mesinha infantil|Cadeirão|Cabana|Nichos para brinquedos|Cavalinho de balanço|Escorregador
|Mesa em L|Mesa para trabalhar em pé|Mesa com dois monitores|Cadeira gamer|Notebook|Monitor|Gabinete de PC|Impressora|Arquivo|Rack de servidor|Quadro branco
|Simulador de corrida|Mesa gamer|Fliperama|Mesa de sinuca|Mesa de pingue-pongue|Pebolim|Esteira|Bicicleta ergométrica|Elíptico|Banco de supino|Halteres|Saco de pancada|Tapete de ioga|Piano|Piano de cauda|Bateria|Violão|Aquário|Cama de pet|Arranhador de gato
|Bidê|Pia dupla|Lavatório de coluna|Box de canto|Banheira solta|Armário com espelho|Toalheiro|Cesto de roupa
|Secadora|Torre lava e seca|Tábua de passar|Varal de chão|Aquecedor de água|Robô aspirador
|Planta alta|Palmeira|Cacto|Flores|Vaso|Livros|Abajur|Luminária em arco|Pendente|Lustre|Quadro|Parede de quadros|Espelho redondo|Relógio de parede|Escultura|Cortina decorativa|Biombo|Cabideiro|Passadeira
|Pinheiro|Arbusto|Cerca viva|Jardineira|Mesa com guarda-sol|Espreguiçadeira|Rede|Balanço de jardim|Banco de jardim|Churrasqueira a gás|Churrasqueira de alvenaria|Piscina|Spa|Fogueira|Cama elástica|Pergolado|Casinha de cachorro
|SUV|Moto|Bicicleta|Carregador de carro|Bancada de oficina
|Ar-condicionado portátil|Ventilador|Ventilador de teto|Radiador|Escada caracol|Pilar|Pilar redondo|Meia parede|Guarda-corpo|Caixa d'água`,
  es: `Altura|Altura desde el suelo|Buscar|No se encontró nada|Modelo
|Persiana veneciana|Persiana vertical|Estor enrollable|Estor noche y día|Estor romano|Persiana enrollable|Cortina a ambos lados|Cortina a la izquierda|Cortina a la derecha|Visillo
|Sofás y sillones|Salón|Cocina y comedor|Dormitorio|Infantil|Oficina|Ocio y deporte|Baño|Lavandería|Decoración|Exterior|Garaje|Estructura y clima
|Sofá de 2 plazas|Sofá con chaise longue|Sofá en U|Sofá Chesterfield|Sofá cama|Sillón orejero|Sillón con reposapiés|Sillón reclinable|Sillón huevo|Mecedora|Puf pera|Diván|Banco
|Mesa de centro redonda|Mesa auxiliar|Consola|Aparador|Panel de TV|TV con pie|Pantalla de proyección|Barra de sonido|Altavoz|Librería alta|Estante|Vitrina|Carrito de bar|Chimenea
|Mesa ovalada|Mesa alta|Silla tapizada|Taburete con respaldo|Encimera en L|Placa de cocina|Campana|Torre de hornos|Armario alto|Nevera americana|Minibar|Lavavajillas|Microondas|Cafetera|Dispensador de agua|Cubo de basura
|Cama con dosel|Cama baja|Tocador|Vestidor abierto|Armario de puertas correderas|Baúl|Espejo de pie|Perchero de barra
|Cama alta|Cambiador|Caja de juguetes|Mesa infantil|Trona|Tienda de juegos|Estante para juguetes|Caballito balancín|Tobogán
|Escritorio en L|Escritorio de pie|Escritorio con dos monitores|Silla gamer|Portátil|Monitor|Torre de PC|Impresora|Archivador|Rack de servidores|Pizarra blanca
|Simulador de carreras|Escritorio gamer|Máquina arcade|Mesa de billar|Mesa de ping-pong|Futbolín|Cinta de correr|Bicicleta estática|Elíptica|Banco de pesas|Mancuernas|Saco de boxeo|Esterilla de yoga|Piano|Piano de cola|Batería|Guitarra|Acuario|Cama para mascota|Rascador para gatos
|Bidé|Lavabo doble|Lavabo de pedestal|Ducha de esquina|Bañera exenta|Armario con espejo|Toallero|Cesto de ropa
|Secadora|Torre de lavado y secado|Tabla de planchar|Tendedero|Calentador de agua|Robot aspirador
|Planta alta|Palmera|Cactus|Flores|Jarrón|Libros|Lámpara de mesa|Lámpara de arco|Lámpara colgante|Araña de techo|Cuadro|Pared de cuadros|Espejo redondo|Reloj de pared|Escultura|Cortina decorativa|Biombo|Perchero|Alfombra de pasillo
|Pino|Arbusto|Seto|Jardinera|Mesa con sombrilla|Tumbona|Hamaca|Balancín de jardín|Banco de jardín|Barbacoa de gas|Barbacoa de obra|Piscina|Jacuzzi|Brasero|Cama elástica|Pérgola|Caseta de perro
|SUV|Moto|Bicicleta|Cargador de coche|Banco de trabajo
|Aire acondicionado portátil|Ventilador|Ventilador de techo|Radiador|Escalera de caracol|Columna|Columna redonda|Media pared|Barandilla|Depósito de agua`,
  de: `Höhe|Höhe über dem Boden|Suchen|Nichts gefunden|Modell
|Jalousie|Lamellenvorhang|Rollo|Doppelrollo|Raffrollo|Rollladen|Vorhang, beidseitig|Vorhang nach links|Vorhang nach rechts|Gardine
|Sofas und Sessel|Wohnen|Küche und Essen|Schlafen|Kinder|Büro|Freizeit und Sport|Bad|Waschküche|Deko|Garten|Garage|Bau und Klima
|Zweisitzer|Sofa mit Récamiere|Sofa in U-Form|Chesterfield-Sofa|Schlafsofa|Ohrensessel|Loungesessel mit Hocker|Relaxsessel|Eiersessel|Schaukelstuhl|Sitzsack|Chaiselongue|Bank
|Runder Couchtisch|Beistelltisch|Konsolentisch|Sideboard|TV-Wand|TV auf Ständer|Leinwand|Soundbar|Lautsprecher|Hohes Regal|Wandregal|Vitrine|Barwagen|Kamin
|Ovaler Tisch|Stehtisch|Polsterstuhl|Barhocker mit Lehne|Küchenzeile in L-Form|Kochfeld|Dunstabzug|Backofenschrank|Hochschrank|Side-by-Side-Kühlschrank|Minibar|Geschirrspüler|Mikrowelle|Kaffeemaschine|Wasserspender|Mülleimer
|Himmelbett|Plattformbett|Schminktisch|Offener Kleiderschrank|Schwebetürenschrank|Truhe|Standspiegel|Kleiderstange
|Hochbett|Wickelkommode|Spielzeugkiste|Kindertisch|Hochstuhl|Spielzelt|Spielzeugregal|Schaukelpferd|Rutsche
|Eckschreibtisch|Stehschreibtisch|Schreibtisch mit zwei Monitoren|Gaming-Stuhl|Laptop|Monitor|PC-Gehäuse|Drucker|Aktenschrank|Serverschrank|Whiteboard
|Rennsimulator|Gaming-Tisch|Arcade-Automat|Billardtisch|Tischtennisplatte|Tischkicker|Laufband|Heimtrainer|Crosstrainer|Hantelbank|Hanteln|Boxsack|Yogamatte|Klavier|Flügel|Schlagzeug|Gitarre|Aquarium|Haustierbett|Kratzbaum
|Bidet|Doppelwaschtisch|Standwaschbecken|Eckdusche|Freistehende Badewanne|Spiegelschrank|Handtuchheizkörper|Wäschekorb
|Trockner|Wasch-Trocken-Säule|Bügelbrett|Wäscheständer|Warmwasserbereiter|Saugroboter
|Hohe Pflanze|Palme|Kaktus|Blumen|Vase|Bücher|Tischlampe|Bogenlampe|Pendelleuchte|Kronleuchter|Bild|Bilderwand|Runder Spiegel|Wanduhr|Skulptur|Dekovorhang|Paravent|Garderobenständer|Läufer
|Nadelbaum|Busch|Hecke|Pflanzkasten|Tisch mit Sonnenschirm|Sonnenliege|Hängematte|Hollywoodschaukel|Gartenbank|Gasgrill|Gemauerter Grill|Pool|Whirlpool|Feuerschale|Trampolin|Pergola|Hundehütte
|SUV|Motorrad|Fahrrad|Wallbox|Werkbank
|Mobiles Klimagerät|Ventilator|Deckenventilator|Heizkörper|Wendeltreppe|Säule|Runde Säule|Halbhohe Wand|Geländer|Wassertank`,
  pl: `Wysokość|Wysokość nad podłogą|Szukaj|Nic nie znaleziono|Model
|Żaluzja pozioma|Żaluzja pionowa|Roleta|Roleta dzień i noc|Roleta rzymska|Roleta zewnętrzna|Zasłona na dwie strony|Zasłona w lewo|Zasłona w prawo|Firana
|Sofy i fotele|Salon|Kuchnia i jadalnia|Sypialnia|Dzieci|Biuro|Rozrywka i sport|Łazienka|Pralnia|Dekoracje|Ogród|Garaż|Konstrukcja i klimat
|Sofa dwuosobowa|Sofa z szezlongiem|Sofa w kształcie U|Sofa Chesterfield|Sofa rozkładana|Fotel uszak|Fotel z podnóżkiem|Fotel rozkładany|Fotel jajo|Fotel bujany|Worek do siedzenia|Szezlong|Ławka
|Okrągły stolik|Stolik boczny|Konsola|Kredens|Panel TV|TV na stojaku|Ekran projekcyjny|Soundbar|Głośnik|Wysoki regał|Półka ścienna|Witryna|Barek na kółkach|Kominek
|Stół owalny|Stolik barowy|Krzesło tapicerowane|Hoker z oparciem|Blat narożny|Płyta grzewcza|Okap|Słupek z piekarnikiem|Wysoka szafka|Lodówka side by side|Minibar|Zmywarka|Mikrofalówka|Ekspres do kawy|Dystrybutor wody|Kosz na śmieci
|Łóżko z baldachimem|Niskie łóżko|Toaletka|Otwarta garderoba|Szafa przesuwna|Kufer|Lustro stojące|Wieszak na ubrania
|Łóżko na antresoli|Przewijak|Skrzynia na zabawki|Stolik dziecięcy|Krzesełko do karmienia|Namiot do zabawy|Regał na zabawki|Koń na biegunach|Zjeżdżalnia
|Biurko narożne|Biurko do pracy na stojąco|Biurko z dwoma monitorami|Fotel gamingowy|Laptop|Monitor|Komputer stacjonarny|Drukarka|Szafka na dokumenty|Szafa serwerowa|Biała tablica
|Symulator wyścigów|Biurko gamingowe|Automat do gier|Stół bilardowy|Stół do ping-ponga|Piłkarzyki|Bieżnia|Rower treningowy|Orbitrek|Ławka do ćwiczeń|Hantle|Worek bokserski|Mata do jogi|Pianino|Fortepian|Perkusja|Gitara|Akwarium|Legowisko|Drapak dla kota
|Bidet|Podwójna umywalka|Umywalka na postumencie|Prysznic narożny|Wanna wolnostojąca|Szafka z lustrem|Grzejnik na ręczniki|Kosz na pranie
|Suszarka|Pralka z suszarką|Deska do prasowania|Suszarka na pranie|Podgrzewacz wody|Robot odkurzający
|Wysoka roślina|Palma|Kaktus|Kwiaty|Wazon|Książki|Lampa stołowa|Lampa łukowa|Lampa wisząca|Żyrandol|Obraz|Galeria obrazów|Okrągłe lustro|Zegar ścienny|Rzeźba|Zasłona dekoracyjna|Parawan|Wieszak stojący|Chodnik
|Sosna|Krzew|Żywopłot|Donica|Stół z parasolem|Leżak|Hamak|Huśtawka ogrodowa|Ławka ogrodowa|Grill gazowy|Grill murowany|Basen|Jacuzzi|Palenisko|Trampolina|Pergola|Buda dla psa
|SUV|Motocykl|Rower|Ładowarka samochodowa|Stół warsztatowy
|Klimatyzator przenośny|Wentylator|Wentylator sufitowy|Grzejnik|Schody kręcone|Filar|Okrągły filar|Ścianka niska|Balustrada|Zbiornik na wodę`,
  fr: `Hauteur|Hauteur par rapport au sol|Rechercher|Aucun résultat|Modèle
|Store vénitien|Store à lamelles verticales|Store enrouleur|Store jour et nuit|Store bateau|Volet roulant|Rideau des deux côtés|Rideau vers la gauche|Rideau vers la droite|Voilage
|Canapés et fauteuils|Salon|Cuisine et repas|Chambre|Enfants|Bureau|Loisirs et sport|Salle de bain|Buanderie|Décoration|Extérieur|Garage|Structure et climat
|Canapé 2 places|Canapé avec méridienne|Canapé en U|Canapé Chesterfield|Canapé-lit|Fauteuil à oreilles|Fauteuil avec repose-pieds|Fauteuil inclinable|Fauteuil œuf|Fauteuil à bascule|Pouf poire|Méridienne|Banc
|Table basse ronde|Bout de canapé|Console|Buffet|Panneau TV|TV sur pied|Écran de projection|Barre de son|Enceinte|Grande bibliothèque|Étagère murale|Vitrine|Desserte de bar|Cheminée
|Table ovale|Table haute|Chaise rembourrée|Tabouret avec dossier|Plan de travail en L|Plaque de cuisson|Hotte|Colonne de fours|Armoire haute|Réfrigérateur américain|Minibar|Lave-vaisselle|Micro-ondes|Cafetière|Fontaine à eau|Poubelle
|Lit à baldaquin|Lit bas|Coiffeuse|Dressing ouvert|Armoire à portes coulissantes|Malle|Miroir sur pied|Portant à vêtements
|Lit mezzanine|Table à langer|Coffre à jouets|Table pour enfants|Chaise haute|Tente de jeu|Étagère à jouets|Cheval à bascule|Toboggan
|Bureau d'angle|Bureau assis-debout|Bureau à deux écrans|Fauteuil gamer|Ordinateur portable|Écran|Tour de PC|Imprimante|Classeur|Baie serveur|Tableau blanc
|Simulateur de course|Bureau gamer|Borne d'arcade|Billard|Table de ping-pong|Baby-foot|Tapis de course|Vélo d'appartement|Vélo elliptique|Banc de musculation|Haltères|Sac de frappe|Tapis de yoga|Piano|Piano à queue|Batterie|Guitare|Aquarium|Panier pour animal|Arbre à chat
|Bidet|Double vasque|Lavabo sur colonne|Douche d'angle|Baignoire îlot|Armoire à miroir|Sèche-serviettes|Panier à linge
|Sèche-linge|Colonne lavage-séchage|Planche à repasser|Séchoir à linge|Chauffe-eau|Robot aspirateur
|Grande plante|Palmier|Cactus|Fleurs|Vase|Livres|Lampe de table|Lampe arc|Suspension|Lustre|Tableau|Mur de cadres|Miroir rond|Horloge murale|Sculpture|Rideau décoratif|Paravent|Portemanteau|Tapis de couloir
|Sapin|Buisson|Haie|Jardinière|Table avec parasol|Chaise longue de jardin|Hamac|Balancelle|Banc de jardin|Barbecue à gaz|Barbecue en dur|Piscine|Spa|Brasero|Trampoline|Pergola|Niche
|SUV|Moto|Vélo|Borne de recharge|Établi
|Climatiseur mobile|Ventilateur|Ventilateur de plafond|Radiateur|Escalier en colimaçon|Pilier|Colonne ronde|Muret|Garde-corps|Réservoir d'eau`,
  it: `Altezza|Altezza da terra|Cerca|Nessun risultato|Modello
|Veneziana|Tenda a bande verticali|Tenda a rullo|Rullo giorno e notte|Tenda a pacchetto|Tapparella|Tenda ai due lati|Tenda a sinistra|Tenda a destra|Tenda leggera
|Divani e poltrone|Soggiorno|Cucina e pranzo|Camera|Bambini|Ufficio|Svago e sport|Bagno|Lavanderia|Decorazione|Esterno|Garage|Struttura e clima
|Divano a 2 posti|Divano con chaise longue|Divano a U|Divano Chesterfield|Divano letto|Poltrona bergère|Poltrona con poggiapiedi|Poltrona reclinabile|Poltrona uovo|Sedia a dondolo|Pouf a sacco|Chaise longue|Panca
|Tavolino rotondo|Tavolino laterale|Consolle|Credenza|Pannello TV|TV su piedistallo|Telo per proiettore|Soundbar|Cassa acustica|Libreria alta|Mensola|Vetrina|Carrello bar|Camino
|Tavolo ovale|Tavolo alto|Sedia imbottita|Sgabello con schienale|Piano ad angolo|Piano cottura|Cappa|Colonna forno|Mobile alto|Frigorifero side by side|Minibar|Lavastoviglie|Microonde|Macchina da caffè|Distributore d'acqua|Pattumiera
|Letto a baldacchino|Letto basso|Toeletta|Cabina armadio|Armadio scorrevole|Baule|Specchio da terra|Stender
|Letto a soppalco|Fasciatoio|Cesta dei giochi|Tavolino per bambini|Seggiolone|Tenda da gioco|Scaffale per giochi|Cavallo a dondolo|Scivolo
|Scrivania ad angolo|Scrivania in piedi|Scrivania con due monitor|Sedia gaming|Portatile|Monitor|PC fisso|Stampante|Schedario|Armadio server|Lavagna bianca
|Simulatore di guida|Scrivania gaming|Cabinato arcade|Tavolo da biliardo|Tavolo da ping pong|Calcio balilla|Tapis roulant|Cyclette|Ellittica|Panca per pesi|Manubri|Sacco da boxe|Tappetino yoga|Pianoforte|Pianoforte a coda|Batteria|Chitarra|Acquario|Cuccia|Tiragraffi
|Bidet|Doppio lavabo|Lavabo a colonna|Doccia ad angolo|Vasca freestanding|Armadietto a specchio|Scaldasalviette|Cesto della biancheria
|Asciugatrice|Colonna lavasciuga|Asse da stiro|Stendino|Scaldabagno|Robot aspirapolvere
|Pianta alta|Palma|Cactus|Fiori|Vaso|Libri|Lampada da tavolo|Lampada ad arco|Lampada a sospensione|Lampadario|Quadro|Parete di quadri|Specchio rotondo|Orologio da parete|Scultura|Tenda decorativa|Paravento|Appendiabiti|Passatoia
|Pino|Cespuglio|Siepe|Fioriera|Tavolo con ombrellone|Lettino|Amaca|Dondolo da giardino|Panchina|Barbecue a gas|Barbecue in muratura|Piscina|Vasca idromassaggio|Braciere|Tappeto elastico|Pergola|Cuccia da esterno
|SUV|Moto|Bicicletta|Colonnina di ricarica|Banco da lavoro
|Condizionatore portatile|Ventilatore|Ventilatore da soffitto|Termosifone|Scala a chiocciola|Pilastro|Colonna rotonda|Muretto|Ringhiera|Serbatoio d'acqua`,
  nl: `Hoogte|Hoogte boven de vloer|Zoeken|Niets gevonden|Model
|Jaloezie|Verticale lamellen|Rolgordijn|Duo-rolgordijn|Vouwgordijn|Rolluik|Gordijn aan beide kanten|Gordijn naar links|Gordijn naar rechts|Vitrage
|Banken en fauteuils|Woonkamer|Keuken en eten|Slaapkamer|Kinderen|Kantoor|Vrije tijd en sport|Badkamer|Wasruimte|Decoratie|Tuin|Garage|Bouw en klimaat
|Tweezitsbank|Bank met chaise longue|U-bank|Chesterfield-bank|Slaapbank|Oorfauteuil|Loungestoel met voetenbank|Relaxfauteuil|Eistoel|Schommelstoel|Zitzak|Chaise longue|Zitbankje
|Ronde salontafel|Bijzettafel|Wandtafel|Dressoir|Tv-wand|Tv op standaard|Projectiescherm|Soundbar|Luidspreker|Hoge boekenkast|Wandplank|Vitrinekast|Barwagen|Open haard
|Ovale tafel|Statafel|Gestoffeerde stoel|Barkruk met rug|Hoekaanrecht|Kookplaat|Afzuigkap|Ovenkast|Hoge kast|Amerikaanse koelkast|Minibar|Vaatwasser|Magnetron|Koffiezetapparaat|Waterdispenser|Prullenbak
|Hemelbed|Laag bed|Kaptafel|Open kledingkast|Schuifdeurkast|Hutkoffer|Staande spiegel|Kledingrek
|Hoogslaper|Commode met aankleedkussen|Speelgoedkist|Kindertafel|Kinderstoel|Speeltent|Speelgoedkast|Hobbelpaard|Glijbaan
|Hoekbureau|Zit-stabureau|Bureau met twee schermen|Gamestoel|Laptop|Monitor|Pc-kast|Printer|Archiefkast|Serverkast|Whiteboard
|Racesimulator|Gamebureau|Arcadekast|Pooltafel|Tafeltennistafel|Voetbaltafel|Loopband|Hometrainer|Crosstrainer|Halterbank|Dumbbells|Bokszak|Yogamat|Piano|Vleugel|Drumstel|Gitaar|Aquarium|Huisdiermand|Krabpaal
|Bidet|Dubbele wastafel|Wastafel op zuil|Hoekdouche|Vrijstaand bad|Spiegelkast|Handdoekradiator|Wasmand
|Droger|Was-droogtoren|Strijkplank|Droogrek|Boiler|Robotstofzuiger
|Hoge plant|Palm|Cactus|Bloemen|Vaas|Boeken|Tafellamp|Booglamp|Hanglamp|Kroonluchter|Schilderij|Fotowand|Ronde spiegel|Wandklok|Beeld|Decoratief gordijn|Kamerscherm|Kapstok|Loper
|Den|Struik|Haag|Plantenbak|Tafel met parasol|Ligbed|Hangmat|Schommelbank|Tuinbank|Gasbarbecue|Gemetselde barbecue|Zwembad|Jacuzzi|Vuurplaats|Trampoline|Pergola|Hondenhok
|SUV|Motor|Fiets|Laadpaal|Werkbank
|Mobiele airco|Ventilator|Plafondventilator|Radiator|Wenteltrap|Pilaar|Ronde pilaar|Halve muur|Balustrade|Watertank`,
  sv: `Höjd|Höjd över golvet|Sök|Inget hittades|Modell
|Persienn|Lamellgardin|Rullgardin|Dag och natt-gardin|Hissgardin|Rulljalusi|Gardin åt båda håll|Gardin åt vänster|Gardin åt höger|Tunn gardin
|Soffor och fåtöljer|Vardagsrum|Kök och matplats|Sovrum|Barn|Kontor|Fritid och träning|Badrum|Tvättstuga|Inredning|Trädgård|Garage|Konstruktion och klimat
|Tvåsitssoffa|Soffa med schäslong|U-soffa|Chesterfieldsoffa|Bäddsoffa|Öronlappsfåtölj|Loungefåtölj med fotpall|Reclinerfåtölj|Äggfåtölj|Gungstol|Sittsäck|Schäslong|Bänk
|Runt soffbord|Sidobord|Avlastningsbord|Skänk|Tv-panel|Tv på stativ|Projektorduk|Soundbar|Högtalare|Hög bokhylla|Vägghylla|Vitrinskåp|Barvagn|Öppen spis
|Ovalt bord|Barbord|Stoppad stol|Barstol med ryggstöd|Bänkskiva i L|Häll|Köksfläkt|Ugnsskåp|Högskåp|Side by side-kylskåp|Minibar|Diskmaskin|Mikrovågsugn|Kaffebryggare|Vattenautomat|Soptunna
|Himmelssäng|Låg säng|Sminkbord|Öppen garderob|Skjutdörrsgarderob|Kista|Golvspegel|Klädställning
|Loftsäng|Skötbord|Leksakslåda|Barnbord|Barnmatstol|Lektält|Leksakshylla|Gunghäst|Rutschkana
|Hörnskrivbord|Höj- och sänkbart skrivbord|Skrivbord med två skärmar|Gamingstol|Bärbar dator|Skärm|Stationär dator|Skrivare|Arkivskåp|Serverskåp|Whiteboard
|Racingsimulator|Gamingbord|Arkadspel|Biljardbord|Pingisbord|Fotbollsspel|Löpband|Motionscykel|Crosstrainer|Träningsbänk|Hantlar|Boxningssäck|Yogamatta|Piano|Flygel|Trumset|Gitarr|Akvarium|Djurbädd|Klösträd
|Bidé|Dubbelt handfat|Handfat på pelare|Hörndusch|Fristående badkar|Spegelskåp|Handdukstork|Tvättkorg
|Torktumlare|Tvättpelare|Strykbräda|Torkställning|Varmvattenberedare|Robotdammsugare
|Hög växt|Palm|Kaktus|Blommor|Vas|Böcker|Bordslampa|Båglampa|Taklampa|Ljuskrona|Tavla|Tavelvägg|Rund spegel|Väggklocka|Skulptur|Dekorativ gardin|Rumsavdelare|Klädhängare|Gångmatta
|Gran|Buske|Häck|Blomlåda|Bord med parasoll|Solsäng|Hängmatta|Hammock|Trädgårdsbänk|Gasolgrill|Murad grill|Pool|Spabad|Eldstad|Studsmatta|Pergola|Hundkoja
|SUV|Motorcykel|Cykel|Billaddare|Arbetsbänk
|Portabel luftkonditionering|Fläkt|Takfläkt|Element|Spiraltrappa|Pelare|Rund pelare|Halvvägg|Räcke|Vattentank`,
  tr: `Yükseklik|Yerden yükseklik|Ara|Sonuç yok|Model
|Jaluzi|Dikey perde|Stor perde|Zebra perde|Katlamalı perde|Panjur|İki yana açılan perde|Sola açılan perde|Sağa açılan perde|Tül perde
|Koltuklar|Salon|Mutfak ve yemek|Yatak odası|Çocuk|Ofis|Eğlence ve spor|Banyo|Çamaşır|Dekorasyon|Bahçe|Garaj|Yapı ve iklim
|İkili koltuk|Şezlonglu koltuk|U koltuk|Chester koltuk|Yataklı koltuk|Kulaklı berjer|Ayak uzatmalı berjer|Yatar koltuk|Yumurta koltuk|Sallanan sandalye|Armut koltuk|Divan|Bank
|Yuvarlak sehpa|Yan sehpa|Dresuar|Büfe|TV paneli|Ayaklı TV|Projeksiyon perdesi|Soundbar|Hoparlör|Yüksek kitaplık|Duvar rafı|Vitrin|Bar arabası|Şömine
|Oval masa|Bistro masa|Döşemeli sandalye|Arkalıklı bar taburesi|L tezgâh|Set üstü ocak|Davlumbaz|Fırın dolabı|Boy dolabı|Gardırop tipi buzdolabı|Minibar|Bulaşık makinesi|Mikrodalga|Kahve makinesi|Su sebili|Çöp kutusu
|Cibinlikli yatak|Alçak yatak|Makyaj masası|Açık giysi dolabı|Sürgülü gardırop|Sandık|Boy aynası|Askılı ray
|Yüksek çocuk yatağı|Alt değiştirme masası|Oyuncak kutusu|Çocuk masası|Mama sandalyesi|Oyun çadırı|Oyuncak rafı|Sallanan at|Kaydırak
|Köşe masa|Ayakta çalışma masası|İki monitörlü masa|Oyuncu koltuğu|Dizüstü bilgisayar|Monitör|Bilgisayar kasası|Yazıcı|Dosya dolabı|Sunucu kabini|Beyaz tahta
|Yarış simülatörü|Oyuncu masası|Atari makinesi|Bilardo masası|Masa tenisi|Langırt|Koşu bandı|Kondisyon bisikleti|Eliptik|Ağırlık sehpası|Dambıllar|Kum torbası|Yoga matı|Piyano|Kuyruklu piyano|Bateri|Gitar|Akvaryum|Evcil hayvan yatağı|Kedi tırmalama ağacı
|Bide|Çift lavabo|Ayaklı lavabo|Köşe duş|Ayaklı küvet|Aynalı dolap|Havlupan|Kirli sepeti
|Kurutma makinesi|Çamaşır kulesi|Ütü masası|Çamaşırlık|Kombi|Robot süpürge
|Uzun bitki|Palmiye|Kaktüs|Çiçekler|Vazo|Kitaplar|Masa lambası|Kavisli lambader|Sarkıt lamba|Avize|Tablo|Tablo duvarı|Yuvarlak ayna|Duvar saati|Heykel|Dekoratif perde|Paravan|Portmanto|Yolluk
|Çam|Çalı|Çit bitkisi|Saksılık|Şemsiyeli masa|Şezlong|Hamak|Bahçe salıncağı|Bahçe bankı|Gazlı mangal|Taş barbekü|Havuz|Jakuzi|Ateş çukuru|Trambolin|Pergola|Köpek kulübesi
|SUV|Motosiklet|Bisiklet|Araç şarj istasyonu|Çalışma tezgâhı
|Portatif klima|Vantilatör|Tavan vantilatörü|Radyatör|Döner merdiven|Kolon|Yuvarlak kolon|Yarım duvar|Korkuluk|Su deposu`,
};
