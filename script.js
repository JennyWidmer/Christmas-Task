"use strict";

// Kalendertexte und Zitate bleiben wie bisher den Türchennummern zugeordnet.
const surprises = [
  { emoji: "🕯️", text: "Die erste Adventskerze leuchtet für Hoffnung.", quote: "Auch ein kleines Licht kann dir helfen, den nächsten Schritt zu sehen." },
  { emoji: "🦌", text: "Rentiere können ihre Augenfarbe im Winter ändern.", quote: "Du darfst dich verändern und trotzdem ganz du selbst bleiben." },
  { emoji: "🍪", text: "Warum versteckt sich der Keks? Er fühlt sich krümelig.", quote: "Wenn du dich heute etwas zerkrümelt fühlst, geh freundlich mit dir um." },
  { emoji: "🎄", text: "Der Weihnachtsbaum darf heute besonders funkeln.", quote: "Du musst nicht heller strahlen als andere, um wertvoll zu sein." },
  { emoji: "☕", text: "Mach es dir gemütlich: Eine Pause ist auch ein Geschenk.", quote: "Atme einmal tief durch. Für diesen Moment reicht das." },
  { emoji: "🎮", text: "Schnapp dir das nächste Level im Weihnachts-Runner!", quote: "Jeder geschaffte Level ist ein Grund, stolz auf dich zu sein – nicht nur der Highscore." },
  { emoji: "⭐", text: "Du bist heller als der schönste Weihnachtsstern.", quote: "Auch an dunklen Tagen darf dein eigenes Licht leuchten." },
  { emoji: "🧦", text: "Weihnachtssocken: die gemütlichste Deko überhaupt.", quote: "Kleine gemütliche Momente dürfen dir Wärme und Geborgenheit schenken." },
  { emoji: "🍊", text: "Orangen waren früher ein kostbares Weihnachtsgeschenk.", quote: "Eine kleine Aufmerksamkeit kann Freude machen – beim Schenken und beim Annehmen." },
  { emoji: "🔔", text: "Klingeling! Heute ist ein guter Tag für gute Nachrichten.", quote: "Lass gute Worte nachklingen – auch die, die du dir selbst sagst." },
  { emoji: "🧣", text: "Wärme teilen macht den Winter gleich viel schöner.", quote: "Wärme, die du teilst, darfst du auch selbst annehmen." },
  { emoji: "🎮", text: "Ein neues Level wartet im Weihnachts-Runner auf dich.", quote: "Du darfst einen Level neu starten und in deinem Tempo weiterspielen." },
  { emoji: "🧤", text: "Ein Handschuh sagt zum anderen: Wir passen zusammen!", quote: "Menschen, die dir guttun, dürfen Teil deines Weges sein." },
  { emoji: "🍫", text: "Kakao schmeckt am besten mit einer Prise Weihnachtszauber.", quote: "Gönn dir einen Moment, in dem du nichts leisten musst." },
  { emoji: "🕊️", text: "Frieden beginnt oft mit einem freundlichen Wort.", quote: "Ein friedliches Miteinander schliesst ein klares, freundliches Nein nicht aus." },
  { emoji: "🎁", text: "Das schönste Geschenk ist gemeinsame Zeit.", quote: "Gemeinsame Zeit ist ein Geschenk, das nicht perfekt geplant sein muss." },
  { emoji: "❄️", text: "Jede Schneeflocke ist ein kleines Winterkunstwerk.", quote: "So wie Schneeflocken bist auch du einzigartig." },
  { emoji: "🎮", text: "Der Schlitten bringt dich ins nächste Runner-Level!", quote: "Du darfst neu anfangen – so oft, wie du es brauchst." },
  { emoji: "🦉", text: "Was liest der Elf am liebsten? Eine Wichtel-Bibliothek!", quote: "Du musst dein Kapitel nicht allein lesen – Hilfe anzunehmen ist mutig." },
  { emoji: "🌟", text: "Ein kleines Lächeln kann einen ganzen Tag erhellen.", quote: "Feiere die kleinen Dinge. Sie zählen genauso." },
  { emoji: "🧁", text: "Backtipp: Eine Prise Liebe kommt in jedes Rezept.", quote: "Du musst nicht alles richtig machen, um liebenswert zu sein." },
  { emoji: "🛷", text: "Der schnellste Weg durch den Schnee? Mit viel Schwung!", quote: "Wenn der Weg zu gross wirkt, schau nur auf den nächsten Schritt." },
  { emoji: "🎶", text: "Summ heute dein Lieblings-Weihnachtslied.", quote: "Mach Platz für das, was dir Freude und Ruhe schenkt." },
  { emoji: "🎮", text: "Das letzte Spezial-Türchen: Zeig deinen Highscore!", quote: "Dein Wert hängt nicht vom Highscore ab – du darfst trotzdem stolz auf deinen Fortschritt sein." }
];

// Lösungen liegen nur als Base64 und Prüfsumme vor, nicht als Klartext.
// Die Rätseltexte, Tipps und Notizen enthalten keine vollständigen Antworten.
const puzzles = [
  {
    type: "Caesar-Verschiebung",
    story: "Ein Schneesturm hat die Werkstatttür zugeschlagen. Auf dem Rahmen steht eine verschlüsselte Nachricht, und drinnen tickt eine Uhr.",
    title: "Die verschobenen Buchstaben",
    question: "Jeder Buchstabe wurde im Alphabet drei Plätze nach vorne geschoben. Gehe drei Plätze zurück und lies das Wort.",
    visual: "WRU",
    answer: "VE9S",
    hash: "2b4bf782",
    tips: ["W wird rückwärts zu T.", "Drei Schritte zurück ergeben aus WRU ein Wort für einen Eingang."],
    note: "Der erste Riegel reagiert auf ein Wort für einen Eingang."
  },
  {
    type: "Morsecode",
    story: "Aus einer Schublade fällt eine Morsekarte. Jemand hat damit die Temperatur des Zauberofens notiert.",
    title: "Die Ofenmeldung",
    question: "Entschlüssle die Zeichen mit der Karte: K = -.-, A = .-, L = .-.., T = -. Die Abstände trennen die Buchstaben.",
    visual: "-.-   .-   .-..   -",
    answer: "S0FMVA==",
    hash: "1f63f3c9",
    tips: ["Lies immer eine Gruppe zwischen zwei grösseren Abständen.", "Die vier Buchstaben beschreiben, wie sich der Ofen anfühlt."],
    note: "Der Ofen ist kalt; der Kamin darunter ist trotzdem warm."
  },
  {
    type: "Zahlenreihe",
    story: "Im Schnee findest du drei Fussabdrücke, dann sechs, zwölf und vierundzwanzig. Der Wichtel schreibt, dass das Muster weitergeht.",
    title: "Die wachsende Spur",
    question: "Welche Zahl folgt in der Reihe 3, 6, 12, 24, ...?",
    visual: "3  →  6  →  12  →  24  →  ?",
    answer: "NDg=",
    hash: "91e39541",
    tips: ["Vergleiche jeweils zwei benachbarte Zahlen.", "Jede Zahl wird verdoppelt."],
    note: "Die Fussabdrücke werden jedes Mal doppelt so viele."
  },
  {
    type: "Logikrätsel",
    story: "Drei Kisten sind rot, blau und grün. Der Schlüssel liegt in genau einer davon, und genau eine der beiden Aussagen ist wahr.",
    title: "Welche Kiste ist es?",
    question: "Der Elf sagt: «Der Schlüssel ist nicht in der roten Kiste.» Das Rentier sagt: «Der Schlüssel ist in der blauen Kiste.» Genau eine Aussage stimmt. Welche Farbe hat die Kiste?",
    answer: "R1JVRU4=",
    hash: "bbba2a2c",
    tips: ["Prüfe jede Farbe einzeln und zähle die wahren Aussagen.", "Rot ergibt null wahre Aussagen, blau zwei. Prüfe nun grün."],
    note: "Die grüne Kiste enthält das Werkzeug für den nächsten Riegel."
  },
  {
    type: "Anagramm",
    story: "Auf einem Sack liegen sechs durcheinandergeratene Buchstaben. Der Sack ist mit einer Schneeflocke versiegelt.",
    title: "Buchstabenschnee",
    question: "Ordne alle Buchstaben genau einmal zu einem Wort: E E N H C S.",
    answer: "U0NITkVF",
    hash: "cd27e0d7",
    tips: ["Das Wort ist etwas, das im Winter vom Himmel fallen kann.", "Beginne mit SCH und ordne die beiden gleichen Vokale ans Ende."],
    note: "Die Schneespur führt vom Sack zur Rentiergarage."
  },
  {
    type: "Weihnachtswissen",
    story: "In der Garage wartet ein Schlitten mit neun Rentieren. Eines davon hat in vielen Weihnachtsgeschichten eine leuchtend rote Nase.",
    title: "Wer führt den Schlitten?",
    question: "Wie heisst das Rentier mit der roten Nase? Schreibe den Namen ohne Sonderzeichen.",
    answer: "UlVET0xG",
    hash: "04a9e92b",
    tips: ["Der Name beginnt mit R.", "Der Name hat sechs Buchstaben und endet auf F."],
    note: "Code-Baustein 1: Nimm den Anfangsbuchstaben der Richtung, die auf einer üblichen Karte oben steht."
  },
  {
    type: "Akrostichon",
    story: "Ein Gedicht steckt zwischen den Werkzeugen. Der Wichtel hat dazugeschrieben, dass der Anfang jeder Zeile wichtig ist.",
    title: "Lies die Zeilenanfänge",
    question: "Nimm den ersten Buchstaben jeder Zeile und setze sie zusammen.",
    visual: "Morgen glitzert der Schnee.\nUnter dem Dach knarrt das Holz.\nTief im Kamin schläft ein Funke.",
    answer: "TVVU",
    hash: "583bdbd9",
    tips: ["Achte nicht auf die letzten, sondern auf die ersten Buchstaben.", "Die drei Anfangsbuchstaben bilden eine Eigenschaft, die du zum Rätseln brauchst."],
    note: "Im alten Werkstattbrief wird ein rotes Regal erwähnt. Merke dir diese Spur vorläufig – sie ist noch nicht bestätigt."
  },
  {
    type: "Spiegelschrift",
    story: "Hinter dem Gedicht glänzt eine spiegelnde Metallplatte. Darauf wurde ein kurzes Wort rückwärts eingeritzt.",
    title: "Die Spiegelschrift",
    question: "Lies die Buchstaben von rechts nach links: N R E T S.",
    visual: "N R E T S",
    answer: "U1RFUk4=",
    hash: "db7edce1",
    tips: ["Beginne beim letzten Buchstaben.", "Das Wort leuchtet am Himmel und hat fünf Buchstaben."],
    note: "Ein Stern auf der Werkstattkarte zeigt zum Fenster."
  },
  {
    type: "Emoji-Bilderrätsel",
    story: "Am Fenster hängt ein Bild aus Geschenken und Sternen. Auf der Rückseite steht: «Zähle zuerst Pakete, dann Sterne.»",
    title: "Zähle die Symbole",
    question: "Schreibe zuerst die Anzahl der Geschenke und danach die Anzahl der Sterne – ohne Trennzeichen.",
    visual: "🎁   ⭐   🎁   🎁   ⭐",
    answer: "MzI=",
    hash: "85f04e50",
    tips: ["Ignoriere die Reihenfolge der Symbole und zähle jede Sorte separat.", "Es sind drei Geschenke und zwei Sterne."],
    note: "Der Fensterzettel behauptet, die letzte Stelle des Schlusscodes sei 9. Notiere diese Zahl als ungeprüfte Spur."
  },
  {
    type: "Musterrätsel",
    story: "Eine Glocke läutet zwischen jeder Gruppe von Geschenkpaketen. Jede Runde bekommt ein Paket mehr als die vorige.",
    title: "Was kommt als Nächstes?",
    question: "Folge dem Muster: 🔔 🎁 | 🔔🔔 🎁 | 🔔🔔🔔 🎁 | 🔔🔔🔔🔔 | ?",
    visual: "Glocken werden mehr, ein Paket schliesst jede Gruppe ab.",
    answer: "R0VTQ0hFTks=",
    hash: "9977727b",
    tips: ["Die Anzahl der Glocken wächst pro Gruppe um eins.", "Nach vier Glocken folgt wieder das Symbol des Pakets."],
    note: "Das Geschenk am Ende jeder Gruppe enthält eine Zahl."
  },
  {
    type: "Weihnachtswissen",
    story: "Der Nikolaus hat einen Stiefel vor die Tür gestellt. Auf seinem Kalender ist der bekannte Dezembertag rot umkringelt.",
    title: "Der Nikolaustag",
    question: "An welchem Dezembertag wird traditionell der Nikolaustag gefeiert? Antworte nur mit der Zahl.",
    answer: "Ng==",
    hash: "330ca589",
    tips: ["Der Tag liegt in der ersten Dezemberwoche.", "Er kommt direkt nach dem fünften Dezember."],
    note: "Der Nikolausstiefel weist auf den Morsebrief im Regal."
  },
  {
    type: "Morsecode",
    story: "Neben dem Stiefel liegt ein zweiter Morsebrief. Diesmal hat der Wichtel die nötigen Buchstaben gleich auf die Rückseite geschrieben.",
    title: "Der frostige Morsebrief",
    question: "Nutze die Zuordnung F = ..-., R = .-., O = ---, S = ... und T = -. Die Abstände trennen die Buchstaben.",
    visual: "..-.   .-.   ---   ...   -",
    answer: "RlJPU1Q=",
    hash: "ca131d2d",
    tips: ["Übersetze Zeichen für Zeichen und behalte die Reihenfolge bei.", "Das Wort beschreibt sehr kaltes Wetter."],
    note: "Code-Baustein 2: Nimm den Anfangsbuchstaben der Himmelsrichtung, in der die Sonne aufgeht."
  },
  {
    type: "Zahlenreihe",
    story: "Im Notizbuch stehen die ersten Zahlen einer besonderen Folge. Jede neue Zahl entsteht aus den beiden vorherigen.",
    title: "Die Hasenspur",
    question: "Setze die Folge fort: 1, 1, 2, 3, 5, ...",
    visual: "1 + 1 = 2   ·   1 + 2 = 3   ·   2 + 3 = 5",
    answer: "OA==",
    hash: "3d0cb547",
    tips: ["Addiere jeweils die letzten zwei Zahlen.", "Die nächste Rechnung lautet 3 + 5."],
    note: "Die Folge wächst, indem die letzten beiden Zahlen addiert werden."
  },
  {
    type: "Caesar-Verschiebung",
    story: "Ein Zahlenschloss trägt eine Nachricht, die um zwei Buchstaben vorwärts verschoben wurde. Die Tasten sind mit dem Alphabet markiert.",
    title: "Zwei Schritte zurück",
    question: "Gehe bei jedem Buchstaben zwei Plätze zurück: G wird E, W wird U. Entschlüssle GWNG.",
    visual: "G W N G",
    answer: "RVVMRQ==",
    hash: "8c868fb4",
    tips: ["Wende dieselbe Verschiebung auch auf N und das letzte G an.", "Das Wort bezeichnet einen nachtaktiven Vogel."],
    note: "Die Eule bewacht den Schalterkasten."
  },
  {
    type: "Interaktives Schalterrätsel",
    story: "Die Eule landet auf einem Kasten mit drei Schaltern. Ein Schild beschreibt genau, welche davon leuchten müssen.",
    title: "Stelle die Schalter",
    question: "Schalte links und rechts EIN und die Mitte AUS. Gib danach die drei Zustände von links nach rechts ein: 1 bedeutet EIN, 0 bedeutet AUS.",
    interaction: "switches",
    answer: "MTAx",
    hash: "6833d62f",
    tips: ["Tippe auf die Schalter, um EIN und AUS umzuschalten.", "Prüfe einzeln: links EIN, Mitte AUS, rechts EIN."],
    note: "Die bestätigte Schalterfolge lautet 101. Sie wird für Türchen 16 gebraucht."
  },
  {
    type: "Falsche Fährte · Hinweisprüfung",
    story: "Der rote Schlitten aus dem alten Brief endet vor einer leeren Wand: Das rote Regal war eine falsche Fährte. Dahinter findest du das Protokoll des Schalterkastens.",
    title: "Nutze das Notizbuch",
    question: "Löse zuerst Türchen 15. Nimm aus der dort notierten Schalterfolge die mittlere Ziffer und gib sie ein.",
    requires: [15],
    answer: "MA==",
    hash: "350ca8af",
    tips: ["Öffne den Hinweis zu Türchen 15 im Notizbuch.", "Die Schalterfolge hat drei Stellen; gesucht ist die zweite."],
    note: "Erste falsche Fährte aufgelöst: Das rote Regal war Ablenkung, die Schalterfolge enthält die gesuchte Ziffer."
  },
  {
    type: "Logikrätsel · Rätselvers",
    story: "Der Schlüsselmeister hat sich hinter einem Reim versteckt. Er hinterliess eine letzte Frage, bevor er die Werkstatt verliess.",
    title: "Was öffnet Türen?",
    question: "Ich habe Zähne, beisse aber nicht. Ich drehe mich im Schloss und öffne Türen. Was bin ich? Schreibe das Wort mit UE statt Ü.",
    answer: "U0NITFVFU1NFTA==",
    hash: "d8785a6e",
    tips: ["Du trägst mich oft am Schlüsselbund.", "Mein Name beginnt mit SCH und endet auf SEL."],
    note: "Der Schlüsselmeister bestätigt: Für den dritten Riegel musst du auf die Farben achten."
  },
  {
    type: "Farbfolge",
    story: "Drei Lampen blinken über dem dritten Riegel. Ein Zettel erklärt, dass sich ihre Reihenfolge immer wiederholt.",
    title: "Die Lichtfolge",
    question: "Die Folge wiederholt sich: ROT, BLAU, GELB, ROT, BLAU, ... Welche Farbe kommt als Nächstes?",
    visual: "🔴  🔵  🟡  🔴  🔵  ?",
    answer: "R0VMQg==",
    hash: "72520a37",
    tips: ["Vergleiche die ersten drei Lampen mit den nächsten drei Plätzen.", "Der gesuchte Farbname beginnt mit G."],
    note: "Code-Baustein 3: Nimm den Anfangsbuchstaben des Rentiers, das in vielen Geschichten die rote Nase hat."
  },
  {
    type: "Emoji-Bilderrätsel",
    story: "Auf der Werkbank liegt eine Skizze aus zwei Symbolen. Daneben steht: «Sprich jedes Bild als Wort aus und setze die Wörter zusammen.»",
    title: "Setze die Bilder zusammen",
    question: "❄️ steht für SCHNEE und 👨 steht für MANN. Welches zusammengesetzte Wort entsteht?",
    visual: "❄️  +  👨",
    answer: "U0NITkVFTUFOTg==",
    hash: "70e5e685",
    tips: ["Lies zuerst das Wort für die Schneeflocke.", "Verbinde SCHNEE und MANN ohne Leerzeichen."],
    note: "Der Schneemann zeigt mit seinem Besen zur Schiebetafel."
  },
  {
    type: "Interaktiver Schieberegler",
    story: "Die Schiebetafel lässt sich nur mit einer Zahl einstellen. Unter dem Regler steht, woran du die richtige Zahl erkennst.",
    title: "Stelle den Regler ein",
    question: "Zähle die Buchstaben im Wort KERZEN. Stelle den Regler auf diese Anzahl und tippe dieselbe Zahl als Antwort ein.",
    interaction: "slider",
    answer: "Ng==",
    hash: "330ca589",
    tips: ["Der Regler geht von 0 bis 9.", "Zähle jeden Buchstaben in KERZEN genau einmal."],
    note: "Die Schiebetafel zeigt, dass die Werkstatt sechs Kerzen vorbereitet hat."
  },
  {
    type: "Falsche Fährte · Hinweisprüfung",
    story: "Ein zweiter Zettel verspricht, der Schlusscode ende mit der Zahl 9. Das Notizbuch zeigt nun, dass auch dieser Zettel vom falschen Regal stammt.",
    title: "Prüfe die falsche Code-Spur",
    question: "Löse zuerst Türchen 9. Welche Zahl stand auf dem absichtlich falschen Zettel? Antworte nur mit der Zahl.",
    requires: [9],
    answer: "OQ==",
    hash: "3c0cb3b4",
    tips: ["Öffne die Notiz zu Türchen 9.", "Die Zahl steht ausdrücklich als ungeprüfte Spur in deinem Notizbuch."],
    note: "Zweite falsche Fährte aufgelöst: Die 9 gehört ausdrücklich NICHT in den Schlusscode."
  },
  {
    type: "Logikrätsel",
    story: "Drei Wichtel stehen in einer Reihe vor dem letzten Gang. Ihre Ankunftsreihenfolge ist im Schnee festgehalten.",
    title: "Wer kam zuletzt?",
    question: "Lio kam vor Mina an. Mina kam vor Clara an. Wer kam zuletzt?",
    answer: "Q0xBUkE=",
    hash: "490a7878",
    tips: ["Ordne die beiden Aussagen zu einer einzigen Reihe.", "Die Reihenfolge lautet Lio, Mina, dann die gesuchte Person."],
    note: "Clara hat die Karte zum Dachboden dagelassen."
  },
  {
    type: "Zahlenreihe · Code-Baustein",
    story: "Auf der Dachbodentreppe stehen Quadrate aus Schneeflocken. Der Wichtel schreibt, dass jede Zahl eine ganze Zahl mal sich selbst ist.",
    title: "Die Quadratzahlen",
    question: "Welche Zahl folgt: 1, 4, 9, 16, ...?",
    visual: "1×1   ·   2×2   ·   3×3   ·   4×4   ·   ?",
    answer: "MjU=",
    hash: "88f291a0",
    tips: ["Die Folge entsteht durch 1×1, 2×2, 3×3 und so weiter.", "Die nächste Rechnung ist 5×5."],
    note: "Code-Baustein 4: Nimm den Anfangsbuchstaben des obersten Bauteils eines Hauses."
  },
  {
    type: "Finales Code-Schloss",
    story: "Am 24. Dezember öffnet sich die letzte Tür der Werkstatt. Die vier Code-Bausteine im Notizbuch ergeben die Reihenfolge der Himmelsrichtung, des Sonnenaufgangs, des Rentiers und des Hausdachs.",
    title: "Setze die vier Code-Bausteine zusammen",
    question: "Löse zuerst die Türchen 6, 12, 18 und 23. Lies dann die vier Buchstaben in genau dieser Reihenfolge aus dem Notizbuch und gib den 4-stelligen Schlusscode ein.",
    requires: [6, 12, 18, 23],
    answer: "Tk9SRA==",
    hash: "b20c5d34",
    tips: ["Die vier benötigten Hinweise stehen als Code-Bausteine im Notizbuch.", "Nimm jeweils den gesuchten Anfangsbuchstaben: Türchen 6, 12, 18, dann 23."],
    note: "Du hast den Schlusscode gefunden und die Werkstatttür geöffnet.",
    final: true
  }
];

const mindsetThoughts = [
  "Du musst nicht alles heute schaffen. Schritt für Schritt ist auch ein Weg.",
  "Mach heute eine kleine Pause – du hast sie dir verdient.",
  "Du darfst freundlich mit dir selbst sprechen.",
  "Auch ein kleiner Fortschritt ist ein Fortschritt.",
  "Du musst nicht perfekt sein, um genug zu sein.",
  "Es ist okay, um Hilfe zu bitten."
];

const scenePalettes = [
  ["#1A2A44", "#0F1B2D", "rgba(232, 180, 76, .3)"],
  ["#2F6B4F", "#0F1B2D", "rgba(232, 180, 76, .25)"],
  ["#A3283A", "#0F1B2D", "rgba(232, 180, 76, .25)"],
  ["#1A2A44", "#0F1B2D", "rgba(47, 107, 79, .28)"],
  ["#2F6B4F", "#1A2A44", "rgba(232, 180, 76, .25)"],
  ["#A3283A", "#1A2A44", "rgba(232, 180, 76, .25)"]
];

const storageKeys = {
  opened: "adventskalender-2026-opened",
  puzzles: "weihnachtswerkstatt-puzzlefortschritt"
};

let openedDoors = loadOpenedDoors();
let puzzleProgress = loadPuzzleProgress();
let snowflakes = [];
let pointer = { x: -1000, y: -1000 };
let snowWidth = 0;
let snowHeight = 0;
let currentDoor = null;
let switchStates = [false, false, false];
const endingScene = document.querySelector("#ending-scene");

function loadOpenedDoors() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeys.opened) || "[]");
    if (!Array.isArray(saved)) return new Set();
    return new Set(saved.filter((door) => Number.isInteger(door) && door >= 1 && door <= 24));
  } catch (error) {
    console.warn("Geöffnete Türchen konnten nicht geladen werden.", error);
    return new Set();
  }
}

function saveOpenedDoors() {
  try {
    localStorage.setItem(storageKeys.opened, JSON.stringify([...openedDoors]));
  } catch (error) {
    console.warn("Geöffnete Türchen konnten nicht gespeichert werden.", error);
  }
}

function emptyPuzzleProgress() {
  return { solved: {}, attempts: {}, tips: {}, notes: {}, revealed: {}, complete: false };
}

function loadPuzzleProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeys.puzzles) || "null");
    if (!saved || typeof saved !== "object") return emptyPuzzleProgress();
    return {
      solved: saved.solved && typeof saved.solved === "object" ? saved.solved : {},
      attempts: saved.attempts && typeof saved.attempts === "object" ? saved.attempts : {},
      tips: saved.tips && typeof saved.tips === "object" ? saved.tips : {},
      notes: saved.notes && typeof saved.notes === "object" ? saved.notes : {},
      revealed: saved.revealed && typeof saved.revealed === "object" ? saved.revealed : {},
      complete: saved.complete === true
    };
  } catch (error) {
    console.warn("Der Rätsel-Fortschritt konnte nicht geladen werden.", error);
    return emptyPuzzleProgress();
  }
}

function savePuzzleProgress() {
  try {
    localStorage.setItem(storageKeys.puzzles, JSON.stringify(puzzleProgress));
  } catch (error) {
    console.warn("Der Rätsel-Fortschritt konnte nicht gespeichert werden.", error);
  }
}

function isDoorAvailable(number, testMode) {
  if (testMode || openedDoors.has(number)) return true;
  const today = new Date();
  return today.getFullYear() > 2026 ||
    (today.getFullYear() === 2026 && today.getMonth() === 11 && today.getDate() >= number);
}

function continueAfterPuzzle(number) {
  const nextDoor = number + 1;
  const testMode = new URLSearchParams(window.location.search).get("test") === "1";

  if (nextDoor > 24) return;
  if (!isDoorAvailable(nextDoor, testMode)) {
    window.location.href = testMode ? "index.html?test=1" : "index.html";
    return;
  }

  const parameters = new URLSearchParams({ door: String(nextDoor) });
  if (testMode) parameters.set("test", "1");
  window.location.href = `level.html?${parameters.toString()}`;
}

function shuffledDoorNumbers() {
  const numbers = Array.from({ length: 24 }, (_, index) => index + 1);
  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[swapIndex]] = [numbers[swapIndex], numbers[index]];
  }
  return numbers;
}

function initCalendar() {
  const grid = document.querySelector("#calendar-grid");
  const status = document.querySelector("#calendar-status");
  const testToggle = document.querySelector("#test-mode");
  const testModeInUrl = new URLSearchParams(window.location.search).get("test") === "1";
  testToggle.checked = testModeInUrl;

  const dayIndex = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  document.querySelector("#mindset-quote").textContent =
    mindsetThoughts[dayIndex % mindsetThoughts.length];

  const renderDoors = () => {
    grid.replaceChildren();
    for (const number of shuffledDoorNumbers()) {
      grid.append(createDoor(number, testToggle, status));
    }
  };
  renderDoors();

  testToggle.addEventListener("change", () => {
    status.textContent = testToggle.checked
      ? "Testmodus aktiv: Alle Türchen sind für die Präsentation verfügbar."
      : "Testmodus aus: Es gelten wieder die Dezembertage.";
    renderDoors();
  });
}

function createDoor(number, testToggle, status) {
  const surprise = surprises[number - 1];
  const card = document.createElement("article");
  card.className = "door-card";
  card.dataset.door = String(number);

  const door = document.createElement("button");
  door.className = `door-front theme-${(number - 1) % scenePalettes.length}`;
  door.type = "button";
  door.disabled = !isDoorAvailable(number, testToggle.checked);
  door.setAttribute("aria-label", `Türchen ${number}${door.disabled ? ", noch verschlossen" : " öffnen"}`);

  const motif = document.createElement("span");
  motif.className = "door-motif";
  motif.setAttribute("aria-hidden", "true");
  motif.textContent = surprise.emoji;

  const badge = document.createElement("span");
  badge.className = "door-number";
  badge.textContent = String(number);
  door.append(motif, badge);
  card.append(door);

  door.addEventListener("click", () => {
    if (!isDoorAvailable(number, testToggle.checked)) {
      status.textContent = "Dieses Türchen ist erst ab dem passenden Dezembertag geöffnet.";
      return;
    }

    openedDoors.add(number);
    saveOpenedDoors();
    const query = new URLSearchParams({ door: String(number) });
    if (testToggle.checked) query.set("test", "1");
    window.location.href = `level.html?${query.toString()}`;
  });

  return card;
}

function initLevelPage() {
  const parameters = new URLSearchParams(window.location.search);
  const number = Number.parseInt(parameters.get("door") || "", 10);
  const testMode = parameters.get("test") === "1";
  const content = document.querySelector("#level-content");
  const unavailable = document.querySelector("#level-unavailable");
  const calendarLink = document.querySelector("#calendar-link");

  calendarLink.href = testMode ? "index.html?test=1" : "index.html";

  if (!Number.isInteger(number) || number < 1 || number > 24 ||
      !isDoorAvailable(number, testMode)) {
    unavailable.hidden = false;
    return;
  }

  openedDoors.add(number);
  saveOpenedDoors();
  currentDoor = number;
  const surprise = surprises[number - 1];
  const palette = scenePalettes[(number - 1) % scenePalettes.length];

  document.title = `Türchen ${number} · Adventskalender 2026`;
  document.body.style.setProperty("--scene-start", palette[0]);
  document.body.style.setProperty("--scene-end", palette[1]);
  document.body.style.setProperty("--scene-glow", palette[2]);
  document.body.style.setProperty("--scene-motif", `"${surprise.emoji}"`);
  document.querySelector("#level-number").textContent = `Türchen ${String(number).padStart(2, "0")} · Level ${String(number).padStart(2, "0")}`;
  document.querySelector("#level-title").textContent = `Türchen ${number}`;
  document.querySelector("#level-motif").textContent = surprise.emoji;
  document.querySelector("#level-surprise").textContent = surprise.text;
  document.querySelector("#level-quote").textContent = `„${surprise.quote}“`;
  document.querySelector("#level-quote-attribution").textContent = "Ein kleiner Weihnachtsgedanke";

  content.hidden = false;
  document.querySelector("#puzzle-door-number").textContent = `${String(number).padStart(2, "0")} / 24`;
  renderPuzzle(number);
  renderNotebook();
  if (number === 24 && puzzleProgress.complete) showEnding();
}

function renderPuzzle(number) {
  const puzzle = puzzles[number - 1];
  currentDoor = number;
  switchStates = [false, false, false];
  document.querySelector("#puzzle-story").textContent = puzzle.story;
  document.querySelector("#puzzle-type").textContent = puzzle.type;
  document.querySelector("#puzzle-title").textContent = puzzle.title;
  document.querySelector("#puzzle-question").textContent = puzzle.question;
  document.querySelector("#puzzle-prerequisites").textContent = puzzle.final
    ? "Schlusscode · 4 Zeichen"
    : puzzle.requires ? `Benötigt Türchen ${puzzle.requires.join(", ")}` : "";
  document.querySelector("#answer-label").textContent = puzzle.final ? "Dein Schlusscode" : "Deine Antwort";
  document.querySelector("#puzzle-answer").value = "";
  document.querySelector("#puzzle-answer").maxLength = puzzle.final ? 6 : 32;
  document.querySelector("#puzzle-feedback").textContent = "";
  document.querySelector("#hint-output").replaceChildren();

  renderPuzzleVisual(puzzle);
  renderHints(number, puzzle);

  const solved = puzzleProgress.solved[number] === true;
  const missing = (puzzle.requires || []).filter((required) => puzzleProgress.solved[required] !== true);
  const lockNotice = document.querySelector("#puzzle-lock-notice");
  lockNotice.hidden = missing.length === 0;
  lockNotice.textContent = missing.length
    ? `Löse zuerst ${missing.map((required) => `Türchen ${required}`).join(" und ")}. Der benötigte Hinweis steht danach im Notizbuch.`
    : "";
  document.querySelector("#check-answer").disabled = solved || missing.length > 0;
  document.querySelector("#puzzle-answer").disabled = solved || missing.length > 0;

  if (solved) {
    document.querySelector("#puzzle-feedback").textContent = puzzleProgress.revealed[number]
      ? "Lösung gezeigt – der Hinweis liegt jetzt im Notizbuch."
      : "Richtig! Der Hinweis wurde im Notizbuch gespeichert.";
  }

  document.querySelector("#show-answer").hidden =
    solved || Number(puzzleProgress.attempts[number] || 0) < 5;
}

function renderPuzzleVisual(puzzle) {
  const visual = document.querySelector("#puzzle-visual");
  visual.replaceChildren();

  if (puzzle.interaction === "switches") {
    const group = document.createElement("div");
    group.className = "switch-group";
    const readout = document.createElement("output");
    readout.className = "switch-readout";
    readout.textContent = "000";

    ["Links", "Mitte", "Rechts"].forEach((label, index) => {
      const button = document.createElement("button");
      button.className = "toggle-switch";
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.textContent = `${label}: AUS`;
      button.addEventListener("click", () => {
        switchStates[index] = !switchStates[index];
        button.setAttribute("aria-pressed", String(switchStates[index]));
        button.textContent = `${label}: ${switchStates[index] ? "EIN" : "AUS"}`;
        readout.textContent = switchStates.map((state) => state ? "1" : "0").join("");
      });
      group.append(button);
    });

    group.append(readout);
    visual.append(group);
    return;
  }

  if (puzzle.interaction === "slider") {
    const wrapper = document.createElement("div");
    wrapper.className = "slider-puzzle";
    const range = document.createElement("input");
    range.type = "range";
    range.min = "0";
    range.max = "9";
    range.value = "0";
    range.setAttribute("aria-label", "Schieberegler von null bis neun");
    const value = document.createElement("output");
    value.textContent = range.value;
    range.addEventListener("input", () => {
      value.textContent = range.value;
    });
    wrapper.append(range, value);
    visual.append(wrapper);
    return;
  }

  if (puzzle.visual) {
    const illustration = document.createElement("p");
    illustration.className = "puzzle-illustration";
    illustration.textContent = puzzle.visual;
    visual.append(illustration);
  }
}

function renderHints(number, puzzle) {
  const used = Number(puzzleProgress.tips[number] || 0);
  const smallButton = document.querySelector("#small-hint");
  const bigButton = document.querySelector("#big-hint");
  const output = document.querySelector("#hint-output");
  smallButton.disabled = used >= 1 || puzzleProgress.solved[number] === true;
  bigButton.disabled = used < 1 || used >= 2 || puzzleProgress.solved[number] === true;
  document.querySelector("#show-answer").hidden =
    puzzleProgress.solved[number] === true || Number(puzzleProgress.attempts[number] || 0) < 5;

  if (used >= 1) addHintLine(output, "Kleiner Tipp", puzzle.tips[0]);
  if (used >= 2) addHintLine(output, "Großer Tipp", puzzle.tips[1]);
}

function addHintLine(container, label, text) {
  const line = document.createElement("p");
  line.className = "hint-line";
  const heading = document.createElement("strong");
  heading.textContent = `${label}: `;
  line.append(heading, document.createTextNode(text));
  container.append(line);
}

function renderNotebook() {
  const list = document.querySelector("#notebook-list");
  if (!list) return;
  list.replaceChildren();

  const found = Object.keys(puzzleProgress.notes)
    .map(Number)
    .filter((number) => Number.isInteger(number) && number >= 1 && number <= 24)
    .sort((left, right) => left - right);
  document.querySelector("#notebook-count").textContent = `${found.length}/24 Hinweise`;

  if (found.length === 0) {
    const empty = document.createElement("li");
    empty.className = "notebook-empty";
    empty.textContent = "Noch keine Hinweise. Löse ein Rätsel, um den ersten Eintrag zu finden.";
    list.append(empty);
    return;
  }

  for (const number of found) {
    const item = document.createElement("li");
    item.className = "notebook-entry";
    const label = document.createElement("strong");
    label.textContent = `Türchen ${number}: `;
    item.append(label, document.createTextNode(String(puzzleProgress.notes[number])));
    list.append(item);
  }
}

function normalizeAnswer(value) {
  return value
    .replace(/[äÄ]/g, "AE")
    .replace(/[öÖ]/g, "OE")
    .replace(/[üÜ]/g, "UE")
    .replace(/ß/g, "SS")
    .replace(/\s/g, "")
    .toUpperCase();
}

function hashAnswer(value) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function decodeAnswer(encoded) {
  return atob(encoded);
}

function submitAnswer(event) {
  event.preventDefault();
  const puzzle = puzzles[currentDoor - 1];
  const answer = normalizeAnswer(document.querySelector("#puzzle-answer").value);
  const feedback = document.querySelector("#puzzle-feedback");
  const missing = (puzzle.requires || []).filter((number) => puzzleProgress.solved[number] !== true);

  if (missing.length > 0) {
    feedback.textContent = `Löse zuerst Türchen ${missing.join(" und ")}.`;
    return;
  }
  if (!answer) {
    feedback.textContent = "Schreibe zuerst eine Antwort hinein.";
    return;
  }
  if (puzzle.final && (answer.length < 4 || answer.length > 6)) {
    feedback.textContent = "Der Schlusscode hat vier bis sechs Zeichen.";
    return;
  }

  if (hashAnswer(answer) === puzzle.hash) {
    completePuzzle(currentDoor, false);
    return;
  }

  puzzleProgress.attempts[currentDoor] = Number(puzzleProgress.attempts[currentDoor] || 0) + 1;
  savePuzzleProgress();
  const tries = puzzleProgress.attempts[currentDoor];
  feedback.textContent = `Das ist noch nicht richtig. Versuch es erneut – Fehlversuch ${tries} von 5.`;
  document.querySelector("#show-answer").hidden = tries < 5;
}

function completePuzzle(number, revealed) {
  const puzzle = puzzles[number - 1];
  puzzleProgress.solved[number] = true;
  puzzleProgress.notes[number] = puzzle.note;
  puzzleProgress.revealed[number] = revealed;
  if (puzzle.final) puzzleProgress.complete = true;
  savePuzzleProgress();
  renderPuzzle(number);
  renderNotebook();
  if (puzzle.final) {
    showEnding();
  } else {
    continueAfterPuzzle(number);
  }
}

function showPuzzleAnswer() {
  const answer = decodeAnswer(puzzles[currentDoor - 1].answer);
  completePuzzle(currentDoor, true);
  document.querySelector("#puzzle-feedback").textContent =
    `Die Lösung war ${answer}. Der Hinweis wurde im Notizbuch gespeichert.`;
}

function showEnding() {
  endingScene.hidden = false;
}

function useHint(level) {
  const puzzle = puzzles[currentDoor - 1];
  const used = Number(puzzleProgress.tips[currentDoor] || 0);
  if (level === 2 && used < 1) return;
  if (used >= level || puzzleProgress.solved[currentDoor]) return;

  puzzleProgress.tips[currentDoor] = level;
  savePuzzleProgress();
  renderHints(currentDoor, puzzle);
}

function resetPuzzleGame() {
  if (!window.confirm("Alle gelösten Rätsel, Tipps und Notizbucheinträge zurücksetzen?")) return;
  puzzleProgress = emptyPuzzleProgress();
  try {
    localStorage.removeItem(storageKeys.puzzles);
  } catch (error) {
    console.warn("Der Rätsel-Fortschritt konnte nicht zurückgesetzt werden.", error);
  }
  renderPuzzle(currentDoor);
  renderNotebook();
  endingScene.hidden = true;
}

// Schneeflocken und Seitwärtsdrift laufen hinter Kalender und Rätselseite.
function resizeSnowCanvas() {
  const canvas = document.querySelector("#snow-canvas");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  snowWidth = window.innerWidth;
  snowHeight = window.innerHeight;
  canvas.width = Math.round(snowWidth * pixelRatio);
  canvas.height = Math.round(snowHeight * pixelRatio);
  canvas.getContext("2d").setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const desiredCount = Math.min(180, Math.max(55, Math.round((snowWidth * snowHeight) / 8500)));
  snowflakes = Array.from({ length: desiredCount }, () => ({
    x: Math.random() * snowWidth,
    y: Math.random() * snowHeight,
    radius: Math.random() * 2.3 + 1,
    speed: Math.random() * 0.8 + 0.35,
    drift: (Math.random() - 0.5) * 0.55,
    opacity: Math.random() * 0.65 + 0.25
  }));
}

function animateSnow() {
  const context = document.querySelector("#snow-canvas").getContext("2d");
  context.clearRect(0, 0, snowWidth, snowHeight);

  for (const flake of snowflakes) {
    const dx = flake.x - pointer.x;
    const dy = flake.y - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 95 && distance > 0) {
      const push = (95 - distance) / 95 * 0.8;
      flake.x += (dx / distance) * push;
      flake.y += (dy / distance) * push;
    }

    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(flake.y / 55) * 0.24;
    if (flake.y > snowHeight + 8) {
      flake.y = -8;
      flake.x = Math.random() * snowWidth;
    }
    if (flake.x < -8) flake.x = snowWidth + 8;
    if (flake.x > snowWidth + 8) flake.x = -8;

    context.beginPath();
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
    context.fill();
  }
  window.requestAnimationFrame(animateSnow);
}

window.addEventListener("pointermove", (event) => {
  pointer = { x: event.clientX, y: event.clientY };
});

window.addEventListener("pointerleave", () => {
  pointer = { x: -1000, y: -1000 };
});

window.addEventListener("resize", resizeSnowCanvas);

if (document.body.dataset.page === "calendar") initCalendar();
if (document.body.dataset.page === "level") initLevelPage();

document.querySelector("#answer-form")?.addEventListener("submit", submitAnswer);
document.querySelector("#small-hint")?.addEventListener("click", () => useHint(1));
document.querySelector("#big-hint")?.addEventListener("click", () => useHint(2));
document.querySelector("#show-answer")?.addEventListener("click", showPuzzleAnswer);
document.querySelector("#reset-game")?.addEventListener("click", resetPuzzleGame);
resizeSnowCanvas();
window.requestAnimationFrame(animateSnow);
