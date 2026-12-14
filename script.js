"use strict";

// Kalendertexte und Zitate bleiben wie bisher den Türchennummern zugeordnet.
const surprises = [
  { emoji: "🕯️", text: "Die erste Adventskerze leuchtet für Hoffnung.", quote: "Auch ein kleines Licht kann dir helfen, den nächsten Schritt zu sehen." },
  { emoji: "🦌", text: "Rentiere können ihre Augenfarbe im Winter ändern.", quote: "Du darfst dich verändern und trotzdem ganz du selbst bleiben." },
  { emoji: "🍪", text: "Warum versteckt sich der Keks? Er fühlt sich krümelig.", quote: "Wenn du dich heute etwas zerkrümelt fühlst, geh freundlich mit dir um." },
  { emoji: "🎄", text: "Der Weihnachtsbaum darf heute besonders funkeln.", quote: "Du musst nicht heller strahlen als andere, um wertvoll zu sein." },
  { emoji: "☕", text: "Mach es dir gemütlich: Eine Pause ist auch ein Geschenk.", quote: "Atme einmal tief durch. Für diesen Moment reicht das." },
  { emoji: "🎮", text: "Öffne das nächste Kapitel des Weihnachtskrimis.", quote: "Jeder gelöste Hinweis zählt, nicht nur der Bestwert." },
  { emoji: "⭐", text: "Du bist heller als der schönste Weihnachtsstern.", quote: "Auch an dunklen Tagen darf dein eigenes Licht leuchten." },
  { emoji: "🧦", text: "Weihnachtssocken: die gemütlichste Deko überhaupt.", quote: "Kleine gemütliche Momente dürfen dir Wärme und Geborgenheit schenken." },
  { emoji: "🍊", text: "Orangen waren früher ein kostbares Weihnachtsgeschenk.", quote: "Eine kleine Aufmerksamkeit kann Freude machen – beim Schenken und beim Annehmen." },
  { emoji: "🔔", text: "Klingeling! Heute ist ein guter Tag für gute Nachrichten.", quote: "Lass gute Worte nachklingen – auch die, die du dir selbst sagst." },
  { emoji: "🧣", text: "Wärme teilen macht den Winter gleich viel schöner.", quote: "Wärme, die du teilst, darfst du auch selbst annehmen." },
  { emoji: "🎮", text: "Ein neues Kapitel des Weihnachtskrimis wartet auf dich.", quote: "Du darfst ein Rätsel neu angehen und in deinem Tempo weiterspielen." },
  { emoji: "🧤", text: "Ein Handschuh sagt zum anderen: Wir passen zusammen!", quote: "Menschen, die dir guttun, dürfen Teil deines Weges sein." },
  { emoji: "🍫", text: "Kakao schmeckt am besten mit einer Prise Weihnachtszauber.", quote: "Gönn dir einen Moment, in dem du nichts leisten musst." },
  { emoji: "🕊️", text: "Frieden beginnt oft mit einem freundlichen Wort.", quote: "Ein friedliches Miteinander schliesst ein klares, freundliches Nein nicht aus." },
  { emoji: "🎁", text: "Das schönste Geschenk ist gemeinsame Zeit.", quote: "Gemeinsame Zeit ist ein Geschenk, das nicht perfekt geplant sein muss." },
  { emoji: "❄️", text: "Jede Schneeflocke ist ein kleines Winterkunstwerk.", quote: "So wie Schneeflocken bist auch du einzigartig." },
  { emoji: "🎮", text: "Der nächste Hinweis bringt dich dem Geheimnis näher.", quote: "Du darfst neu anfangen – so oft, wie du es brauchst." },
  { emoji: "🦉", text: "Was liest der Elf am liebsten? Eine Wichtel-Bibliothek!", quote: "Du musst dein Kapitel nicht allein lesen – Hilfe anzunehmen ist mutig." },
  { emoji: "🌟", text: "Ein kleines Lächeln kann einen ganzen Tag erhellen.", quote: "Feiere die kleinen Dinge. Sie zählen genauso." },
  { emoji: "🧁", text: "Backtipp: Eine Prise Liebe kommt in jedes Rezept.", quote: "Du musst nicht alles richtig machen, um liebenswert zu sein." },
  { emoji: "🛷", text: "Der schnellste Weg durch den Schnee? Mit viel Schwung!", quote: "Wenn der Weg zu gross wirkt, schau nur auf den nächsten Schritt." },
  { emoji: "🎶", text: "Summ heute dein Lieblings-Weihnachtslied.", quote: "Mach Platz für das, was dir Freude und Ruhe schenkt." },
  { emoji: "🎮", text: "Löse den letzten Fall: Wer wollte Weihnachten aufhalten?", quote: "Dein Wert hängt nicht vom Bestwert ab – du darfst stolz auf deinen Fortschritt sein." }
];

// Lösungen liegen nur als Base64 und Prüfsumme vor, nicht als Klartext.
// Die Rätseltexte, Tipps und Notizen enthalten keine vollständigen Antworten.
const puzzles = [
  {
    type: "Caesar-Verschiebung",
    story: "In der Weihnachtswerkstatt wurden die Flugkarten vertauscht und die Startglocke verstummt. Eine verschlüsselte Nachricht am Eingang ist der erste Hinweis.",
    title: "Die verschobenen Buchstaben",
    question: "Jeder Buchstabe wurde im Alphabet drei Plätze nach vorne geschoben. Gehe drei Plätze zurück und lies das Wort.",
    visual: "WRU",
    answer: "VE9S",
    hash: "2b4bf782",
    tips: ["W wird rückwärts zu T.", "Drei Schritte zurück ergeben aus WRU ein Wort für einen Eingang."],
    note: "Fallakte: Drei Helfer waren im Werkstattflügel: Milo, der Laternenwart mit blauem Schal; Tilda, die Routenplanerin mit grünen Handschuhen; und Bruno, der Glockenmechaniker mit roten Handschuhen."
  },
  {
    type: "Morsecode",
    story: "Die Werkstatt ist ungewohnt kalt. Auf einer Morsekarte steht, was jemand mit dem Zauberofen gemacht hat.",
    title: "Die Ofenmeldung",
    question: "Entschlüssle die Zeichen mit der Karte: K = -.-, A = .-, L = .-.., T = -. Die Abstände trennen die Buchstaben.",
    visual: "-.-   .-   .-..   -",
    answer: "S0FMVA==",
    hash: "1f63f3c9",
    tips: ["Lies immer eine Gruppe zwischen zwei grösseren Abständen.", "Die vier Buchstaben beschreiben, wie sich der Ofen anfühlt."],
    note: "Der Ofen wurde absichtlich heruntergekühlt. Alle drei Verdächtigen kannten den Weg zum Heizraum."
  },
  {
    type: "Zahlenreihe",
    story: "Vor der verriegelten Kistenreihe liegen Fussabdrücke: drei, sechs, zwölf und vierundzwanzig. Jemand lief mehrfach zwischen den Lieferkisten hin und her.",
    title: "Die wachsende Spur",
    question: "Welche Zahl folgt in der Reihe 3, 6, 12, 24, ...?",
    visual: "3  →  6  →  12  →  24  →  ?",
    answer: "NDg=",
    hash: "91e39541",
    tips: ["Vergleiche jeweils zwei benachbarte Zahlen.", "Jede Zahl wird verdoppelt."],
    note: "Die Spur zählt 48 Abdrücke. Sie führt vom Kistenlager in Richtung Laternenraum."
  },
  {
    type: "Logikrätsel",
    story: "Ein Schlüssel für den Kartenraum liegt in einer roten, blauen oder grünen Kiste. Zwei Aussagen der Helfer sollen zeigen, welche Kiste geöffnet werden muss.",
    title: "Welche Kiste ist es?",
    question: "Der Elf sagt: «Der Schlüssel ist nicht in der roten Kiste.» Das Rentier sagt: «Der Schlüssel ist in der blauen Kiste.» Genau eine Aussage stimmt. Welche Farbe hat die Kiste?",
    answer: "R1JVRU4=",
    hash: "bbba2a2c",
    tips: ["Prüfe jede Farbe einzeln und zähle die wahren Aussagen.", "Rot ergibt null wahre Aussagen, blau zwei. Prüfe nun grün."],
    note: "In der grünen Kiste liegt eine zerrissene Flugkarte. Der rote und der blaue Weg darauf sind Ablenkungen."
  },
  {
    type: "Anagramm",
    story: "Die zerrissene Karte zeigt zum Schlittenlager. Auf einem Sack mit frischen Spuren liegt ein durcheinandergeratener Hinweis.",
    title: "Buchstabenschnee",
    question: "Ordne alle Buchstaben genau einmal zu einem Wort: E E N H C S.",
    answer: "U0NITkVF",
    hash: "cd27e0d7",
    tips: ["Das Wort ist etwas, das im Winter vom Himmel fallen kann.", "Beginne mit SCH und ordne die beiden gleichen Vokale ans Ende."],
    note: "Die Schneespur führt zur Rentiergarage. Dort bemerkt Rudolf eine Faser am Geschirr."
  },
  {
    type: "Weihnachtswissen",
    story: "Rudolf prüft das Schlitten-Geschirr. Zwischen den Riemen steckt ein Stück blauer Wolle – dieselbe Farbe wie Milos Schal aus der Fallakte.",
    title: "Wer führt den Schlitten?",
    question: "Wie heisst das Rentier mit der roten Nase? Schreibe den Namen ohne Sonderzeichen.",
    answer: "UlVET0xG",
    hash: "04a9e92b",
    tips: ["Der Name beginnt mit R.", "Der Name hat sechs Buchstaben und endet auf F."],
    note: "Beweis 1: Eine blaue Wollfaser hing am Schlitten. Milo trägt den blauen Schal; Tilda und Bruno tragen grüne beziehungsweise rote Handschuhe."
  },
  {
    type: "Akrostichon",
    story: "Zwischen den Werkzeugen liegt ein Gedicht mit einer Randnotiz. Die blaue Faser daran passt zu der Spur aus der Rentiergarage.",
    title: "Lies die Zeilenanfänge",
    question: "Nimm den ersten Buchstaben jeder Zeile und setze sie zusammen.",
    visual: "Morgen glitzert der Schnee.\nUnter dem Dach knarrt das Holz.\nTief im Kamin schläft ein Funke.",
    answer: "TVVU",
    hash: "583bdbd9",
    tips: ["Achte nicht auf die letzten, sondern auf die ersten Buchstaben.", "Die drei Anfangsbuchstaben bilden eine Eigenschaft, die du zum Rätseln brauchst."],
    note: "Das Gedicht enthält die Aufforderung «Mut» und wurde mit blauer Wolle zusammengebunden. Merke dir diese Verbindung zu Milos Schal."
  },
  {
    type: "Spiegelschrift",
    story: "Die Rückseite des Gedichts trägt Spiegelschrift. Die gelöste Botschaft zeigt zu einem Stern auf der Werkstattkarte.",
    title: "Die Spiegelschrift",
    question: "Lies die Buchstaben von rechts nach links: N R E T S.",
    visual: "N R E T S",
    answer: "U1RFUk4=",
    hash: "db7edce1",
    tips: ["Beginne beim letzten Buchstaben.", "Das Wort leuchtet am Himmel und hat fünf Buchstaben."],
    note: "Der Stern markiert das Fenster neben dem Laternenraum. Von dort kann man den Startplatz und die Helfer-Eingänge beobachten."
  },
  {
    type: "Emoji-Bilderrätsel",
    story: "Am Fenster hängt eine Zählkarte mit Paketen und Sternen. Eine zweite, auffällig rote Notiz behauptet, die Zahl 9 sei der entscheidende Code.",
    title: "Zähle die Symbole",
    question: "Schreibe zuerst die Anzahl der Geschenke und danach die Anzahl der Sterne – ohne Trennzeichen.",
    visual: "🎁   ⭐   🎁   🎁   ⭐",
    answer: "MzI=",
    hash: "85f04e50",
    tips: ["Ignoriere die Reihenfolge der Symbole und zähle jede Sorte separat.", "Es sind drei Geschenke und zwei Sterne."],
    note: "Falsche Fährte: Die rote Notiz behauptet, die 9 gehöre zum Schlusscode. Behalte sie im Kopf, aber vertraue ihr noch nicht."
  },
  {
    type: "Musterrätsel",
    story: "Die Startglocke wurde stummgeschaltet. Im Lieferprotokoll findest du ein Muster, das zeigt, wann jemand die Paketgruppen umsortiert hat.",
    title: "Was kommt als Nächstes?",
    question: "Folge dem Muster: 🔔 🎁 | 🔔🔔 🎁 | 🔔🔔🔔 🎁 | 🔔🔔🔔🔔 | ?",
    visual: "Glocken werden mehr, ein Paket schliesst jede Gruppe ab.",
    answer: "R0VTQ0hFTks=",
    hash: "9977727b",
    tips: ["Die Anzahl der Glocken wächst pro Gruppe um eins.", "Nach vier Glocken folgt wieder das Symbol des Pakets."],
    note: "Die Paketgruppen wurden direkt vor dem sechsten Dezember neu sortiert – genau in der Nacht, in der der Ofen abgekühlt wurde."
  },
  {
    type: "Weihnachtswissen",
    story: "Im Wachbuch ist die Nacht der ersten Störung markiert. Der Nikolausstiefel daneben erinnert dich an den passenden Dezembertag.",
    title: "Der Nikolaustag",
    question: "An welchem Dezembertag wird traditionell der Nikolaustag gefeiert? Antworte nur mit der Zahl.",
    answer: "Ng==",
    hash: "330ca589",
    tips: ["Der Tag liegt in der ersten Dezemberwoche.", "Er kommt direkt nach dem fünften Dezember."],
    note: "Der erste Sabotageversuch geschah am Nikolaustag. Im Wachbuch steht, dass an diesem Abend alle drei Helfer im Gebäude waren."
  },
  {
    type: "Morsecode",
    story: "Ein zweiter Morsebrief wurde im Wachbuch versteckt. Auf der Rückseite stehen die Buchstaben, mit denen sich die Nachricht eindeutig lesen lässt.",
    title: "Der frostige Morsebrief",
    question: "Nutze die Zuordnung F = ..-., R = .-., O = ---, S = ... und T = -. Die Abstände trennen die Buchstaben.",
    visual: "..-.   .-.   ---   ...   -",
    answer: "RlJPU1Q=",
    hash: "ca131d2d",
    tips: ["Übersetze Zeichen für Zeichen und behalte die Reihenfolge bei.", "Das Wort beschreibt sehr kaltes Wetter."],
    note: "Beweis 2: Neben der Frost-Nachricht steht ein grosses M. In der Fallakte beginnt nur Milos Name mit diesem Buchstaben."
  },
  {
    type: "Zahlenreihe",
    story: "Im Einsatzbuch steht eine Zahlenfolge neben einer Skizze des Laternenraums. Die Zahlen wachsen nach einer festen Regel.",
    title: "Die Hasenspur",
    question: "Setze die Folge fort: 1, 1, 2, 3, 5, ...",
    visual: "1 + 1 = 2   ·   1 + 2 = 3   ·   2 + 3 = 5",
    answer: "OA==",
    hash: "3d0cb547",
    tips: ["Addiere jeweils die letzten zwei Zahlen.", "Die nächste Rechnung lautet 3 + 5."],
    note: "Die Folge führt zu acht Fussabdrücken vor dem Laternenraum. Die Spur deckt sich mit der Faser am Schlitten."
  },
  {
    type: "Caesar-Verschiebung",
    story: "Eine Eule hat in der Nacht jemanden am Laternenraum gesehen. Auf dem Türschild steht eine verschlüsselte Nachricht.",
    title: "Zwei Schritte zurück",
    question: "Gehe bei jedem Buchstaben zwei Plätze zurück: G wird E, W wird U. Entschlüssle GWNG.",
    visual: "G W N G",
    answer: "RVVMRQ==",
    hash: "8c868fb4",
    tips: ["Wende dieselbe Verschiebung auch auf N und das letzte G an.", "Das Wort bezeichnet einen nachtaktiven Vogel."],
    note: "Die Eule sah einen blauen Schal am Laternenraum. Die Beobachtung passt zu Milo, beweist allein aber noch nichts."
  },
  {
    type: "Interaktives Schalterrätsel",
    story: "Hinter dem Laternenraum befindet sich ein Archiv mit drei Schaltern. Das Wachbuch sagt, nur eine bestimmte Folge öffnet das Beweisfach.",
    title: "Stelle die Schalter",
    question: "Schalte links und rechts EIN und die Mitte AUS. Gib danach die drei Zustände von links nach rechts ein: 1 bedeutet EIN, 0 bedeutet AUS.",
    interaction: "switches",
    answer: "MTAx",
    hash: "6833d62f",
    tips: ["Tippe auf die Schalter, um EIN und AUS umzuschalten.", "Prüfe einzeln: links EIN, Mitte AUS, rechts EIN."],
    note: "Das Archiv bestätigt die Schalterfolge 101. Merke sie dir: Sie wird gebraucht, um die rote Fährte im nächsten Protokoll zu prüfen."
  },
  {
    type: "Falsche Fährte · Hinweisprüfung",
    story: "Das Archivprotokoll widerlegt die rote Spur. Nutze die Schalterfolge aus dem vorherigen Türchen, um die mittlere Ziffer zu finden.",
    title: "Nutze das Notizbuch",
    question: "Löse zuerst Türchen 15. Nimm aus der dort notierten Schalterfolge die mittlere Ziffer und gib sie ein.",
    requires: [15],
    answer: "MA==",
    hash: "350ca8af",
    tips: ["Öffne den Hinweis zu Türchen 15 im Notizbuch.", "Die Schalterfolge hat drei Stellen; gesucht ist die zweite."],
    note: "Die rote Notiz wurde nachträglich in das Protokoll gelegt. Die Spur aus Türchen 9 war absichtlich irreführend."
  },
  {
    type: "Logikrätsel · Rätselvers",
    story: "Das Beweisfach enthält einen alten Messingschlüssel. Ein Rätselvers verrät, was er öffnet.",
    title: "Was öffnet Türen?",
    question: "Ich habe Zähne, beisse aber nicht. Ich drehe mich im Schloss und öffne Türen. Was bin ich? Schreibe das Wort mit UE statt Ü.",
    answer: "U0NITFVFU1NFTA==",
    hash: "d8785a6e",
    tips: ["Du trägst mich oft am Schlüsselbund.", "Mein Name beginnt mit SCH und endet auf SEL."],
    note: "Auf dem Schlüssel steht ein kleines M. Er passt zum Schloss des Laternenraums, in dem Milo arbeitet."
  },
  {
    type: "Farbfolge",
    story: "Im Laternenraum blinken drei Lampen. Die Farbreihenfolge wiederholt sich – und auf dem Tisch liegt gelbes Wachs.",
    title: "Die Lichtfolge",
    question: "Die Folge wiederholt sich: ROT, BLAU, GELB, ROT, BLAU, ... Welche Farbe kommt als Nächstes?",
    visual: "🔴  🔵  🟡  🔴  🔵  ?",
    answer: "R0VMQg==",
    hash: "72520a37",
    tips: ["Vergleiche die ersten drei Lampen mit den nächsten drei Plätzen.", "Der gesuchte Farbname beginnt mit G."],
    note: "Beweis 3: Das gelbe Wachs stammt aus Milos Laternenwerkstatt. Zusammen mit Faser und M-Signatur wird die Spur stärker."
  },
  {
    type: "Emoji-Bilderrätsel",
    story: "Eine Skizze auf der Werkbank zeigt einen Schneemann. Sein Besen weist auf eine verschiebbare Tafel neben dem Hinterausgang.",
    title: "Setze die Bilder zusammen",
    question: "❄️ steht für SCHNEE und 👨 steht für MANN. Welches zusammengesetzte Wort entsteht?",
    visual: "❄️  +  👨",
    answer: "U0NITkVFTUFOTg==",
    hash: "70e5e685",
    tips: ["Lies zuerst das Wort für die Schneeflocke.", "Verbinde SCHNEE und MANN ohne Leerzeichen."],
    note: "Der Schneemann steht am Hinterausgang. Dort wurde in der Sabotagenacht ein Transportwagen abgestellt."
  },
  {
    type: "Interaktiver Schieberegler",
    story: "Die Tafel am Hinterausgang lässt sich nur mit einer Zahl einstellen. Auf ihr sind die vorbereiteten Laternen verzeichnet.",
    title: "Stelle den Regler ein",
    question: "Zähle die Buchstaben im Wort KERZEN. Stelle den Regler auf diese Anzahl und tippe dieselbe Zahl als Antwort ein.",
    interaction: "slider",
    answer: "Ng==",
    hash: "330ca589",
    tips: ["Der Regler geht von 0 bis 9.", "Zähle jeden Buchstaben in KERZEN genau einmal."],
    note: "Sechs Laternen wurden aus dem Lager in Richtung Milo's Werkbank gebracht."
  },
  {
    type: "Falsche Fährte · Hinweisprüfung",
    story: "Die rote Notiz taucht erneut auf und behauptet, die 9 sei der Schlusscode. Vergleiche sie mit der falschen Spur aus Türchen 9.",
    title: "Prüfe die falsche Code-Spur",
    question: "Löse zuerst Türchen 9. Welche Zahl stand auf dem absichtlich falschen Zettel? Antworte nur mit der Zahl.",
    requires: [9],
    answer: "OQ==",
    hash: "3c0cb3b4",
    tips: ["Öffne die Notiz zu Türchen 9.", "Die Zahl steht ausdrücklich als ungeprüfte Spur in deinem Notizbuch."],
    note: "Die 9 war eine bewusst gelegte falsche Fährte. Jemand wollte dich vom Laternenraum weglocken."
  },
  {
    type: "Logikrätsel",
    story: "Drei Helfer haben ihre Ankunftszeit am Startplatz notiert. Vergleiche die Reihenfolge mit dem Wachbuch.",
    title: "Wer kam zuletzt?",
    question: "Milo kam vor Tilda an. Tilda kam vor Bruno an. Wer kam zuletzt?",
    answer: "QlJVTk8=",
    hash: "0fa3c53f",
    tips: ["Ordne die beiden Aussagen zu einer einzigen Reihe.", "Die Reihenfolge lautet Milo, Tilda, dann die gesuchte Person."],
    note: "Bruno kam nach der ersten Störung an. Sein protokollierter Zeitpunkt passt zum Wachbuch und schliesst ihn als Täter aus."
  },
  {
    type: "Zahlenreihe · Code-Baustein",
    story: "Im letzten Paketlager sind Quadratzahlen in den Schnee gezeichnet. Die nächste Zahl verweist auf eine Kiste mit einem persönlichen Brief.",
    title: "Die Quadratzahlen",
    question: "Welche Zahl folgt: 1, 4, 9, 16, ...?",
    visual: "1×1   ·   2×2   ·   3×3   ·   4×4   ·   ?",
    answer: "MjU=",
    hash: "88f291a0",
    tips: ["Die Folge entsteht durch 1×1, 2×2, 3×3 und so weiter.", "Die nächste Rechnung ist 5×5."],
    note: "In Kiste 25 liegt ein Brief von Milo. Die blaue Faser, das M und das gelbe Wachs führen nun alle zu ihm."
  },
  {
    type: "Finale: Wer steckt dahinter?",
    story: "Am 24. Dezember öffnet sich die letzte Tür. Die Beweise aus Türchen 6, 12, 18 und 23 zeigen auf eine Person. Wer hat die Weihnachtsvorbereitungen absichtlich verzögert?",
    title: "Nenne die verantwortliche Person",
    question: "Prüfe die blaue Faser, die M-Signatur, das gelbe Wachs und den Brief aus Kiste 25. Welcher Name aus der Fallakte passt zu allen Hinweisen?",
    requires: [6, 12, 18, 23],
    answer: "TUlMTw==",
    hash: "3024bad6",
    tips: ["Vergleiche die vier Beweise mit den drei Profilen in Türchen 1.", "Nur eine Person trägt den blauen Schal, hat ein M auf der Notiz und arbeitet mit gelbem Wachs."],
    note: "Milo gesteht: Er wollte die Abreise verzögern, weil er Angst hatte, nach dem Fest allein zurückzubleiben. Niemand war in Gefahr; die anderen laden ihn ein, die Reise mit ihnen zu machen.",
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
  puzzles: "weihnachtswerkstatt-puzzlefortschritt",
  language: "weihnachtswerkstatt-language",
  best: "weihnachtswerkstatt-best"
};

let openedDoors = loadOpenedDoors();
let puzzleProgress = loadPuzzleProgress();
let language = loadLanguage();
let teacherMode = loadTeacherMode();
let snowflakes = [];
let pointer = { x: -1000, y: -1000 };
let snowWidth = 0;
let snowHeight = 0;
let currentDoor = null;
let switchStates = [false, false, false];
let timerHandle = null;
const endingScene = document.querySelector("#ending-scene");
const teacherPinHash = "0f76b165";

const translations = {
  de: {
    languageLabel: "Sprache", teacherModeButton: "Lehrermodus",
    banner: "✨ Eine kleine tägliche Überraschung ✨", calendarTitle: "Adventskalender",
    calendarIntro: "Öffne jeden Tag ein Türchen und lass dich überraschen.",
    countdownTitle: "Dein Weihnachtscountdown",
    calendarHint: "Wähle ein Türchen für seine Überraschung, sein Zitat und Level.",
    puzzleIntroTitle: "🗝️ Das Rätsel der Weihnachtswerkstatt",
    puzzleIntroBody: "Hinter jedem Türchen wartet ein neues Rätsel. Löse es, sammle Hinweise im Notizbuch und setze am 24. Dezember den Schlusscode zusammen.",
    mindsetTitle: "Dein Mindset-Gedanke",
    mindsetAttribution: "Ein kleiner Weihnachtsgedanke für dich",
    backToCalendar: "← Zurück zum Adventskalender", lockedEyebrow: "🔒 Noch verschlossen",
    lockedTitle: "Dieses Türchen ist noch nicht dran.",
    lockedBody: "Es wird am passenden Dezembertag freigeschaltet.",
    calendarButton: "Zum Kalender", gameEyebrow: "🗝️ Das Rätsel der Weihnachtswerkstatt",
    caseFileTitle: "Werkstatt-Akte", gameSubtitle: "Lies die Akte, löse das Rätsel und sichere einen Hinweis.",
    scoreLabel: "Punkte", solvedLabel: "Gelöst", timeLabel: "Zeit", bestLabel: "Bestwert",
    scoreRules: "100 Punkte pro Rätsel; jeder Tipp kostet 20, jeder Fehlversuch 5 Punkte (mindestens 25). Aufgedeckte Lösungen geben keine Punkte.",
    teacherModeActive: "Lehrermodus aktiv – kein Spielfortschritt wird verändert.",
    previousDoor: "← Vorheriges", showSolution: "Lösung anzeigen", nextDoor: "Nächstes →",
    storyHeading: "Aus dem Werkstatt-Tagebuch", answerLabel: "Deine Antwort",
    checkAnswer: "Prüfen", smallHint: "Kleiner Tipp", bigHint: "Großer Tipp",
    showAnswer: "Lösung zeigen", notebookTitle: "Notizbuch",
    notebookIntro: "Hier bleiben deine Hinweise erhalten.",
    resetGame: "Spiel zurücksetzen", endingEyebrow: "✨ Die Werkstatt ist gerettet ✨",
    endingTitle: "Frohe Weihnachten!",
    endingCopy: "Milo gesteht, dass er die Vorbereitungen verzögert hat, weil er nicht allein zurückbleiben wollte. Alle helfen ihm, sich als Teil des Teams zu fühlen.",
    footerCredit: "Gemacht von Lucy Maeder und Jenny Widmer · KV Liestal BL",
    answerEmpty: "Schreibe zuerst eine Antwort hinein.",
    answerLength: "Der Schlusscode hat vier bis sechs Zeichen.",
    answerWrong: "Das ist noch nicht richtig. Versuch es erneut – Fehlversuch {tries} von 5.",
    answerCorrect: "Richtig! Der Hinweis wurde im Notizbuch gespeichert.",
    answerRevealed: "Lösung gezeigt – der Hinweis liegt jetzt im Notizbuch.",
    dependency: "Löse zuerst {doors}. Der benötigte Hinweis steht danach im Notizbuch.",
    teacherPrompt: "Lehrer-PIN eingeben:",
    teacherIncorrect: "Der PIN stimmt nicht.",
    teacherSolution: "Lösung: {answer}",
    teacherOnly: "Lehrermodus aktiv – Rätsel und Story können ohne Wertung durchgeklickt werden.",
    teacherUnlock: "Lehrermodus entsperren", teacherDisable: "Lehrermodus beenden",
    resetConfirm: "Alle gelösten Rätsel, Tipps und Notizbucheinträge zurücksetzen?",
    notebookEmpty: "Noch keine Hinweise. Löse ein Rätsel, um den ersten Eintrag zu finden.",
    hintSmall: "Kleiner Tipp", hintBig: "Großer Tipp",
    puzzleDoor: "Türchen {number}", requires: "Benötigt Türchen {doors}",
    finalCode: "Schlusscode · 4 Zeichen", answerFinal: "Dein Schlusscode",
    answerLabelNormal: "Deine Antwort", opened: "öffnen", locked: "noch verschlossen",
    doorsCount: "{count}/24 Hinweise", scoreboardLabel: "Spielstand", levelWord: "Level"
  },
  fr: {
    languageLabel: "Langue", teacherModeButton: "Mode enseignant",
    banner: "✨ Une petite surprise chaque jour ✨", calendarTitle: "Calendrier de l’Avent",
    calendarIntro: "Ouvre une case chaque jour et laisse-toi surprendre.",
    countdownTitle: "Ton compte à rebours de Noël",
    calendarHint: "Choisis une case pour découvrir sa surprise, sa citation et son niveau.",
    puzzleIntroTitle: "🗝️ Le mystère de l’atelier de Noël",
    puzzleIntroBody: "Une nouvelle énigme t’attend derrière chaque case. Résous-les, rassemble les indices dans ton carnet et trouve le code final le 24 décembre.",
    mindsetTitle: "Une pensée positive",
    mindsetAttribution: "Une petite pensée de Noël pour toi",
    backToCalendar: "← Retour au calendrier de l’Avent", lockedEyebrow: "🔒 Pas encore ouvert",
    lockedTitle: "Cette case n’est pas encore disponible.",
    lockedBody: "Elle s’ouvrira le jour correspondant en décembre.",
    calendarButton: "Voir le calendrier", gameEyebrow: "🗝️ Le mystère de l’atelier de Noël",
    caseFileTitle: "Dossier de l’atelier", gameSubtitle: "Lis le dossier, résous l’énigme et trouve un indice.",
    scoreLabel: "Points", solvedLabel: "Résolues", timeLabel: "Temps", bestLabel: "Record",
    scoreRules: "100 points par énigme ; chaque indice coûte 20 points et chaque erreur 5 (minimum 25). Une réponse révélée ne rapporte aucun point.",
    teacherModeActive: "Mode enseignant actif – ta progression ne sera pas modifiée.",
    previousDoor: "← Précédente", showSolution: "Afficher la solution", nextDoor: "Suivante →",
    storyHeading: "Extrait du journal de l’atelier", answerLabel: "Ta réponse",
    checkAnswer: "Vérifier", smallHint: "Petit indice", bigHint: "Grand indice",
    showAnswer: "Afficher la réponse", notebookTitle: "Carnet d’indices",
    notebookIntro: "Tes indices restent enregistrés ici.",
    resetGame: "Réinitialiser le jeu", endingEyebrow: "✨ L’atelier est sauvé ✨",
    endingTitle: "Joyeux Noël !",
    endingCopy: "Milo avoue avoir retardé les préparatifs parce qu’il avait peur de rester seul après la fête. Les autres lui montrent qu’il fait partie de l’équipe.",
    footerCredit: "Créé par Lucy Maeder et Jenny Widmer · KV Liestal BL",
    answerEmpty: "Saisis d’abord une réponse.",
    answerLength: "Le code final contient de quatre à six caractères.",
    answerWrong: "Ce n’est pas encore ça. Réessaie – erreur {tries} sur 5.",
    answerCorrect: "Bonne réponse ! L’indice a été ajouté au carnet.",
    answerRevealed: "Réponse révélée – l’indice est dans le carnet.",
    dependency: "Résous d’abord {doors}. L’indice nécessaire sera ensuite dans le carnet.",
    teacherPrompt: "Saisis le code enseignant :",
    teacherIncorrect: "Le code n’est pas correct.",
    teacherSolution: "Solution : {answer}",
    teacherOnly: "Mode enseignant actif – parcours les énigmes et l’histoire sans modifier le score.",
    teacherUnlock: "Activer le mode enseignant", teacherDisable: "Quitter le mode enseignant",
    resetConfirm: "Réinitialiser toutes les énigmes, les astuces et les indices du carnet ?",
    notebookEmpty: "Aucun indice pour le moment. Résous une énigme pour commencer.",
    hintSmall: "Petit indice", hintBig: "Grand indice",
    puzzleDoor: "Case {number}", requires: "Nécessite la case {doors}",
    finalCode: "Code final · 4 caractères", answerFinal: "Ton code final",
    answerLabelNormal: "Ta réponse", opened: "ouvrir", locked: "pas encore ouverte",
    doorsCount: "{count}/24 indices", scoreboardLabel: "Résultat", levelWord: "Niveau"
  },
  en: {
    languageLabel: "Language", teacherModeButton: "Teacher mode",
    banner: "✨ A little surprise every day ✨", calendarTitle: "Advent Calendar",
    calendarIntro: "Open a door each day and see what’s waiting for you.",
    countdownTitle: "Your Christmas countdown",
    calendarHint: "Choose a door for its surprise, quote and level.",
    puzzleIntroTitle: "🗝️ The Christmas Workshop Mystery",
    puzzleIntroBody: "A new puzzle waits behind every door. Solve them, collect clues in your notebook and work out the final code on December 24.",
    mindsetTitle: "A thought for you",
    mindsetAttribution: "A little Christmas thought for you",
    backToCalendar: "← Back to the Advent Calendar", lockedEyebrow: "🔒 Still locked",
    lockedTitle: "This door is not available yet.",
    lockedBody: "It will open on its date in December.",
    calendarButton: "Go to calendar", gameEyebrow: "🗝️ The Christmas Workshop Mystery",
    caseFileTitle: "Workshop case file", gameSubtitle: "Read the case, solve the puzzle and secure a clue.",
    scoreLabel: "Points", solvedLabel: "Solved", timeLabel: "Time", bestLabel: "Best",
    scoreRules: "100 points per puzzle; each hint costs 20 and each wrong attempt costs 5 (minimum 25). Revealed answers earn no points.",
    teacherModeActive: "Teacher mode is active – game progress will not be changed.",
    previousDoor: "← Previous", showSolution: "Show solution", nextDoor: "Next →",
    storyHeading: "From the workshop diary", answerLabel: "Your answer",
    checkAnswer: "Check", smallHint: "Small hint", bigHint: "Big hint",
    showAnswer: "Show answer", notebookTitle: "Notebook",
    notebookIntro: "Your clues are kept here.",
    resetGame: "Reset game", endingEyebrow: "✨ The workshop is saved ✨",
    endingTitle: "Merry Christmas!",
    endingCopy: "Milo admits that he delayed preparations because he was afraid of being left alone after the celebration. The others help him feel part of the team.",
    footerCredit: "Made by Lucy Maeder and Jenny Widmer · KV Liestal BL",
    answerEmpty: "Enter an answer first.",
    answerLength: "The final code has four to six characters.",
    answerWrong: "Not quite. Try again – attempt {tries} of 5.",
    answerCorrect: "Correct! The clue has been added to your notebook.",
    answerRevealed: "Answer revealed – the clue is now in your notebook.",
    dependency: "Solve {doors} first. The required clue will then be in your notebook.",
    teacherPrompt: "Enter the teacher PIN:",
    teacherIncorrect: "That PIN is incorrect.",
    teacherSolution: "Solution: {answer}",
    teacherOnly: "Teacher mode is active – browse the puzzles and story without affecting the score.",
    teacherUnlock: "Unlock teacher mode", teacherDisable: "Exit teacher mode",
    resetConfirm: "Reset all solved puzzles, hints and notebook entries?",
    notebookEmpty: "No clues yet. Solve a puzzle to find your first entry.",
    hintSmall: "Small hint", hintBig: "Big hint",
    puzzleDoor: "Door {number}", requires: "Requires door {doors}",
    finalCode: "Final code · 4 characters", answerFinal: "Your final code",
    answerLabelNormal: "Your answer", opened: "open", locked: "still locked",
    doorsCount: "{count}/24 clues", scoreboardLabel: "Scoreboard", levelWord: "Level"
  }
};

const localizedAnswerHashes = {
  fr: [
    "a1e76bd9", "b62c9597", "91e39541", "25877042", "bdf37d07", "04a9e92b",
    "7672098f", "6cc00873", "85f04e50", "96384c00", "330ca589", "6c9a58d4",
    "3d0cb547", "251a4b30", "6833d62f", "350ca8af", "5c6a678d", "38960686",
    "dfefdcab", "330ca589", "3c0cb3b4", "0fa3c53f", "88f291a0", "3024bad6"
  ],
  en: [
    "cb1194a9", "e798404f", "91e39541", "ab62935c", "81d67b32", "7eb0225f",
    "7672098f", "0e8d6471", "85f04e50", "c864bdaf", "330ca589", "ca131d2d",
    "3d0cb547", "e9efca05", "6833d62f", "350ca8af", "accae4cc", "b0abcf49",
    "d7a88b3e", "330ca589", "3c0cb3b4", "0fa3c53f", "88f291a0", "3024bad6"
  ]
};

const localizedAnswers = {
  fr: [
    "UE9SVEU=", "RlJPSUQ=", "NDg=", "VkVSVA==", "TkVJR0U=", "UlVET0xG",
    "Q09VUkFHRQ==", "RVRPSUxF", "MzI=", "Q0FERUFV", "Ng==", "R0lWUkU=",
    "OA==", "SElCT1U=", "MTAx", "MA==", "Q0xF", "SkFVTkU=",
    "Qk9OSE9NTUUgREUgTkVJR0U=", "Ng==", "OQ==", "QlJVTk8=", "MjU=", "TUlMTw=="
  ],
  en: [
    "RE9PUg==", "Q09MRA==", "NDg=", "R1JFRU4=", "U05PVw==", "UlVET0xQSA==",
    "Q09VUkFHRQ==", "U1RBUg==", "MzI=", "R0lGVA==", "Ng==", "RlJPU1Q=",
    "OA==", "T1dM", "MTAx", "MA==", "S0VZ", "WUVMTE9X",
    "U05PV01BTg==", "Ng==", "OQ==", "QlJVTk8=", "MjU=", "TUlMTw=="
  ]
};

const localizedPuzzles = {
  fr: [
    { type: "Décalage César", story: "Les plans de vol ont été mélangés et la cloche de départ s’est tue. Un message codé près de l’entrée donne le premier indice.", title: "Lettres décalées", question: "Chaque lettre a avancé de trois places dans l’alphabet. Recule de trois places et lis le mot.", visual: "SRUWH", tips: ["S redevient P en reculant de trois lettres.", "Le mot désigne une entrée."], note: "Dossier : trois assistants travaillaient dans l’atelier : Milo, gardien des lanternes au foulard bleu ; Tilda, responsable des itinéraires aux gants verts ; et Bruno, mécanicien des cloches aux gants rouges." },
    { type: "Code Morse", story: "L’atelier est étrangement froid. Une carte en Morse indique ce qui est arrivé au poêle magique.", title: "Le message du poêle", question: "Déchiffre le message en Morse. Les espaces séparent les lettres : ..-. = F, .-. = R, --- = O, .. = I, -.. = D.", visual: "..-.   .-.   ---   ..   -..", tips: ["Lis une suite de signes à la fois.", "Les cinq lettres décrivent la température du poêle."], note: "Le poêle a été refroidi volontairement. Les trois suspects connaissaient la chaufferie." },
    { type: "Suite de nombres", story: "Devant les caisses verrouillées, des empreintes forment la suite 3, 6, 12 et 24. Quelqu’un a fait plusieurs allers-retours.", title: "La piste qui grandit", question: "Quel nombre vient ensuite : 3, 6, 12, 24, ... ?", visual: "3 → 6 → 12 → 24 → ?", tips: ["Compare deux nombres voisins.", "Chaque nombre est multiplié par deux."], note: "La piste compte 48 empreintes et mène du stockage des caisses vers la salle des lanternes." },
    { type: "Énigme logique", story: "La clé de la salle des cartes se trouve dans une caisse rouge, bleue ou verte. Deux affirmations doivent permettre de la retrouver.", title: "Quelle caisse ?", question: "L’elfe dit : « La clé n’est pas dans la caisse rouge. » Le renne dit : « Elle est dans la caisse bleue. » Une seule affirmation est vraie. De quelle couleur est la caisse ?", tips: ["Teste chaque couleur et compte les affirmations vraies.", "Rouge en donne zéro, bleu deux. Essaie vert."], note: "La caisse verte contient une carte déchirée. Les trajets rouge et bleu sont des leurres." },
    { type: "Anagramme", story: "La carte déchirée indique le hangar à traîneaux. Un indice est écrit en désordre sur un sac marqué de traces fraîches.", title: "Lettres dans la neige", question: "Remets ces lettres dans l’ordre pour former un mot : E I G N E.", tips: ["C’est quelque chose qui peut tomber du ciel en hiver.", "Le mot commence par N et contient deux E."], note: "La piste mène au garage des rennes. Rudolf remarque une fibre sur le harnais." },
    { type: "Culture de Noël", story: "Rudolf examine le harnais du traîneau. Un fil de laine bleue s’y est accroché, de la même couleur que le foulard de Milo.", title: "Le guide du traîneau", question: "Comment s’appelle le renne au nez rouge ? Écris son nom.", tips: ["Son nom commence par R.", "Il guide le traîneau du Père Noël."], note: "Preuve 1 : une fibre bleue était accrochée au traîneau. Milo porte le foulard bleu ; Tilda et Bruno portent des gants verts et rouges." },
    { type: "Acrostiche", story: "Un poème est caché parmi les outils. Ses initiales forment une qualité utile pour continuer l’enquête.", title: "Lis les premières lettres", question: "Prends la première lettre de chaque ligne et assemble-les.", visual: "Courage au cœur de la nuit.\nOuvre les yeux sur les détails.\nUn pas mène au suivant.\nReste attentif aux indices.\nAucun effort n’est inutile.\nGarde confiance en toi.\nEnsemble, la lumière revient.", tips: ["Regarde le début des lignes.", "Les initiales forment une qualité dont tu as besoin."], note: "Le poème demande du courage et était attaché avec de la laine bleue. Souviens-toi du lien avec le foulard de Milo." },
    { type: "Écriture miroir", story: "Au dos du poème, une phrase est écrite à l’envers. Elle désigne un symbole sur le plan de l’atelier.", title: "L’écriture miroir", question: "Lis les lettres de droite à gauche : E L I O T E.", visual: "E L I O T E", tips: ["Commence par la dernière lettre.", "Ce mot brille dans le ciel."], note: "L’étoile indique la fenêtre près de la salle des lanternes, d’où l’on voit le départ et les entrées." },
    { type: "Énigme en images", story: "Une carte de comptage montre des cadeaux et des étoiles. Une note rouge affirme que le nombre 9 est le code décisif.", title: "Compte les symboles", question: "Écris d’abord le nombre de cadeaux, puis le nombre d’étoiles, sans espace.", visual: "🎁 ⭐ 🎁 🎁 ⭐", tips: ["Compte séparément chaque symbole.", "Il y a trois cadeaux et deux étoiles."], note: "Fausse piste : la note rouge prétend que 9 fait partie du code final. Garde cette information en tête, mais ne lui fais pas confiance." },
    { type: "Motif", story: "La cloche de départ a été mise en sourdine. Le registre de livraison indique quand les paquets ont été réorganisés.", title: "Que vient-il ensuite ?", question: "Suis le motif : 🔔 🎁 | 🔔🔔 🎁 | 🔔🔔🔔 🎁 | 🔔🔔🔔🔔 | ?", visual: "Le nombre de cloches augmente ; un cadeau termine chaque groupe.", tips: ["Le nombre de cloches augmente de un.", "Après quatre cloches, le cadeau revient."], note: "Les paquets ont été réorganisés juste avant le 6 décembre, la nuit où le poêle s’est refroidi." },
    { type: "Culture de Noël", story: "Le registre de garde indique la nuit de la première perturbation. Une botte de Saint-Nicolas rappelle la date.", title: "La Saint-Nicolas", question: "À quelle date fête-t-on traditionnellement la Saint-Nicolas en décembre ? Réponds avec le nombre uniquement.", tips: ["La date tombe durant la première semaine de décembre.", "C’est le lendemain du 5 décembre."], note: "La première tentative a eu lieu le soir de la Saint-Nicolas. Les trois assistants étaient présents." },
    { type: "Code Morse", story: "Une deuxième lettre en Morse était cachée dans le registre. Son alphabet est indiqué au verso.", title: "La lettre givrée", question: "Déchiffre le code : G = --., I = .., V = ...-, R = .-., E = . Les espaces séparent les lettres.", visual: "--.   ..   ...-   .-.   .", tips: ["Traduis chaque groupe en respectant l’ordre.", "Le mot décrit une fine couche de glace."], note: "Preuve 2 : un grand M est inscrit près du message. Dans le dossier, seul Milo porte ce prénom." },
    { type: "Suite de nombres", story: "Un nombre est inscrit dans le carnet de mission près du plan de la salle des lanternes.", title: "La suite des lapins", question: "Complète la suite : 1, 1, 2, 3, 5, ...", visual: "1 + 1 = 2 · 1 + 2 = 3 · 2 + 3 = 5", tips: ["Additionne les deux nombres précédents.", "Le calcul suivant est 3 + 5."], note: "La suite mène à huit empreintes devant la salle des lanternes. Elles correspondent à la fibre du harnais." },
    { type: "Décalage César", story: "Une chouette a vu quelqu’un près des lanternes pendant la nuit. Une inscription codée se trouve sur la porte.", title: "Recule de deux lettres", question: "Recule chaque lettre de deux places dans l’alphabet. Déchiffre J K D Q W.", visual: "J K D Q W", tips: ["Applique le même décalage à chaque lettre.", "C’est un oiseau nocturne."], note: "La chouette a aperçu un foulard bleu près des lanternes. Cela correspond à Milo, mais ne suffit pas à le prouver." },
    { type: "Énigme à interrupteurs", story: "Une archive derrière la salle des lanternes contient trois interrupteurs. Le registre indique la combinaison qui ouvre le compartiment.", title: "Règle les interrupteurs", question: "Mets les interrupteurs gauche et droite sur ON, celui du milieu sur OFF. Saisis ensuite les trois états de gauche à droite : 1 signifie ON, 0 signifie OFF.", tips: ["Appuie sur les interrupteurs pour changer leur état.", "La combinaison est : gauche ON, milieu OFF, droite ON."], note: "L’archive confirme la combinaison 101. Garde-la en mémoire pour vérifier la piste rouge." },
    { type: "Vérification d’une fausse piste", story: "Le registre réfute la piste rouge. Utilise la combinaison du casse-tête précédent pour trouver le chiffre du milieu.", title: "Utilise ton carnet", question: "Résous d’abord la case 15. Quel est le chiffre du milieu dans la combinaison notée ?", tips: ["Consulte l’indice de la case 15 dans ton carnet.", "La combinaison a trois chiffres ; cherche le deuxième."], note: "La note rouge a été ajoutée après coup. La piste de la case 9 était volontairement trompeuse." },
    { type: "Devinette", story: "Le compartiment contient une vieille clé en laiton. Une devinette explique ce qu’elle ouvre.", title: "Qu’est-ce qui ouvre les portes ?", question: "J’ai des dents mais je ne mords pas. Je tourne dans une serrure et ouvre les portes. Qui suis-je ?", tips: ["On me porte souvent sur un anneau.", "Je suis en métal et j’ouvre les serrures."], note: "Un petit M est gravé sur la clé. Elle ouvre la salle des lanternes où travaille Milo." },
    { type: "Suite de couleurs", story: "Trois lampes clignotent dans la salle des lanternes. De la cire jaune se trouve sur la table.", title: "La séquence lumineuse", question: "La séquence se répète : ROUGE, BLEU, JAUNE, ROUGE, BLEU, ... Quelle couleur vient ensuite ?", visual: "🔴 🔵 🟡 🔴 🔵 ?", tips: ["Compare les trois premières lampes aux suivantes.", "La couleur recherchée est JAUNE."], note: "Preuve 3 : la cire jaune vient de l’atelier des lanternes de Milo. Avec la fibre et le M, les indices se recoupent." },
    { type: "Énigme en images", story: "Un dessin sur l’établi montre un bonhomme de neige. Son balai pointe vers un panneau près de la sortie arrière.", title: "Assemble les images", question: "❄️ représente la NEIGE et 👨 représente un HOMME. Quel mot composé obtiens-tu ?", visual: "❄️ + 👨", tips: ["Lis d’abord le mot qui désigne les flocons.", "Assemble NEIGE et HOMME en un seul mot."], note: "Le bonhomme de neige se trouve près de la sortie arrière. Un chariot y a été déplacé durant la nuit." },
    { type: "Curseur interactif", story: "Le panneau de la sortie arrière ne s’ouvre qu’avec le bon réglage. Il indique le nombre de lanternes préparées.", title: "Règle le curseur", question: "Compte les lettres du mot BOUGIE. Place le curseur sur ce nombre et saisis le même nombre.", tips: ["Le curseur va de 0 à 9.", "Compte chaque lettre de BOUGIE."], note: "Six lanternes ont été déplacées de l’entrepôt vers l’établi de Milo." },
    { type: "Vérification d’une fausse piste", story: "La note rouge réapparaît et affirme que 9 est le code final. Compare-la à la fausse piste de la case 9.", title: "Vérifie la fausse piste", question: "Résous d’abord la case 9. Quel nombre était écrit sur la note volontairement trompeuse ?", tips: ["Consulte la note de la case 9 dans ton carnet.", "Le nombre est mentionné comme une fausse piste."], note: "Le 9 était une fausse piste délibérée. Quelqu’un voulait t’éloigner de la salle des lanternes." },
    { type: "Énigme logique", story: "Les trois suspects ont noté leur heure d’arrivée au départ. Compare leurs témoignages au registre.", title: "Qui est arrivé en dernier ?", question: "Milo est arrivé avant Tilda. Tilda est arrivée avant Bruno. Qui est arrivé en dernier ?", tips: ["Relie les deux affirmations dans l’ordre.", "L’ordre est Milo, Tilda, puis la personne recherchée."], note: "Bruno est arrivé après le premier incident. Son heure consignée correspond au registre et l’innocente." },
    { type: "Suite de nombres · indice final", story: "Des carrés parfaits sont dessinés dans la neige près du dernier entrepôt. Le nombre suivant désigne une caisse contenant une lettre personnelle.", title: "Les nombres carrés", question: "Quel nombre vient ensuite : 1, 4, 9, 16, ... ?", visual: "1×1 · 2×2 · 3×3 · 4×4 · ?", tips: ["La suite est formée par 1×1, 2×2, 3×3, etc.", "Le calcul suivant est 5×5."], note: "La caisse 25 contient une lettre de Milo. La fibre bleue, le M et la cire jaune mènent tous à lui." },
    { type: "Final : qui est responsable ?", story: "Le 24 décembre, la dernière porte s’ouvre. Les preuves des cases 6, 12, 18 et 23 désignent une personne. Qui a volontairement retardé les préparatifs ?", title: "Qui est responsable ?", question: "Vérifie la fibre bleue, la signature M, la cire jaune et la lettre de la caisse 25. Quel nom du dossier correspond à tous les indices ?", tips: ["Compare les preuves avec les profils de la case 1.", "Une seule personne porte un foulard bleu, signe M et travaille avec de la cire jaune."], note: "Milo avoue avoir retardé le départ parce qu’il avait peur de rester seul après la fête. Personne n’était en danger ; les autres l’invitent à partir avec eux.", final: true }
  ],
  en: [
    { type: "Caesar cipher", story: "The flight plans have been mixed up and the departure bell has fallen silent. A coded message by the entrance is the first clue.", title: "Shifted letters", question: "Each letter was moved three places forward in the alphabet. Move three places back and read the word.", visual: "GRRU", tips: ["G becomes D when you move back three places.", "The word names an entrance."], note: "Case file: three helpers worked in the workshop wing: Milo, the lantern keeper with a blue scarf; Tilda, the route planner with green gloves; and Bruno, the bell mechanic with red gloves." },
    { type: "Morse code", story: "The workshop is unusually cold. A Morse card says what someone did to the magical oven.", title: "The oven report", question: "Decode the Morse message. Spaces separate letters: C = -.-., O = ---, L = .-.., D = -..", visual: "-.-.   ---   .-..   -..", tips: ["Read one group of marks at a time.", "The four letters describe the oven’s temperature."], note: "The oven was deliberately cooled. All three suspects knew the way to the heating room." },
    { type: "Number sequence", story: "Footprints outside the locked crates form the sequence 3, 6, 12 and 24. Someone made several trips between deliveries.", title: "The growing trail", question: "What number comes next: 3, 6, 12, 24, ...?", visual: "3 → 6 → 12 → 24 → ?", tips: ["Compare each pair of neighbouring numbers.", "Each number is doubled."], note: "The trail counts 48 prints and leads from the crate storage towards the lantern room." },
    { type: "Logic puzzle", story: "A key to the map room is in a red, blue or green crate. Two statements should reveal which one to open.", title: "Which crate?", question: "The elf says, “The key is not in the red crate.” The reindeer says, “The key is in the blue crate.” Exactly one statement is true. What colour is the crate?", tips: ["Test each colour and count the true statements.", "Red gives zero true statements and blue gives two. Try green."], note: "The green crate holds a torn flight map. The red and blue routes are distractions." },
    { type: "Anagram", story: "The torn map points to the sleigh shed. A clue is written in a jumble on a sack with fresh tracks.", title: "Letters in the snow", question: "Rearrange these letters to make a winter word: W O N S.", tips: ["It can fall from the sky in winter.", "The answer has four letters."], note: "The snowy trail leads to the reindeer garage. Rudolph spots a fibre on the harness." },
    { type: "Christmas knowledge", story: "Rudolph checks the sleigh harness. A strand of blue wool is caught in it—the same colour as Milo’s scarf.", title: "The sleigh guide", question: "What is the name of the red-nosed reindeer?", tips: ["The name starts with R.", "This reindeer guides Santa’s sleigh."], note: "Evidence 1: a blue wool fibre was caught on the sleigh. Milo wears the blue scarf; Tilda and Bruno wear green and red gloves." },
    { type: "Acrostic", story: "A poem is hidden among the tools. Its first letters spell a quality that will help you investigate.", title: "Read the first letters", question: "Take the first letter of each line and put them together.", visual: "Courage carries us through.\nOpen your eyes to details.\nUse each clue carefully.\nRemember what you have learned.\nAlways keep asking questions.\nGo step by step.\nEveryone can help.", tips: ["Look at the beginning of each line.", "The initials spell a quality you need for this mystery."], note: "The poem asks for courage and was tied with blue wool. Remember the link to Milo’s scarf." },
    { type: "Mirror writing", story: "The back of the poem has a mirrored message. It points to a symbol on the workshop map.", title: "Mirror writing", question: "Read the letters from right to left: R A T S.", visual: "R A T S", tips: ["Start with the last letter.", "It shines in the night sky."], note: "The star marks a window beside the lantern room, overlooking the departure point and entrances." },
    { type: "Emoji picture puzzle", story: "A tally card shows presents and stars. A red note claims that the number 9 is the important code.", title: "Count the symbols", question: "Write the number of presents first, then the number of stars, with no spaces.", visual: "🎁 ⭐ 🎁 🎁 ⭐", tips: ["Count each kind of symbol separately.", "There are three presents and two stars."], note: "False lead: the red note claims 9 belongs in the final code. Keep it in mind, but do not trust it yet." },
    { type: "Pattern puzzle", story: "The departure bell was silenced. A delivery log shows when someone rearranged the package groups.", title: "What comes next?", question: "Follow the pattern: 🔔 🎁 | 🔔🔔 🎁 | 🔔🔔🔔 🎁 | 🔔🔔🔔🔔 | ?", visual: "The bells increase; one present ends each group.", tips: ["The number of bells increases by one.", "After four bells, the present returns."], note: "The package groups were rearranged just before December 6, the night the oven cooled." },
    { type: "Christmas knowledge", story: "The watch log marks the night of the first disturbance. A nearby stocking hints at the date.", title: "Saint Nicholas Day", question: "On which December day is Saint Nicholas Day traditionally celebrated? Enter only the number.", tips: ["It falls during the first week of December.", "It comes just after December 5."], note: "The first sabotage attempt happened on Saint Nicholas Day. All three helpers were in the building." },
    { type: "Morse code", story: "A second Morse letter was hidden in the watch log. The key to its alphabet is on the back.", title: "The frosty message", question: "Decode the message: F = ..-., R = .-., O = ---, S = ..., T = -. Spaces separate letters.", visual: "..-.   .-.   ---   ...   -", tips: ["Translate each group in order.", "The word describes very cold weather."], note: "Evidence 2: a large M is written beside the message. Only Milo in the case file has a name beginning with M." },
    { type: "Number sequence", story: "A number sequence is written in the mission log beside a sketch of the lantern room.", title: "The rabbit sequence", question: "Complete the sequence: 1, 1, 2, 3, 5, ...", visual: "1 + 1 = 2 · 1 + 2 = 3 · 2 + 3 = 5", tips: ["Add the previous two numbers.", "The next calculation is 3 + 5."], note: "The sequence leads to eight footprints outside the lantern room, matching the fibre on the harness." },
    { type: "Caesar cipher", story: "An owl saw someone near the lantern room at night. A coded message is written on the door.", title: "Two steps back", question: "Move each letter two places back in the alphabet. Decode Q Y N.", visual: "Q Y N", tips: ["Apply the same shift to every letter.", "It is a bird that is awake at night."], note: "The owl saw a blue scarf by the lantern room. That matches Milo, but is not proof on its own." },
    { type: "Interactive switch puzzle", story: "An archive behind the lantern room has three switches. The watch log records the sequence that opens the evidence drawer.", title: "Set the switches", question: "Turn the left and right switches ON and the middle one OFF. Enter the three states from left to right: 1 means ON, 0 means OFF.", tips: ["Tap a switch to change its state.", "Set left ON, middle OFF and right ON."], note: "The archive confirms the switch sequence 101. Remember it to check the red lead." },
    { type: "False-lead check", story: "The archive disproves the red trail. Use the switch sequence from the previous door to find its middle digit.", title: "Use your notebook", question: "Solve door 15 first. What is the middle digit in the switch sequence written there?", tips: ["Open the clue for door 15 in your notebook.", "The sequence has three digits; use the second."], note: "The red note was added later. The trail from door 9 was deliberately misleading." },
    { type: "Riddle", story: "The evidence drawer contains an old brass key. A riddle tells you what it opens.", title: "What opens doors?", question: "I have teeth but cannot bite. I turn in a lock and open doors. What am I?", tips: ["You might carry me on a ring.", "I am made of metal and open locks."], note: "A small M is engraved on the key. It fits the lantern room where Milo works." },
    { type: "Colour sequence", story: "Three lamps flash in the lantern room. Yellow wax is left on the table.", title: "The light sequence", question: "The sequence repeats: RED, BLUE, YELLOW, RED, BLUE, ... Which colour comes next?", visual: "🔴 🔵 🟡 🔴 🔵 ?", tips: ["Compare the first three lamps with the next three places.", "The missing colour is YELLOW."], note: "Evidence 3: the yellow wax comes from Milo’s lantern workshop. The fibre, M and wax now point to the same person." },
    { type: "Emoji picture puzzle", story: "A sketch on the workbench shows a snowman. Its broom points to a board beside the back exit.", title: "Join the pictures", question: "❄️ means SNOW and 👨 means MAN. What compound word do they make?", visual: "❄️ + 👨", tips: ["Read the word for the frozen flakes first.", "Join SNOW and MAN into one word."], note: "The snowman stands by the back exit. A trolley was moved there on the night of the sabotage." },
    { type: "Interactive slider", story: "The board at the back exit opens only at the right setting. It lists the prepared candles.", title: "Set the slider", question: "Count the letters in CANDLE. Set the slider to that number and enter the same number.", tips: ["The slider runs from 0 to 9.", "Count every letter in CANDLE."], note: "Six lanterns were moved from storage towards Milo’s workbench." },
    { type: "False-lead check", story: "The red note appears again and claims 9 is the final code. Compare it with the false clue from door 9.", title: "Check the false code", question: "Solve door 9 first. What number was written on the deliberately false note?", tips: ["Open the note for door 9 in your notebook.", "The number is explicitly marked as an unverified lead."], note: "The 9 was a deliberate false lead. Someone wanted to draw you away from the lantern room." },
    { type: "Logic puzzle", story: "The three suspects wrote down when they arrived at the departure point. Compare their order with the watch log.", title: "Who arrived last?", question: "Milo arrived before Tilda. Tilda arrived before Bruno. Who arrived last?", tips: ["Put both statements into one sequence.", "The order is Milo, Tilda, then the person you need."], note: "Bruno arrived after the first disturbance. His recorded time matches the watch log and clears him." },
    { type: "Number sequence · final clue", story: "Perfect squares are drawn in the snow by the last package store. The next number points to a crate with a personal letter.", title: "Square numbers", question: "What number comes next: 1, 4, 9, 16, ...?", visual: "1×1 · 2×2 · 3×3 · 4×4 · ?", tips: ["The sequence is made by 1×1, 2×2, 3×3 and so on.", "The next calculation is 5×5."], note: "Crate 25 holds a letter from Milo. The blue fibre, the M and the yellow wax all lead to him." },
    { type: "Final: who is responsible?", story: "On December 24, the last door opens. Evidence from doors 6, 12, 18 and 23 points to one person. Who deliberately delayed the Christmas preparations?", title: "Name the person", question: "Check the blue fibre, the M signature, the yellow wax and the letter from crate 25. Which name in the case file matches all the clues?", tips: ["Compare the evidence with the profiles on door 1.", "Only one person wears a blue scarf, signs with M and works with yellow wax."], note: "Milo admits he delayed the departure because he was afraid of being left alone after the celebration. Nobody was in danger; the others invite him to travel with them.", final: true }
  ]
};

const localizedSurprises = {
  fr: [
    ["La première bougie de l’Avent brille pour l’espoir.", "Même une petite lumière peut t’aider à voir le prochain pas."],
    ["Les rennes peuvent changer la couleur de leurs yeux en hiver.", "Tu peux changer tout en restant pleinement toi-même."],
    ["Pourquoi le biscuit se cache-t-il ? Il se sent tout émietté.", "Si tu te sens un peu en miettes, prends soin de toi avec douceur."],
    ["Le sapin peut briller de mille feux aujourd’hui.", "Tu n’as pas besoin de briller plus que les autres pour avoir de la valeur."],
    ["Installe-toi confortablement : une pause est aussi un cadeau.", "Respire profondément. Pour cet instant, cela suffit."],
    ["Un nouveau niveau du mystère de Noël t’attend.", "Chaque étape accomplie compte, pas seulement le meilleur score."],
    ["Tu brilles plus fort que l’étoile de Noël.", "Même les jours sombres, ta lumière peut briller."],
    ["Les chaussettes de Noël : la déco la plus douillette.", "Les petits moments de confort peuvent t’apporter de la chaleur."],
    ["Autrefois, les oranges étaient un cadeau de Noël précieux.", "Une petite attention peut faire plaisir, à offrir comme à recevoir."],
    ["Ding ding ! Une bonne nouvelle pourrait arriver aujourd’hui.", "Laisse les mots gentils résonner, même ceux que tu te dis."],
    ["Partager de la chaleur rend l’hiver plus doux.", "Tu as aussi le droit de recevoir la chaleur que tu offres."],
    ["Un nouveau niveau du mystère de Noël t’attend.", "Tu peux recommencer un niveau et avancer à ton rythme."],
    ["Un gant dit à l’autre : nous allons si bien ensemble !", "Les personnes qui te font du bien peuvent t’accompagner."],
    ["Le chocolat chaud est encore meilleur avec une pincée de magie.", "Offre-toi un instant où tu n’as rien à prouver."],
    ["La paix commence souvent par un mot gentil.", "Une relation paisible peut aussi inclure un non clair et bienveillant."],
    ["Le plus beau cadeau est le temps partagé.", "Un moment ensemble n’a pas besoin d’être parfaitement organisé."],
    ["Chaque flocon est une petite œuvre d’art.", "Comme les flocons, tu es unique."],
    ["Le traîneau t’emmène vers le prochain niveau.", "Tu peux recommencer aussi souvent que nécessaire."],
    ["Que lit l’elfe ? Une bibliothèque de lutins !", "Tu n’as pas à lire ton chapitre seul : demander de l’aide est courageux."],
    ["Un petit sourire peut illuminer toute une journée.", "Célèbre les petites choses : elles comptent aussi."],
    ["Conseil pâtisserie : une pincée d’amour dans chaque recette.", "Tu n’as pas besoin d’être parfait pour être digne d’amour."],
    ["Le chemin le plus rapide dans la neige ? Avec de l’élan !", "Si le chemin semble trop long, pense seulement au prochain pas."],
    ["Chante doucement ta chanson de Noël préférée.", "Fais de la place à ce qui t’apporte joie et calme."],
    ["La dernière case spéciale : retrouve la personne responsable.", "Ta valeur ne dépend pas d’un score ; sois fier de tes progrès."]
  ],
  en: [
    ["The first Advent candle shines for hope.", "Even a small light can help you see the next step."],
    ["Reindeer can change their eye colour in winter.", "You can change and still be completely yourself."],
    ["Why is the biscuit hiding? It feels crumby.", "If you feel a little crumby today, be gentle with yourself."],
    ["Let the Christmas tree sparkle a little brighter today.", "You do not have to outshine anyone to be valuable."],
    ["Get cosy: taking a break is a gift too.", "Take a deep breath. For this moment, that is enough."],
    ["A new level of the Christmas mystery is waiting.", "Every step you complete matters, not just the high score."],
    ["You shine brighter than the Christmas star.", "Your own light can shine even on dark days."],
    ["Christmas socks: the cosiest decoration of all.", "Small cosy moments can bring warmth and comfort."],
    ["Oranges were once a precious Christmas gift.", "A small act of kindness can brighten giving and receiving."],
    ["Ring ring! Today could bring good news.", "Let kind words stay with you, including the ones you tell yourself."],
    ["Sharing warmth makes winter brighter.", "You deserve to receive the warmth you share."],
    ["A new level of the Christmas mystery is waiting.", "You can restart a level and continue at your own pace."],
    ["One glove says to the other: we fit together!", "People who are good for you can be part of your journey."],
    ["Cocoa tastes best with a pinch of Christmas magic.", "Give yourself a moment when you do not have to achieve anything."],
    ["Peace often begins with a kind word.", "A peaceful relationship can include a clear, kind no."],
    ["The best gift is time spent together.", "Time together does not have to be perfectly planned."],
    ["Every snowflake is a little work of art.", "Like snowflakes, you are one of a kind."],
    ["The sleigh takes you to the next mystery level.", "You can start over as often as you need."],
    ["What does an elf read? A shelf-help book!", "You do not have to read your chapter alone—asking for help is brave."],
    ["A small smile can brighten a whole day.", "Celebrate the little things. They matter too."],
    ["Baking tip: add a pinch of love to every recipe.", "You do not have to be perfect to be worthy of love."],
    ["The quickest way through snow? With a little momentum!", "If the road feels too long, focus only on the next step."],
    ["Hum your favourite Christmas song today.", "Make room for what brings you joy and calm."],
    ["The final special door: find out who is responsible.", "Your worth is not a high score. You can still be proud of your progress."]
  ]
};

const localizedMindsetThoughts = {
  fr: [
    "Tu n’as pas besoin de tout accomplir aujourd’hui. Un pas après l’autre, c’est déjà avancer.",
    "Accorde-toi une petite pause aujourd’hui : tu l’as méritée.",
    "Tu peux te parler avec bienveillance.",
    "Un petit progrès reste un progrès.",
    "Tu n’as pas besoin d’être parfait pour être à la hauteur.",
    "Tu as le droit de demander de l’aide."
  ],
  en: [
    "You do not have to do everything today. One step at a time is still progress.",
    "Take a small break today—you deserve it.",
    "You can speak kindly to yourself.",
    "A small step forward is still a step forward.",
    "You do not have to be perfect to be enough.",
    "It is okay to ask for help."
  ]
};

function text(key, replacements = {}) {
  let value = translations[language][key] || translations.de[key] || key;
  for (const [name, replacement] of Object.entries(replacements)) {
    value = value.replace(`{${name}}`, replacement);
  }
  return value;
}

function getPuzzleText(number) {
  return { ...puzzles[number - 1], ...(localizedPuzzles[language]?.[number - 1] || {}) };
}

function getSurprise(number) {
  const surprise = surprises[number - 1];
  const localized = localizedSurprises[language]?.[number - 1];
  return localized ? { emoji: surprise.emoji, text: localized[0], quote: localized[1] } : surprise;
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  const selector = document.querySelector("#language-select");
  if (selector) {
    selector.value = language;
    selector.setAttribute("aria-label", text("languageLabel"));
  }
  const teacherButton = document.querySelector("#teacher-mode-toggle");
  if (teacherButton) {
    teacherButton.textContent = text(teacherMode ? "teacherDisable" : "teacherUnlock");
  }
  const status = document.querySelector("#teacher-mode-status");
  if (status && teacherMode) status.textContent = text("teacherOnly");
}

function setLanguage(nextLanguage) {
  if (!["de", "fr", "en"].includes(nextLanguage)) return;
  language = nextLanguage;
  try {
    localStorage.setItem(storageKeys.language, language);
  } catch (error) {
    console.warn("Die Spracheinstellung konnte nicht gespeichert werden.", error);
  }
  applyTranslations();
  if (document.body.dataset.page === "calendar") initCalendar();
  if (document.body.dataset.page === "level" && currentDoor) {
    renderDoorContent(currentDoor);
  }
}

function toggleTeacherMode() {
  if (teacherMode) {
    try {
      sessionStorage.removeItem("weihnachtswerkstatt-teacher");
    } catch (error) {
      console.warn("Der Lehrermodus konnte nicht beendet werden.", error);
      return;
    }
    teacherMode = false;
    window.location.href = "index.html";
    return;
  }

  const pin = window.prompt(text("teacherPrompt"));
  if (pin === null) return;
  if (hashAnswer(normalizeAnswer(pin)) !== teacherPinHash) {
    window.alert(text("teacherIncorrect"));
    return;
  }
  try {
    sessionStorage.setItem("weihnachtswerkstatt-teacher", "1");
  } catch (error) {
    console.warn("Der Lehrermodus konnte nicht aktiviert werden.", error);
    window.alert(text("teacherIncorrect"));
    return;
  }
  teacherMode = true;
  window.location.reload();
}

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
  return {
    solved: {}, attempts: {}, tips: {}, notes: {}, revealed: {}, awarded: {},
    score: 0, elapsedSeconds: 0, complete: false
  };
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(storageKeys.language);
    return ["de", "fr", "en"].includes(saved) ? saved : "de";
  } catch (error) {
    console.warn("Die Spracheinstellung konnte nicht geladen werden.", error);
    return "de";
  }
}

function loadTeacherMode() {
  try {
    return sessionStorage.getItem("weihnachtswerkstatt-teacher") === "1";
  } catch (error) {
    console.warn("Der Lehrermodus konnte nicht geladen werden.", error);
    return false;
  }
}

function loadBestScore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKeys.best) || "null");
    if (!saved || typeof saved !== "object") return { score: 0, time: 0 };
    return {
      score: Number.isFinite(saved.score) ? saved.score : 0,
      time: Number.isFinite(saved.time) ? saved.time : 0
    };
  } catch (error) {
    console.warn("Der Bestwert konnte nicht geladen werden.", error);
    return { score: 0, time: 0 };
  }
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
      awarded: saved.awarded && typeof saved.awarded === "object" ? saved.awarded : {},
      score: Number.isFinite(saved.score) ? saved.score : 0,
      elapsedSeconds: Number.isFinite(saved.elapsedSeconds) ? saved.elapsedSeconds : 0,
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

function isDoorAvailable(number) {
  if (teacherMode) return true;
  if (openedDoors.has(number)) return true;
  const today = new Date();
  return today.getFullYear() > 2026 ||
    (today.getFullYear() === 2026 && today.getMonth() === 11 && today.getDate() >= number);
}

function continueAfterPuzzle(number) {
  if (teacherMode) return;
  const nextDoor = number + 1;

  if (nextDoor > 24) return;
  if (!isDoorAvailable(nextDoor)) {
    window.location.href = "index.html";
    return;
  }

  window.location.href = `level.html?door=${nextDoor}`;
}

function shuffledDoorNumbers() {
  const numbers = Array.from({ length: 24 }, (_, index) => index + 1);
  for (let index = numbers.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [numbers[index], numbers[swapIndex]] = [numbers[swapIndex], numbers[index]];
  }
  return numbers;
}

function revealTeacherButton(event) {
  const isShortcut = (event.ctrlKey || event.metaKey) &&
    event.shiftKey && !event.altKey && event.code === "KeyL";
  if (!isShortcut) return;

  const button = document.querySelector("#teacher-mode-toggle");
  if (!button || !button.hidden) return;
  event.preventDefault();
  button.hidden = false;
  button.focus();
}

function initCalendar() {
  const grid = document.querySelector("#calendar-grid");
  applyTranslations();
  document.title = `${text("calendarTitle")} 2026`;

  const dayIndex = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  const thoughts = localizedMindsetThoughts[language] || mindsetThoughts;
  document.querySelector("#mindset-quote").textContent =
    thoughts[dayIndex % thoughts.length];

  const selector = document.querySelector("#language-select");
  selector.value = language;
  selector.onchange = () => setLanguage(selector.value);
  document.querySelector("#teacher-mode-toggle").onclick = toggleTeacherMode;

  const renderDoors = () => {
    grid.replaceChildren();
    for (const number of shuffledDoorNumbers()) {
      grid.append(createDoor(number));
    }
  };
  renderDoors();
}

function createDoor(number) {
  const surprise = getSurprise(number);
  const card = document.createElement("article");
  card.className = "door-card";
  card.dataset.door = String(number);

  const door = document.createElement("button");
  door.className = `door-front theme-${(number - 1) % scenePalettes.length}`;
  door.type = "button";
  door.disabled = !isDoorAvailable(number);
  door.setAttribute("aria-label", `${text("puzzleDoor", { number })}${door.disabled
    ? `, ${text("locked")}` : ` ${text("opened")}`}`);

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
    if (!isDoorAvailable(number)) return;

    if (!teacherMode) {
      openedDoors.add(number);
      saveOpenedDoors();
    }
    window.location.href = `level.html?door=${number}`;
  });

  return card;
}

function initLevelPage() {
  applyTranslations();
  document.title = `${text("caseFileTitle")} · ${text("calendarTitle")} 2026`;
  const parameters = new URLSearchParams(window.location.search);
  const number = Number.parseInt(parameters.get("door") || "", 10);
  const content = document.querySelector("#level-content");
  const unavailable = document.querySelector("#level-unavailable");
  const calendarLink = document.querySelector("#calendar-link");

  calendarLink.href = "index.html";

  if (!Number.isInteger(number) || number < 1 || number > 24 ||
      !isDoorAvailable(number)) {
    unavailable.hidden = false;
    return;
  }

  if (!teacherMode) {
    openedDoors.add(number);
    saveOpenedDoors();
  }
  currentDoor = number;
  renderDoorContent(number);
  if (number === 24 && puzzleProgress.complete && !teacherMode) showEnding();
}

function renderDoorContent(number) {
  const content = document.querySelector("#level-content");
  const surprise = getSurprise(number);
  const palette = scenePalettes[(number - 1) % scenePalettes.length];

  document.title = `${text("puzzleDoor", { number })} · ${text("calendarTitle")} 2026`;
  document.body.style.setProperty("--scene-start", palette[0]);
  document.body.style.setProperty("--scene-end", palette[1]);
  document.body.style.setProperty("--scene-glow", palette[2]);
  document.body.style.setProperty("--scene-motif", `"${surprise.emoji}"`);
  document.querySelector("#level-number").textContent =
    `${text("puzzleDoor", { number: String(number).padStart(2, "0") })} · ${text("levelWord")} ${String(number).padStart(2, "0")}`;
  document.querySelector("#level-title").textContent = text("puzzleDoor", { number });
  document.querySelector("#level-motif").textContent = surprise.emoji;
  document.querySelector("#level-surprise").textContent = surprise.text;
  document.querySelector("#level-quote").textContent = `„${surprise.quote}“`;
  document.querySelector("#level-quote-attribution").textContent = text("mindsetAttribution");

  content.hidden = false;
  document.querySelector("#puzzle-door-number").textContent = `${String(number).padStart(2, "0")} / 24`;
  document.querySelector("#teacher-controls").hidden = !teacherMode;
  document.querySelector("#answer-form").hidden = teacherMode;
  document.querySelector("#puzzle-feedback").hidden = teacherMode;
  document.querySelector(".hint-area").hidden = teacherMode;
  document.querySelector("#reset-game").hidden = teacherMode;
  document.querySelector("#teacher-solution").hidden = true;
  document.querySelector(".scoreboard").setAttribute("aria-label", text("scoreboardLabel"));
  renderPuzzle(number);
  renderNotebook();
  updateScoreboard();
  startScoreTimer();
}

function renderPuzzle(number) {
  const puzzle = getPuzzleText(number);
  currentDoor = number;
  switchStates = [false, false, false];
  document.querySelector("#puzzle-story").textContent = puzzle.story;
  document.querySelector("#puzzle-type").textContent = puzzle.type;
  document.querySelector("#puzzle-title").textContent = puzzle.title;
  document.querySelector("#puzzle-question").textContent = puzzle.question;
  document.querySelector("#puzzle-prerequisites").textContent = puzzle.final
    ? text("finalCode")
    : puzzle.requires ? text("requires", {
      doors: puzzle.requires.map((required) => text("puzzleDoor", { number: required })).join(", ")
    }) : "";
  document.querySelector("#answer-label").textContent =
    puzzle.final ? text("answerFinal") : text("answerLabelNormal");
  document.querySelector("#puzzle-answer").value = "";
  document.querySelector("#puzzle-answer").maxLength = puzzle.final ? 6 : 32;
  document.querySelector("#puzzle-feedback").textContent = "";
  document.querySelector("#hint-output").replaceChildren();

  renderPuzzleVisual(puzzle);
  renderHints(number, puzzle);

  const solved = puzzleProgress.solved[number] === true;
  const missing = teacherMode ? [] :
    (puzzle.requires || []).filter((required) => puzzleProgress.solved[required] !== true);
  const lockNotice = document.querySelector("#puzzle-lock-notice");
  lockNotice.hidden = missing.length === 0;
  lockNotice.textContent = missing.length
    ? text("dependency", {
      doors: missing.map((required) => text("puzzleDoor", { number: required })).join(" und ")
    })
    : "";
  document.querySelector("#check-answer").disabled = solved || missing.length > 0;
  document.querySelector("#puzzle-answer").disabled = solved || missing.length > 0;

  if (solved) {
    document.querySelector("#puzzle-feedback").textContent = puzzleProgress.revealed[number]
      ? text("answerRevealed")
      : text("answerCorrect");
  }
  if (teacherMode) {
    document.querySelector("#teacher-previous").disabled = number <= 1;
    document.querySelector("#teacher-next").disabled = number >= 24;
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

    const labels = language === "fr"
      ? ["Gauche", "Centre", "Droite"]
      : language === "en" ? ["Left", "Middle", "Right"] : ["Links", "Mitte", "Rechts"];
    const onLabel = language === "fr" ? "OUI" : language === "en" ? "ON" : "EIN";
    const offLabel = language === "fr" ? "NON" : language === "en" ? "OFF" : "AUS";
    labels.forEach((label, index) => {
      const button = document.createElement("button");
      button.className = "toggle-switch";
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.textContent = `${label}: ${offLabel}`;
      button.addEventListener("click", () => {
        switchStates[index] = !switchStates[index];
        button.setAttribute("aria-pressed", String(switchStates[index]));
        button.textContent = `${label}: ${switchStates[index] ? onLabel : offLabel}`;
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
    const sliderLabel = language === "fr"
      ? "Curseur de zéro à neuf"
      : language === "en" ? "Slider from zero to nine" : "Schieberegler von null bis neun";
    range.setAttribute("aria-label", sliderLabel);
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

  if (used >= 1) addHintLine(output, text("hintSmall"), puzzle.tips[0]);
  if (used >= 2) addHintLine(output, text("hintBig"), puzzle.tips[1]);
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
  document.querySelector("#notebook-count").textContent = text("doorsCount", { count: found.length });

  if (found.length === 0) {
    const empty = document.createElement("li");
    empty.className = "notebook-empty";
    empty.textContent = text("notebookEmpty");
    list.append(empty);
    return;
  }

  for (const number of found) {
    const item = document.createElement("li");
    item.className = "notebook-entry";
    const label = document.createElement("strong");
    label.textContent = `${text("puzzleDoor", { number })}: `;
    item.append(label, document.createTextNode(getPuzzleText(number).note || String(puzzleProgress.notes[number])));
    list.append(item);
  }
}

function normalizeAnswer(value) {
  return value
    .replace(/[äÄ]/g, "AE")
    .replace(/[öÖ]/g, "OE")
    .replace(/[üÜ]/g, "UE")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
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
  const missing = teacherMode ? [] :
    (puzzle.requires || []).filter((number) => puzzleProgress.solved[number] !== true);

  if (missing.length > 0) {
    feedback.textContent = text("dependency", {
      doors: missing.map((number) => text("puzzleDoor", { number })).join(" und ")
    });
    return;
  }
  if (!answer) {
    feedback.textContent = text("answerEmpty");
    return;
  }
  if (puzzle.final && (answer.length < 4 || answer.length > 6)) {
    feedback.textContent = text("answerLength");
    return;
  }

  const expectedHash = localizedAnswerHashes[language]
    ? localizedAnswerHashes[language][currentDoor - 1]
    : puzzle.hash;
  if (hashAnswer(answer) === expectedHash) {
    completePuzzle(currentDoor, false);
    return;
  }

  puzzleProgress.attempts[currentDoor] = Number(puzzleProgress.attempts[currentDoor] || 0) + 1;
  savePuzzleProgress();
  const tries = puzzleProgress.attempts[currentDoor];
  feedback.textContent = text("answerWrong", { tries });
  document.querySelector("#show-answer").hidden = tries < 5;
}

function completePuzzle(number, revealed) {
  const puzzle = getPuzzleText(number);
  if (teacherMode) return;
  if (!puzzleProgress.awarded[number]) {
    const hintsUsed = Number(puzzleProgress.tips[number] || 0);
    const attempts = Number(puzzleProgress.attempts[number] || 0);
    const points = revealed ? 0 : Math.max(25, 100 - hintsUsed * 20 - attempts * 5);
    puzzleProgress.score += points;
    puzzleProgress.awarded[number] = true;
  }
  puzzleProgress.solved[number] = true;
  puzzleProgress.notes[number] = puzzle.note;
  puzzleProgress.revealed[number] = revealed;
  if (puzzle.final) puzzleProgress.complete = true;
  if (puzzle.final) saveBestScore();
  savePuzzleProgress();
  renderPuzzle(number);
  renderNotebook();
  updateScoreboard();
  if (puzzle.final) {
    showEnding();
  } else {
    continueAfterPuzzle(number);
  }
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function updateScoreboard() {
  const score = document.querySelector("#current-score");
  if (!score) return;
  score.textContent = String(puzzleProgress.score);
  const solvedCount = Object.values(puzzleProgress.solved).filter(Boolean).length;
  document.querySelector("#solved-count").textContent = `${solvedCount}/24`;
  document.querySelector("#active-time").textContent = formatTime(puzzleProgress.elapsedSeconds);
  document.querySelector("#best-score").textContent = String(loadBestScore().score);
}

function startScoreTimer() {
  if (timerHandle !== null || teacherMode) return;
  timerHandle = window.setInterval(() => {
    if (document.visibilityState !== "visible" || puzzleProgress.complete) return;
    puzzleProgress.elapsedSeconds += 1;
    updateScoreboard();
    savePuzzleProgress();
  }, 1000);
}

function saveBestScore() {
  const previous = loadBestScore();
  const candidate = { score: puzzleProgress.score, time: puzzleProgress.elapsedSeconds };
  if (candidate.score < previous.score ||
      (candidate.score === previous.score && previous.time > 0 && candidate.time >= previous.time)) return;
  try {
    localStorage.setItem(storageKeys.best, JSON.stringify(candidate));
  } catch (error) {
    console.warn("Der Bestwert konnte nicht gespeichert werden.", error);
  }
}

function navigateTeacherDoor(number) {
  if (!teacherMode || number < 1 || number > 24) return;
  window.location.href = `level.html?door=${number}`;
}

function revealTeacherAnswer() {
  if (!teacherMode || !currentDoor) return;
  const encoded = localizedAnswers[language]
    ? localizedAnswers[language][currentDoor - 1]
    : puzzles[currentDoor - 1].answer;
  const solution = decodeAnswer(encoded);
  const output = document.querySelector("#teacher-solution");
  output.textContent = text("teacherSolution", { answer: solution });
  output.hidden = false;
}

function showPuzzleAnswer() {
  if (teacherMode) return;
  const encoded = localizedAnswers[language]
    ? localizedAnswers[language][currentDoor - 1]
    : puzzles[currentDoor - 1].answer;
  const answer = decodeAnswer(encoded);
  completePuzzle(currentDoor, true);
  document.querySelector("#puzzle-feedback").textContent =
    text("teacherSolution", { answer });
}

function showEnding() {
  if (teacherMode) return;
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
  if (teacherMode || !window.confirm(text("resetConfirm"))) return;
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
if (document.body.dataset.page === "calendar") {
  document.addEventListener("keydown", revealTeacherButton);
}

document.querySelector("#answer-form")?.addEventListener("submit", submitAnswer);
document.querySelector("#small-hint")?.addEventListener("click", () => useHint(1));
document.querySelector("#big-hint")?.addEventListener("click", () => useHint(2));
document.querySelector("#show-answer")?.addEventListener("click", showPuzzleAnswer);
document.querySelector("#reset-game")?.addEventListener("click", resetPuzzleGame);
document.querySelector("#teacher-previous")?.addEventListener("click", () => navigateTeacherDoor(currentDoor - 1));
document.querySelector("#teacher-next")?.addEventListener("click", () => navigateTeacherDoor(currentDoor + 1));
document.querySelector("#teacher-reveal")?.addEventListener("click", revealTeacherAnswer);
resizeSnowCanvas();
window.requestAnimationFrame(animateSnow);
