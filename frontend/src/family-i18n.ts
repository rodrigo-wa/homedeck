// Texts of the family cards (points, tasks and calendar), in every language of the panel; English fills any gap.

const en = {
  points: "points", goal: "Goal {n}", goalReached: "Goal reached!", level: "Level {n}", toGo: "{n} to go",
  add: "Add", remove: "Take away", reset: "Start over",
  tasksDone: "{done} of {total} done", allDone: "All done!", allDoneSub: "Great job, everything is checked off.", nothingToDo: "Nothing on the list",
  addTask: "Add a task", newTask: "New task…", completed: "Done ({n})", clearDone: "Clear done", pointsEach: "+{n} each",
  today: "Today", tomorrow: "Tomorrow", now: "Now", allDay: "All day", noEvents: "Nothing planned", inTime: "in {t}", untilTime: "until {t}",
  less: "Less", more: "More", optStyle: "Show as", optStyleHint: "A number has just its value, with − and +; points have stars and a goal.", styleNumber: "Number", stylePoints: "Points",
  optGoal: "Points goal", optGoalHint: "Stars light up on the way and the card celebrates when it gets there. Empty: milestones at 10, 25, 50 and 100.",
  optTaskPoints: "Points for tasks", optTaskPointsHint: "Each task checked off here adds points to this counter (and unchecking takes them back).",
  optTaskPointsNone: "No points", optTaskPointsEach: "Points per task",
  optDays: "Days shown", optDaysHint: "How far ahead the card looks for events.",
};

export type FamilyKey = keyof typeof en;
type Texts = Partial<Record<FamilyKey, string>>;

const pt: Texts = {
  points: "pontos", goal: "Meta {n}", goalReached: "Meta alcançada!", level: "Nível {n}", toGo: "faltam {n}",
  add: "Adicionar", remove: "Tirar", reset: "Recomeçar",
  tasksDone: "{done} de {total} feitas", allDone: "Tudo feito!", allDoneSub: "Muito bem, tudo concluído.", nothingToDo: "Nada na lista",
  addTask: "Adicionar tarefa", newTask: "Nova tarefa…", completed: "Feitas ({n})", clearDone: "Limpar feitas", pointsEach: "+{n} cada",
  today: "Hoje", tomorrow: "Amanhã", now: "Agora", allDay: "Dia todo", noEvents: "Nada marcado", inTime: "em {t}", untilTime: "até {t}",
  less: "Menos", more: "Mais", optStyle: "Mostrar como", optStyleHint: "Número tem só o valor, com − e +; pontos têm estrelas e meta.", styleNumber: "Número", stylePoints: "Pontos",
  optGoal: "Meta de pontos", optGoalHint: "Estrelas acendem pelo caminho e o card comemora ao chegar. Vazio: marcos em 10, 25, 50 e 100.",
  optTaskPoints: "Pontos pelas tarefas", optTaskPointsHint: "Cada tarefa marcada aqui soma pontos neste contador (e desmarcar tira).",
  optTaskPointsNone: "Sem pontos", optTaskPointsEach: "Pontos por tarefa",
  optDays: "Dias mostrados", optDaysHint: "Até quantos dias à frente o card procura eventos.",
};

const es: Texts = {
  points: "puntos", goal: "Meta {n}", goalReached: "¡Meta alcanzada!", level: "Nivel {n}", toGo: "faltan {n}",
  add: "Sumar", remove: "Quitar", reset: "Empezar de nuevo",
  tasksDone: "{done} de {total} hechas", allDone: "¡Todo hecho!", allDoneSub: "Muy bien, todo terminado.", nothingToDo: "Nada en la lista",
  addTask: "Añadir tarea", newTask: "Nueva tarea…", completed: "Hechas ({n})", clearDone: "Borrar hechas", pointsEach: "+{n} cada una",
  today: "Hoy", tomorrow: "Mañana", now: "Ahora", allDay: "Todo el día", noEvents: "Nada previsto", inTime: "en {t}", untilTime: "hasta {t}",
  less: "Menos", more: "Más", optStyle: "Mostrar como", optStyleHint: "Número tiene solo el valor, con − y +; puntos tienen estrellas y meta.", styleNumber: "Número", stylePoints: "Puntos",
  optGoal: "Meta de puntos", optGoalHint: "Las estrellas se encienden por el camino y la tarjeta celebra al llegar. Vacío: hitos en 10, 25, 50 y 100.",
  optTaskPoints: "Puntos por tareas", optTaskPointsHint: "Cada tarea marcada aquí suma puntos a este contador (y desmarcarla los quita).",
  optTaskPointsNone: "Sin puntos", optTaskPointsEach: "Puntos por tarea",
  optDays: "Días mostrados", optDaysHint: "Hasta cuántos días adelante busca eventos la tarjeta.",
};

const de: Texts = {
  points: "Punkte", goal: "Ziel {n}", goalReached: "Ziel erreicht!", level: "Stufe {n}", toGo: "noch {n}",
  add: "Hinzufügen", remove: "Abziehen", reset: "Neu starten",
  tasksDone: "{done} von {total} erledigt", allDone: "Alles erledigt!", allDoneSub: "Super, alles abgehakt.", nothingToDo: "Nichts auf der Liste",
  addTask: "Aufgabe hinzufügen", newTask: "Neue Aufgabe…", completed: "Erledigt ({n})", clearDone: "Erledigte löschen", pointsEach: "+{n} je",
  today: "Heute", tomorrow: "Morgen", now: "Jetzt", allDay: "Ganztägig", noEvents: "Nichts geplant", inTime: "in {t}", untilTime: "bis {t}",
  less: "Weniger", more: "Mehr", optStyle: "Anzeigen als", optStyleHint: "Zahl zeigt nur den Wert mit − und +; Punkte haben Sterne und ein Ziel.", styleNumber: "Zahl", stylePoints: "Punkte",
  optGoal: "Punkteziel", optGoalHint: "Unterwegs leuchten Sterne auf und die Karte feiert, wenn es erreicht ist. Leer: Meilensteine bei 10, 25, 50 und 100.",
  optTaskPoints: "Punkte für Aufgaben", optTaskPointsHint: "Jede hier abgehakte Aufgabe bringt Punkte auf diesen Zähler (und Abhaken rückgängig zieht sie ab).",
  optTaskPointsNone: "Keine Punkte", optTaskPointsEach: "Punkte pro Aufgabe",
  optDays: "Angezeigte Tage", optDaysHint: "Wie weit im Voraus die Karte nach Terminen sucht.",
};

const pl: Texts = {
  points: "punkty", goal: "Cel {n}", goalReached: "Cel osiągnięty!", level: "Poziom {n}", toGo: "jeszcze {n}",
  add: "Dodaj", remove: "Odejmij", reset: "Od nowa",
  tasksDone: "{done} z {total} zrobione", allDone: "Wszystko zrobione!", allDoneSub: "Brawo, wszystko odhaczone.", nothingToDo: "Lista jest pusta",
  addTask: "Dodaj zadanie", newTask: "Nowe zadanie…", completed: "Zrobione ({n})", clearDone: "Usuń zrobione", pointsEach: "+{n} za każde",
  today: "Dziś", tomorrow: "Jutro", now: "Teraz", allDay: "Cały dzień", noEvents: "Nic zaplanowanego", inTime: "za {t}", untilTime: "do {t}",
  less: "Mniej", more: "Więcej", optStyle: "Pokaż jako", optStyleHint: "Liczba to sama wartość z − i +; punkty mają gwiazdki i cel.", styleNumber: "Liczba", stylePoints: "Punkty",
  optGoal: "Cel punktowy", optGoalHint: "Po drodze zapalają się gwiazdki, a karta świętuje na mecie. Puste: kamienie milowe 10, 25, 50 i 100.",
  optTaskPoints: "Punkty za zadania", optTaskPointsHint: "Każde zadanie odhaczone tutaj dodaje punkty do tego licznika (a odznaczenie je odejmuje).",
  optTaskPointsNone: "Bez punktów", optTaskPointsEach: "Punkty za zadanie",
  optDays: "Pokazane dni", optDaysHint: "Na ile dni do przodu karta szuka wydarzeń.",
};

const fr: Texts = {
  points: "points", goal: "Objectif {n}", goalReached: "Objectif atteint !", level: "Niveau {n}", toGo: "encore {n}",
  add: "Ajouter", remove: "Retirer", reset: "Recommencer",
  tasksDone: "{done} sur {total} faites", allDone: "Tout est fait !", allDoneSub: "Bravo, tout est coché.", nothingToDo: "Rien dans la liste",
  addTask: "Ajouter une tâche", newTask: "Nouvelle tâche…", completed: "Faites ({n})", clearDone: "Effacer les faites", pointsEach: "+{n} chacune",
  today: "Aujourd'hui", tomorrow: "Demain", now: "Maintenant", allDay: "Toute la journée", noEvents: "Rien de prévu", inTime: "dans {t}", untilTime: "jusqu'à {t}",
  less: "Moins", more: "Plus", optStyle: "Afficher comme", optStyleHint: "Nombre montre seulement la valeur, avec − et + ; points a des étoiles et un objectif.", styleNumber: "Nombre", stylePoints: "Points",
  optGoal: "Objectif de points", optGoalHint: "Des étoiles s'allument en chemin et la carte fête l'arrivée. Vide : étapes à 10, 25, 50 et 100.",
  optTaskPoints: "Points des tâches", optTaskPointsHint: "Chaque tâche cochée ici ajoute des points à ce compteur (et la décocher les retire).",
  optTaskPointsNone: "Pas de points", optTaskPointsEach: "Points par tâche",
  optDays: "Jours affichés", optDaysHint: "Jusqu'à combien de jours la carte cherche des événements.",
};

const it: Texts = {
  points: "punti", goal: "Obiettivo {n}", goalReached: "Obiettivo raggiunto!", level: "Livello {n}", toGo: "ne mancano {n}",
  add: "Aggiungi", remove: "Togli", reset: "Ricomincia",
  tasksDone: "{done} su {total} fatte", allDone: "Tutto fatto!", allDoneSub: "Bravissimo, tutto completato.", nothingToDo: "Niente in lista",
  addTask: "Aggiungi attività", newTask: "Nuova attività…", completed: "Fatte ({n})", clearDone: "Cancella fatte", pointsEach: "+{n} ciascuna",
  today: "Oggi", tomorrow: "Domani", now: "Ora", allDay: "Tutto il giorno", noEvents: "Niente in programma", inTime: "tra {t}", untilTime: "fino alle {t}",
  less: "Meno", more: "Più", optStyle: "Mostra come", optStyleHint: "Numero ha solo il valore, con − e +; punti ha stelle e un obiettivo.", styleNumber: "Numero", stylePoints: "Punti",
  optGoal: "Obiettivo punti", optGoalHint: "Le stelle si accendono lungo la strada e la card festeggia all'arrivo. Vuoto: traguardi a 10, 25, 50 e 100.",
  optTaskPoints: "Punti per le attività", optTaskPointsHint: "Ogni attività spuntata qui aggiunge punti a questo contatore (e toglierla li toglie).",
  optTaskPointsNone: "Nessun punto", optTaskPointsEach: "Punti per attività",
  optDays: "Giorni mostrati", optDaysHint: "Fino a quanti giorni avanti la card cerca eventi.",
};

const nl: Texts = {
  points: "punten", goal: "Doel {n}", goalReached: "Doel bereikt!", level: "Niveau {n}", toGo: "nog {n}",
  add: "Erbij", remove: "Eraf", reset: "Opnieuw",
  tasksDone: "{done} van {total} klaar", allDone: "Alles klaar!", allDoneSub: "Goed gedaan, alles is afgevinkt.", nothingToDo: "Niets op de lijst",
  addTask: "Taak toevoegen", newTask: "Nieuwe taak…", completed: "Klaar ({n})", clearDone: "Klare wissen", pointsEach: "+{n} per taak",
  today: "Vandaag", tomorrow: "Morgen", now: "Nu", allDay: "Hele dag", noEvents: "Niets gepland", inTime: "over {t}", untilTime: "tot {t}",
  less: "Minder", more: "Meer", optStyle: "Tonen als", optStyleHint: "Getal toont alleen de waarde, met − en +; punten hebben sterren en een doel.", styleNumber: "Getal", stylePoints: "Punten",
  optGoal: "Puntendoel", optGoalHint: "Onderweg gaan sterren aan en de kaart viert het als het doel bereikt is. Leeg: mijlpalen bij 10, 25, 50 en 100.",
  optTaskPoints: "Punten voor taken", optTaskPointsHint: "Elke taak die hier wordt afgevinkt geeft punten aan deze teller (en uitvinken haalt ze eraf).",
  optTaskPointsNone: "Geen punten", optTaskPointsEach: "Punten per taak",
  optDays: "Getoonde dagen", optDaysHint: "Hoeveel dagen vooruit de kaart naar afspraken zoekt.",
};

const sv: Texts = {
  points: "poäng", goal: "Mål {n}", goalReached: "Målet nått!", level: "Nivå {n}", toGo: "{n} kvar",
  add: "Lägg till", remove: "Ta bort", reset: "Börja om",
  tasksDone: "{done} av {total} klara", allDone: "Allt klart!", allDoneSub: "Bra jobbat, allt är avbockat.", nothingToDo: "Inget på listan",
  addTask: "Lägg till uppgift", newTask: "Ny uppgift…", completed: "Klara ({n})", clearDone: "Rensa klara", pointsEach: "+{n} per uppgift",
  today: "I dag", tomorrow: "I morgon", now: "Nu", allDay: "Heldag", noEvents: "Inget planerat", inTime: "om {t}", untilTime: "till {t}",
  less: "Mindre", more: "Mer", optStyle: "Visa som", optStyleHint: "Tal visar bara värdet med − och +; poäng har stjärnor och ett mål.", styleNumber: "Tal", stylePoints: "Poäng",
  optGoal: "Poängmål", optGoalHint: "Stjärnor tänds på vägen och kortet firar när målet nås. Tomt: milstolpar vid 10, 25, 50 och 100.",
  optTaskPoints: "Poäng för uppgifter", optTaskPointsHint: "Varje uppgift som bockas av här ger poäng till den här räknaren (och att avmarkera tar bort dem).",
  optTaskPointsNone: "Inga poäng", optTaskPointsEach: "Poäng per uppgift",
  optDays: "Dagar som visas", optDaysHint: "Hur många dagar framåt kortet letar efter händelser.",
};

const tr: Texts = {
  points: "puan", goal: "Hedef {n}", goalReached: "Hedefe ulaşıldı!", level: "Seviye {n}", toGo: "{n} kaldı",
  add: "Ekle", remove: "Çıkar", reset: "Baştan başla",
  tasksDone: "{total} görevden {done} tamam", allDone: "Hepsi bitti!", allDoneSub: "Harika, her şey tamamlandı.", nothingToDo: "Listede bir şey yok",
  addTask: "Görev ekle", newTask: "Yeni görev…", completed: "Tamamlanan ({n})", clearDone: "Tamamlananları sil", pointsEach: "her biri +{n}",
  today: "Bugün", tomorrow: "Yarın", now: "Şimdi", allDay: "Tüm gün", noEvents: "Planlanan bir şey yok", inTime: "{t} sonra", untilTime: "{t} kadar",
  less: "Azalt", more: "Artır", optStyle: "Gösterim", optStyleHint: "Sayı yalnızca değeri gösterir, − ve + ile; puanlarda yıldızlar ve hedef vardır.", styleNumber: "Sayı", stylePoints: "Puan",
  optGoal: "Puan hedefi", optGoalHint: "Yol boyunca yıldızlar yanar ve hedefe ulaşınca kart kutlar. Boş: 10, 25, 50 ve 100'de kilometre taşları.",
  optTaskPoints: "Görev puanları", optTaskPointsHint: "Burada işaretlenen her görev bu sayaca puan ekler (işareti kaldırmak puanı geri alır).",
  optTaskPointsNone: "Puan yok", optTaskPointsEach: "Görev başına puan",
  optDays: "Gösterilen günler", optDaysHint: "Kartın kaç gün ilerisine kadar etkinlik arayacağı.",
};

const all: Record<string, Texts> = { en, pt, es, de, pl, fr, it, nl, sv, tr };

export function familyText(language?: string) {
  const base = (language ?? "en").toLowerCase().split(/[-_]/)[0];
  const texts = all[base] ?? en;
  return (key: FamilyKey, vars?: Record<string, string | number>): string => {
    let text = texts[key] ?? en[key];
    if (vars) for (const [name, value] of Object.entries(vars)) text = text.split(`{${name}}`).join(String(value));
    return text;
  };
}
