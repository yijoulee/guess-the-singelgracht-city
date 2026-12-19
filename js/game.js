// Guess the Singelgracht City: web version of the Python/turtle game.
// A satellite image is hidden under a black grid. Steer the snake; when it
// crashes into a wall or itself, the cells under its body are revealed and
// the player gets to guess the city. Every wrong guess costs a heart.

(() => {
  const CELL = 50;              // px per grid cell
  const GRID = 12;              // 12 x 12 cells -> 600 x 600 canvas
  const SIZE = CELL * GRID;
  const START_LENGTH = 3;
  const MAX_HEARTS = 10;
  const TICK_MS = 180;          // snake speed: ms per cell (bigger 12x12 cells, so slower steps)

  // id: answer and image name, display: shown name, fact: shown after the round,
  // shape: singel type shown after the round and in the gallery (star | bastion | oval | half | hybrid)
  // lat / lon: centre of the old town, used for the pins on the city map
  // country: shown in the city card (default nl), ext: image type in cities/ (default png),
  // alt: other accepted answers (local or foreign names)
  const CITIES = [
    { id: "alkmaar", display: "Alkmaar", shape: "bastion", lat: 52.6317, lon: 4.7486,
      fact: { en: "Famous for its traditional cheese market, held on the Waagplein on Friday mornings in spring and summer.",
              nl: "Bekend om de traditionele kaasmarkt, die in lente en zomer op vrijdagochtend op het Waagplein wordt gehouden." } },
    { id: "amersfoort", display: "Amersfoort", shape: "oval", lat: 52.1561, lon: 5.3878,
      fact: { en: "Its Koppelpoort, from around 1400, is a combined land and water gate over the river Eem.",
              nl: "De Koppelpoort, van rond 1400, is een gecombineerde land- en waterpoort over de Eem." } },
    { id: "amsterdam", display: "Amsterdam", shape: "half", lat: 52.373, lon: 4.8925,
      fact: { en: "The 17th-century canal ring inside the Singelgracht has been a UNESCO World Heritage Site since 2010.",
              nl: "De 17e-eeuwse grachtengordel binnen de Singelgracht staat sinds 2010 op de UNESCO-Werelderfgoedlijst." } },
    { id: "bourtange", display: "Bourtange", shape: "star", lat: 53.0067, lon: 7.1914,
      fact: { en: "A star fort near the German border, founded in 1593 and later restored to its 18th-century shape.",
              nl: "Een vestingster vlak bij de Duitse grens, gesticht in 1593 en later teruggebracht in de 18e-eeuwse vorm." } },
    { id: "delft", display: "Delft", shape: "oval", lat: 52.0116, lon: 4.3593,
      fact: { en: "Home of Delft Blue pottery and the painter Johannes Vermeer. William of Orange was assassinated here in 1584.",
              nl: "Thuis van Delfts Blauw en de schilder Johannes Vermeer. Willem van Oranje werd hier in 1584 vermoord." } },
    { id: "deventer", display: "Deventer", shape: "half", lat: 52.2515, lon: 6.16,
      fact: { en: "One of the oldest cities in the Netherlands, a Hanseatic trading town on the river IJssel.",
              nl: "Een van de oudste steden van Nederland, een Hanzestad aan de IJssel." } },
    { id: "dordrecht", display: "Dordrecht", shape: "half", lat: 51.8133, lon: 4.669,
      fact: { en: "Received city rights in 1220, making it the oldest city in the County of Holland.",
              nl: "Kreeg in 1220 stadsrechten en is daarmee de oudste stad van het graafschap Holland." } },
    { id: "franeker", display: "Franeker", shape: "oval", lat: 53.1867, lon: 5.5422,
      fact: { en: "Home to the Eise Eisinga Planetarium (1781), the oldest working planetarium in the world.",
              nl: "Thuis van het Eise Eisinga Planetarium (1781), het oudste nog werkende planetarium ter wereld." } },
    { id: "gouda", display: "Gouda", shape: "oval", lat: 52.0115, lon: 4.7105,
      fact: { en: "Known for cheese, stroopwafels and the famous stained-glass windows of the Sint-Janskerk.",
              nl: "Bekend om kaas, stroopwafels en de beroemde glas-in-loodramen van de Sint-Janskerk." } },
    { id: "groningen", display: "Groningen", shape: "oval", lat: 53.219, lon: 6.568,
      fact: { en: "The old centre is ringed by the Diepenring canal, with the Martinitoren (about 97 m) rising in the middle.",
              nl: "De binnenstad wordt omringd door de Diepenring, met de Martinitoren (ongeveer 97 m) in het midden." } },
    { id: "haarlem", display: "Haarlem", shape: "hybrid", lat: 52.381, lon: 4.637,
      fact: { en: "The Grote Markt is dominated by the St.-Bavokerk; the painter Frans Hals lived and worked here.",
              nl: "De Grote Markt wordt gedomineerd door de St.-Bavokerk; de schilder Frans Hals woonde en werkte hier." } },
    { id: "leeuwarden", display: "Leeuwarden", shape: "bastion", lat: 53.2024, lon: 5.7962,
      fact: { en: "Capital of Friesland, with the leaning Oldehove tower. European Capital of Culture in 2018.",
              nl: "Hoofdstad van Friesland, met de scheve toren Oldehove. Culturele Hoofdstad van Europa in 2018." } },
    { id: "leiden", display: "Leiden", shape: "bastion", lat: 52.159, lon: 4.49,
      fact: { en: "Home to the oldest university in the Netherlands, founded in 1575.",
              nl: "Thuis van de oudste universiteit van Nederland, opgericht in 1575." } },
    { id: "middelburg", display: "Middelburg", shape: "bastion", lat: 51.4988, lon: 3.6136,
      fact: { en: "Capital of Zeeland; the abbey tower, nicknamed 'Lange Jan', rises above the town.",
              nl: "Hoofdstad van Zeeland; de abdijtoren, bijgenaamd 'Lange Jan', torent boven de stad uit." } },
    { id: "naarden", display: "Naarden", shape: "star", lat: 52.2958, lon: 5.1617,
      fact: { en: "A textbook star fortress with six bastions and a double ring of walls and moats.",
              nl: "Een schoolvoorbeeld van een vestingstad met zes bastions en een dubbele ring van wallen en grachten." } },
    { id: "utrecht", display: "Utrecht", shape: "oval", lat: 52.0907, lon: 5.1214,
      fact: { en: "The Dom Tower, about 112 m tall, is the highest church tower in the Netherlands.",
              nl: "De Domtoren, ongeveer 112 m hoog, is de hoogste kerktoren van Nederland." } },
    { id: "woerden", display: "Woerden", shape: "bastion", lat: 52.0855, lon: 4.8838,
      fact: { en: "A fortified town on the Oude Rijn with a 15th-century castle, once part of the Old Dutch Waterline.",
              nl: "Een vestingstadje aan de Oude Rijn met een 15e-eeuws kasteel, ooit onderdeel van de Oude Hollandse Waterlinie." } },
    { id: "zwolle", display: "Zwolle", shape: "bastion", lat: 52.5125, lon: 6.093,
      fact: { en: "A Hanseatic city whose singel still follows the star shape of its old bastions. Look for the Sassenpoort gate.",
              nl: "Een Hanzestad waarvan de singel nog de stervorm van de oude bastions volgt. Zoek de Sassenpoort." } },
    // added December 2026: towns found with the find-singelgracht scan, across the Netherlands and Europe
    { id: "bergues", display: "Bergues", shape: "bastion", lat: 50.9686, lon: 2.4339, country: "fr", ext: "jpg",
      alt: ["sint-winoksbergen", "winoksbergen"],
      fact: { en: "A Flemish town in the far north of France, ringed by Vauban's fortifications. It is the setting of the 2008 comedy Bienvenue chez les Ch'tis.",
              nl: "Een Vlaams stadje (Sint-Winoksbergen) in het uiterste noorden van Frankrijk, omringd door vestingwerken van Vauban. Het is het decor van de komedie Bienvenue chez les Ch'tis uit 2008." } },
    { id: "bolsward", display: "Bolsward", shape: "oval", lat: 53.0647, lon: 5.5311, country: "nl", ext: "jpg",
      alt: ["boalsert"],
      fact: { en: "One of the Frisian eleven cities on the Elfstedentocht route. Its Renaissance town hall and Martinikerk stand inside the ring canal.",
              nl: "Een van de Friese elf steden op de route van de Elfstedentocht. Het renaissance-stadhuis en de Martinikerk staan binnen de ringgracht." } },
    { id: "brielle", display: "Brielle", shape: "bastion", lat: 51.9025, lon: 4.1625, country: "nl", ext: "jpg",
      alt: ["briel", "den briel"],
      fact: { en: "On 1 April 1572 the Sea Beggars captured Den Briel, the first town in the Low Countries taken from Spanish rule in the revolt.",
              nl: "Op 1 april 1572 veroverden de Watergeuzen Den Briel, de eerste stad in de Nederlanden die in de Opstand op de Spanjaarden werd ingenomen." } },
    { id: "coevorden", display: "Coevorden", shape: "star", lat: 52.6608, lon: 6.7406, country: "nl", ext: "jpg",
      fact: { en: "Rebuilt around 1600 as an ideal fortress town with seven bastions, guarding the route between Drenthe and Germany. Its streets fan out from the centre.",
              nl: "Rond 1600 herbouwd als ideale vestingstad met zeven bastions, die de route tussen Drenthe en Duitsland bewaakte. De straten waaieren uit vanaf het midden." } },
    { id: "copenhagen-christianshavn", display: "Christianshavn (Copenhagen)", shape: "half", lat: 55.6725, lon: 12.5925, country: "dk", ext: "jpg",
      alt: ["christianshavn", "copenhagen", "kopenhagen", "kobenhavn"],
      fact: { en: "Laid out from 1618 by King Christian IV on reclaimed land, on the model of Amsterdam. Its bastioned rampart and moat still line the district's eastern side.",
              nl: "Vanaf 1618 door koning Christiaan IV op opgespoten land aangelegd, naar het voorbeeld van Amsterdam. De wal en gracht met bastions liggen nog langs de oostkant van de wijk." } },
    { id: "culemborg", display: "Culemborg", shape: "oval", lat: 51.9561, lon: 5.2286, country: "nl", ext: "jpg",
      fact: { en: "Birthplace of Jan van Riebeeck, who founded the Dutch settlement at the Cape of Good Hope in 1652.",
              nl: "Geboorteplaats van Jan van Riebeeck, die in 1652 de Nederlandse nederzetting aan Kaap de Goede Hoop stichtte." } },
    { id: "doesburg", display: "Doesburg", shape: "half", lat: 52.0128, lon: 6.1394, country: "nl", ext: "jpg",
      fact: { en: "A small Hanseatic town on the IJssel, with city rights since 1237.",
              nl: "Een klein Hanzestadje aan de IJssel, met stadsrechten sinds 1237." } },
    { id: "dokkum", display: "Dokkum", shape: "bastion", lat: 53.3261, lon: 5.9989, country: "nl", ext: "jpg",
      fact: { en: "Saint Boniface was killed near Dokkum in 754. Two windmills still stand on the town's bastions.",
              nl: "Bij Dokkum werd in 754 Bonifatius vermoord. Op de bastions van de stad staan nog twee molens." } },
    { id: "elburg", display: "Elburg", shape: "bastion", lat: 52.4483, lon: 5.835, country: "nl", ext: "jpg",
      fact: { en: "A Hanseatic town rebuilt to a regular plan in the late 14th century: a rectangle of straight streets inside a moat.",
              nl: "Een Hanzestad die eind 14e eeuw volgens een regelmatig plan werd herbouwd: een rechthoek van rechte straten binnen een gracht." } },
    { id: "gdansk", display: "Gdańsk", shape: "half", lat: 54.3489, lon: 18.6533, country: "pl", ext: "jpg",
      alt: ["danzig"],
      fact: { en: "The great Hanseatic port on the Motława. Its 17th-century bastioned ring was built in the Dutch manner, partly by Dutch engineers.",
              nl: "De grote Hanzehaven aan de Motława. De 17e-eeuwse ring met bastions werd op z'n Nederlands aangelegd, deels door Nederlandse ingenieurs." } },
    { id: "gorinchem", display: "Gorinchem", shape: "bastion", lat: 51.8306, lon: 4.9744, country: "nl", ext: "jpg",
      alt: ["gorkum"],
      fact: { en: "A fortress town where the Linge meets the Merwede, with one of the most complete rings of ramparts in the Netherlands.",
              nl: "Een vestingstad waar de Linge in de Merwede uitmondt, met een van de meest complete vestingwallen van Nederland." } },
    { id: "gothenburg", display: "Gothenburg", shape: "bastion", lat: 57.705, lon: 11.9667, country: "se", ext: "jpg",
      alt: ["goteborg", "gotenburg"],
      fact: { en: "Founded in 1621 by King Gustav II Adolf and laid out by Dutch planners, with canals and a bastioned moat, the Vallgraven.",
              nl: "In 1621 gesticht door koning Gustaaf II Adolf en door Nederlandse planners aangelegd, met grachten en een gracht met bastions, de Vallgraven." } },
    { id: "gravelines", display: "Gravelines", shape: "star", lat: 50.9867, lon: 2.1278, country: "fr", ext: "jpg",
      alt: ["grevelingen"],
      fact: { en: "A star-shaped Vauban fortress near Dunkirk, where the Aa meets the sea. The Spanish Armada was attacked off this coast in 1588.",
              nl: "Een stervormige vesting van Vauban bij Duinkerken (Grevelingen), waar de Aa in zee uitkomt. Voor deze kust werd in 1588 de Spaanse Armada aangevallen." } },
    { id: "harlingen", display: "Harlingen", shape: "bastion", lat: 53.1747, lon: 5.4161, country: "nl", ext: "jpg",
      alt: ["harns"],
      fact: { en: "Friesland's port on the Wadden Sea, where the ferries leave for Terschelling and Vlieland.",
              nl: "De Friese haven aan de Waddenzee, waar de veerboten naar Terschelling en Vlieland vertrekken." } },
    { id: "hasselt", display: "Hasselt", shape: "half", lat: 52.5917, lon: 6.0942, country: "nl", ext: "jpg",
      fact: { en: "A small Hanseatic town on the Zwarte Water in Overijssel. Not the Belgian city of the same name!",
              nl: "Een klein Hanzestadje aan het Zwarte Water in Overijssel. Niet de Belgische stad met dezelfde naam!" } },
    { id: "hellevoetsluis", display: "Hellevoetsluis", shape: "star", lat: 51.8217, lon: 4.1336, country: "nl", ext: "jpg",
      alt: ["hellevoet"],
      fact: { en: "The Dutch navy's war harbour from the 17th century. The fortress still holds one of the oldest dry docks in the country.",
              nl: "Vanaf de 17e eeuw de oorlogshaven van de Nederlandse vloot. In de vesting ligt nog een van de oudste droogdokken van het land." } },
    { id: "heusden", display: "Heusden", shape: "star", lat: 51.7333, lon: 5.1394, country: "nl", ext: "jpg",
      fact: { en: "A fortress town on the Maas, rebuilt between 1968 and 1980 to its 17th-century shape, bastions and windmills included.",
              nl: "Een vestingstadje aan de Maas, tussen 1968 en 1980 in de 17e-eeuwse vorm hersteld, bastions en molens inbegrepen." } },
    { id: "hulst", display: "Hulst", shape: "star", lat: 51.28, lon: 4.0533, country: "nl", ext: "jpg",
      fact: { en: "A Zeeland town close to the Belgian border, with an almost complete ring of ramparts and bastions around its centre.",
              nl: "Een Zeeuwse stad vlak bij de Belgische grens, met een bijna complete ring van wallen en bastions rond het centrum." } },
    { id: "kampen", display: "Kampen", shape: "half", lat: 52.5556, lon: 5.9156, country: "nl", ext: "jpg",
      fact: { en: "A powerful Hanseatic port on the IJssel in the Middle Ages. Three of its city gates still stand.",
              nl: "In de middeleeuwen een machtige Hanzehaven aan de IJssel. Drie van de stadspoorten staan er nog." } },
    { id: "lier", display: "Lier", shape: "oval", lat: 51.1314, lon: 4.5703, country: "be", ext: "jpg",
      alt: ["lierre"],
      fact: { en: "A Flemish town south-east of Antwerp, known for the Zimmer Tower and its astronomical clock. The old ramparts are now a green ring.",
              nl: "Een Vlaamse stad ten zuidoosten van Antwerpen, bekend om de Zimmertoren met zijn astronomische klok. De oude vesten zijn nu een groene ring." } },
    { id: "mechelen", display: "Mechelen", shape: "oval", lat: 51.0281, lon: 4.4803, country: "be", ext: "jpg",
      alt: ["malines"],
      fact: { en: "Capital of the Burgundian Netherlands under Margaret of Austria. St Rumbold's Tower rises above the old town.",
              nl: "Hoofdstad van de Bourgondische Nederlanden onder Margaretha van Oostenrijk. De Sint-Romboutstoren rijst boven de oude stad uit." } },
    { id: "muiden", display: "Muiden", shape: "half", lat: 52.3297, lon: 5.0697, country: "nl", ext: "jpg",
      fact: { en: "Guards the mouth of the Vecht. At the water's edge stands the Muiderslot, where the poet P.C. Hooft gathered his circle of friends.",
              nl: "Bewaakt de monding van de Vecht. Aan het water staat het Muiderslot, waar de dichter P.C. Hooft de Muiderkring om zich heen verzamelde." } },
    { id: "oudewater", display: "Oudewater", shape: "oval", lat: 52.0247, lon: 4.8686, country: "nl", ext: "jpg",
      fact: { en: "Famous for its Heksenwaag, the witches' weighing house, where people accused of witchcraft could get a certificate that they were not too light.",
              nl: "Bekend om de Heksenwaag, waar mensen die van hekserij werden beschuldigd een bewijs konden krijgen dat ze niet te licht waren." } },
    { id: "s-hertogenbosch", display: "'s-Hertogenbosch", shape: "bastion", lat: 51.6886, lon: 5.3036, country: "nl", ext: "jpg",
      alt: ["den bosch", "hertogenbosch", "bois-le-duc"],
      fact: { en: "Birthplace of the painter Hieronymus Bosch. The Binnendieze, a waterway that partly runs under the houses, flows through the old town.",
              nl: "Geboorteplaats van de schilder Jheronimus Bosch. Door de oude stad stroomt de Binnendieze, een waterloop die deels onder de huizen door loopt." } },
    { id: "sneek", display: "Sneek", shape: "oval", lat: 53.0328, lon: 5.6589, country: "nl", ext: "jpg",
      alt: ["snits"],
      fact: { en: "A Frisian water town and one of the eleven cities. Its 17th-century Waterpoort is the symbol of the town.",
              nl: "Een Friese waterstad en een van de elf steden. De 17e-eeuwse Waterpoort is het symbool van de stad." } },
    { id: "tholen", display: "Tholen", shape: "bastion", lat: 51.5317, lon: 4.2206, country: "nl", ext: "jpg",
      fact: { en: "The little fortified capital of the former island of Tholen in Zeeland. Its moat and ramparts still ring the old centre.",
              nl: "Het vestingstadje op het voormalige eiland Tholen in Zeeland. Gracht en wallen omringen nog steeds de oude kern." } },
    { id: "veere", display: "Veere", shape: "bastion", lat: 51.5483, lon: 3.6667, country: "nl", ext: "jpg",
      fact: { en: "Once a rich port that held the staple of the Scottish wool trade. The Schotse Huizen on the quay still recall it.",
              nl: "Ooit een rijke haven met het stapelrecht voor de Schotse wolhandel. De Schotse Huizen aan de kade herinneren er nog aan." } },
    { id: "vianen", display: "Vianen", shape: "bastion", lat: 51.9922, lon: 5.0919, country: "nl", ext: "jpg",
      fact: { en: "A grid-planned town on the Lek, across the river from Utrecht's south. The Lekpoort is its last surviving gate.",
              nl: "Een stadje met een regelmatig stratenplan aan de Lek, tegenover het zuiden van Utrecht. De Lekpoort is de enige overgebleven stadspoort." } },
    { id: "weesp", display: "Weesp", shape: "half", lat: 52.3078, lon: 5.0419, country: "nl", ext: "jpg",
      fact: { en: "A town of cocoa and chocolate, where Van Houten had its factory. Since 2022 Weesp has been part of Amsterdam.",
              nl: "Een stad van cacao en chocola, waar Van Houten zijn fabriek had. Sinds 2022 hoort Weesp bij Amsterdam." } },
    { id: "willemstad", display: "Willemstad", shape: "star", lat: 51.6936, lon: 4.4375, country: "nl", ext: "jpg",
      fact: { en: "A seven-pointed fortress on the Hollandsch Diep, founded in 1583 and named after William of Orange.",
              nl: "Een zevenpuntige vesting aan het Hollandsch Diep, gesticht in 1583 en genoemd naar Willem van Oranje." } },
    { id: "woudrichem", display: "Woudrichem", shape: "bastion", lat: 51.815, lon: 5.0017, country: "nl", ext: "jpg",
      fact: { en: "A tiny fortress town where the Maas and Waal meet. Loevestein Castle lies just across the water.",
              nl: "Een piepklein vestingstadje waar Maas en Waal samenkomen. Slot Loevestein ligt aan de overkant van het water." } }
  ];

  const DIRS = {
    up:    { x: 0,  y: -1 },
    down:  { x: 0,  y: 1 },
    left:  { x: -1, y: 0 },
    right: { x: 1,  y: 0 }
  };
  const OPPOSITE = { up: "down", down: "up", left: "right", right: "left" };

  // ---------- DOM ----------
  const $ = id => document.getElementById(id);
  const canvas = $("game");
  const ctx = canvas.getContext("2d");
  const screenEl = canvas.parentElement;
  const hudLength = $("hud-length");
  const hudRevealed = $("hud-revealed");
  const hudHearts = $("hud-hearts");
  const ovStart = $("overlay-start");
  const ovGuess = $("overlay-guess");
  const ovEnd = $("overlay-end");
  const btnStart = $("btn-start");
  const guessInput = $("guess-input");
  const guessFeedback = $("guess-feedback");
  const btnGuess = $("btn-guess");
  const btnContinue = $("btn-continue");
  const btnAgain = $("btn-again");
  const btnView = $("btn-view");
  const btnBack = $("btn-back");
  const cardLabel = $("flashcard-label");
  const cardTitle = $("flashcard-title");
  const cardText = $("flashcard-text");
  const cardEl = $("flashcard");
  const cardSlot = $("flashcard-slot");
  const guessCard = ovGuess.querySelector(".guess-card");
  const guessPrompt = ovGuess.querySelector(".overlay-text");
  const guessBar = $("guess-bar");
  const cluesEl = $("guess-clues");
  const choicesEl = $("guess-choices");
  const btnQuit = $("btn-quit");
  const QUIT_AFTER = 3;       // from this many wrong guesses: a quiet "Quit · view map" button
  // phones: the guess box is a compact bar under the board, so the whole board stays visible
  const narrow = window.matchMedia("(max-width: 560px)");
  // touch devices: no automatic focus on the text box, so the keyboard only opens on a tap
  const coarse = window.matchMedia("(hover: none) and (pointer: coarse)");
  const placeGuess = () => {
    if (narrow.matches) guessBar.appendChild(ovGuess);
    else screenEl.insertBefore(ovGuess, btnBack);
    moveCard(0, 0);
  };
  const startTitle = ovStart.querySelector(".overlay-title");
  const startText = ovStart.querySelector(".overlay-text");

  // ---------- state ----------
  let city = null;
  let image = null;
  let imageReady = false;
  let revealed = new Uint8Array(GRID * GRID);
  let revealTime = new Float64Array(GRID * GRID);   // for the fade-in effect
  let snake = [];
  let dir = "right";
  let dirQueue = [];
  let food = null;
  let hearts = MAX_HEARTS;
  let state = "loading";      // loading | ready | running | crashed | guessing | wrong | won | lost
  let startMode = "start";    // start | paused: which text the start overlay shows
  let lastTick = 0;
  let gameVisible = false;
  // which flash card the next crash shows; remembered between visits
  let cardIndex = 0;
  try { cardIndex = (parseInt(localStorage.getItem("gtsc-card"), 10) || 0) % FLASHCARDS.length; } catch (e) {}
  let shownCard = 0;
  // clues after wrong guesses (reset every round)
  const CHOICES_AFTER = 6;    // after this many wrong guesses: four city buttons instead of the text box
  let wrongCount = 0;
  let clues = [];             // { k: "country" } | { k: "shape" } | { k: "dist", name, km, dir }
  let choices = null;         // the four cities offered as buttons, or null
  let guessedIds = new Set(); // cities already guessed wrong this round
  let gaveUp = false;         // the round ended with "Quit · view map"

  // ---------- helpers ----------
  const cityImage = c => "cities/" + c.id + "." + (c.ext || "png");
  const normalize = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]/g, "");
  const idx = (x, y) => y * GRID + x;
  const matchesCity = (c, answer) => [c.id, c.display, ...(c.alt || [])].some(n => normalize(n) === answer);
  const rad = d => d * Math.PI / 180;
  // great-circle distance in km (haversine)
  function distanceKm(a, b) {
    const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  }
  // compass direction from a to b, in 8 steps
  function compass(a, b) {
    const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat));
    const x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon));
    const deg = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    return ["n", "ne", "e", "se", "s", "sw", "w", "nw"][Math.round(deg / 45) % 8];
  }
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const show = el => el.classList.remove("hidden");
  const hide = el => el.classList.add("hidden");

  function pickCity() {
    const pool = CITIES.filter(c => !city || c.id !== city.id);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function resetSnake() {
    const cy = GRID / 2;
    const cx = START_LENGTH;      // start on the left side: head in column 3, tail in column 1, heading right
    snake = [];
    for (let i = 0; i < START_LENGTH; i++) snake.push({ x: cx - i, y: cy });
    dir = "right";
    dirQueue = [];
    if (!food || snake.some(s => s.x === food.x && s.y === food.y)) placeFood();
  }

  // food never appears on the outer ring of cells, only on the inner (GRID-2) x (GRID-2) area
  function placeFood() {
    const free = [];
    for (let y = 1; y < GRID - 1; y++)
      for (let x = 1; x < GRID - 1; x++)
        if (!snake.some(s => s.x === x && s.y === y)) free.push({ x, y });
    food = free[Math.floor(Math.random() * free.length)];
  }

  function newRound() {
    city = pickCity();
    revealed = new Uint8Array(GRID * GRID);
    revealTime = new Float64Array(GRID * GRID);
    hearts = MAX_HEARTS;
    wrongCount = 0;
    clues = [];
    choices = null;
    guessedIds = new Set();
    gaveUp = false;
    renderClues();
    food = null;
    resetSnake();
    hide(ovGuess); hide(ovEnd); hide(btnBack);
    imageReady = false;
    image = new Image();
    image.onload = () => {
      imageReady = true;
      if (state === "loading") setState("ready");
    };
    image.src = cityImage(city);
    startMode = "start";
    setState(image.complete && image.naturalWidth ? "ready" : "loading");
    if (state === "ready") imageReady = true;
    updateHud();
  }

  // the flash card shows only once a guess is in: after a wrong guess inside the Crash! panel,
  // under the clues; on the end screen (won or lost) under the board
  function syncCard() {
    if (state === "wrong") guessCard.insertBefore(cardEl, btnQuit);
    else cardSlot.appendChild(cardEl);
    cardSlot.classList.toggle("on", state === "won" || state === "lost");
  }

  function setState(s) {
    state = s;
    syncCard();
    if (s === "loading" || s === "ready") {
      show(ovStart);
      renderStartText();
    } else {
      hide(ovStart);
    }
  }

  function renderStartText() {
    if (state === "loading") {
      startTitle.textContent = t("start.loading");
      startText.textContent = "";
      hide(btnStart);
      return;
    }
    show(btnStart);
    const key = startMode === "paused" ? "pause" : "start";
    startTitle.textContent = t(key + ".title");
    startText.textContent = t(key + ".text");
  }

  function startRunning() {
    if (state !== "ready") return;
    setState("running");
    lastTick = performance.now();
  }

  function pause() {
    if (state !== "running") return;
    startMode = "paused";
    setState("ready");
  }

  // ---------- input ----------
  function queueDir(d) {
    if (state === "ready") startRunning();
    if (state !== "running") return;
    const last = dirQueue.length ? dirQueue[dirQueue.length - 1] : dir;
    if (d === last || d === OPPOSITE[last]) return;
    if (dirQueue.length < 3) dirQueue.push(d);
  }

  const KEYMAP = {
    ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
    w: "up", s: "down", a: "left", d: "right",
    W: "up", S: "down", A: "left", D: "right"
  };

  document.addEventListener("keydown", e => {
    if (e.target === guessInput) return;           // typing a guess
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const d = KEYMAP[e.key];
    if (d && (state === "running" || (state === "ready" && gameVisible))) {
      e.preventDefault();
      queueDir(d);
      return;
    }
    if ((e.key === " " || e.key === "Enter") && state === "ready" && gameVisible) {
      if (e.target.tagName === "BUTTON" && e.target !== btnStart) return;
      e.preventDefault();
      startRunning();
      return;
    }
    if ((e.key === "p" || e.key === "P" || e.key === "Escape") && state === "running") pause();
  });

  // swipe on the game screen
  let touchStart = null;
  screenEl.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  screenEl.addEventListener("touchmove", e => {
    if (state === "running") e.preventDefault();
  }, { passive: false });
  screenEl.addEventListener("touchend", e => {
    if (!touchStart) return;
    const tch = e.changedTouches[0];
    const dx = tch.clientX - touchStart.x;
    const dy = tch.clientY - touchStart.y;
    touchStart = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (state !== "running" && state !== "ready") return;
    queueDir(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
  });

  document.querySelectorAll(".dpad button").forEach(b => {
    b.addEventListener("pointerdown", e => { e.preventDefault(); queueDir(b.dataset.dir); });
  });

  btnStart.addEventListener("click", startRunning);

  // pause when the tab is hidden or the game is scrolled out of view
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  new IntersectionObserver(entries => {
    gameVisible = entries[0].isIntersecting;
    if (!gameVisible) pause();
  }, { threshold: 0.4 }).observe(screenEl);

  // ---------- game logic ----------
  function tick() {
    if (dirQueue.length) dir = dirQueue.shift();
    const v = DIRS[dir];
    const head = { x: snake[0].x + v.x, y: snake[0].y + v.y };

    const hitWall = head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID;
    const eating = food && head.x === food.x && head.y === food.y;
    // the tail moves away this tick unless we are eating, so it does not count
    const body = eating ? snake : snake.slice(0, -1);
    const hitSelf = !hitWall && body.some(s => s.x === head.x && s.y === head.y);

    if (hitWall || hitSelf) {
      crash();
      return;
    }

    snake.unshift(head);
    if (eating) placeFood();
    else snake.pop();
    updateHud();
  }

  function crash() {
    setState("crashed");
    const now = performance.now();
    for (const s of snake) {
      const i = idx(s.x, s.y);
      if (!revealed[i]) { revealed[i] = 1; revealTime[i] = now; }
    }
    updateHud();
    screenEl.classList.remove("shake");
    void screenEl.offsetWidth;
    screenEl.classList.add("shake");
    setTimeout(openGuess, 450);
  }

  function renderCard() {
    const c = FLASHCARDS[shownCard][currentLang] || FLASHCARDS[shownCard].en;
    cardLabel.textContent = t("card.label", { n: shownCard + 1, total: FLASHCARDS.length });
    cardTitle.textContent = c.title;
    cardText.textContent = c.text;
  }

  // show the next flash card, one per crash, looping after the last one
  function nextCard() {
    shownCard = cardIndex;
    cardIndex = (cardIndex + 1) % FLASHCARDS.length;
    try { localStorage.setItem("gtsc-card", String(cardIndex)); } catch (e) {}
    renderCard();
  }

  // which half of the board the Crash! panel covers: the one with the fewest revealed cells,
  // so earlier reveals stay visible (a tie: the half away from the crash)
  function panelHalf() {
    let top = 0, bottom = 0;
    for (let y = 0; y < GRID; y++)
      for (let x = 0; x < GRID; x++)
        if (revealed[idx(x, y)]) { if (y < GRID / 2) top++; else bottom++; }
    if (top !== bottom) return top < bottom ? "top" : "bottom";
    return snake[0].y >= GRID / 2 ? "top" : "bottom";
  }

  function renderPrompt() {
    guessPrompt.textContent = choices ? t("guess.pick") : t("guess.prompt");
  }

  function renderClues() {
    cluesEl.textContent = "";
    for (const c of clues) {
      const li = document.createElement("li");
      if (c.k === "country") li.textContent = t("clue.country", { c: t("country." + (city.country || "nl")) });
      else if (c.k === "shape") li.textContent = t("shape.label", { s: t("shape." + city.shape) });
      else li.textContent = t("clue.dist", { city: c.name, km: c.km, dir: t("dir." + c.dir) });
      cluesEl.appendChild(li);
    }
    cluesEl.classList.toggle("hidden", clues.length === 0);
  }

  // four buttons: the answer plus three others, same shape first, then same country, then any
  function buildChoices() {
    const country = c => c.country || "nl";
    const pool = CITIES.filter(c => c !== city && !guessedIds.has(c.id));
    const tiers = [
      pool.filter(c => c.shape === city.shape),
      pool.filter(c => c.shape !== city.shape && country(c) === country(city)),
      pool.filter(c => c.shape !== city.shape && country(c) !== country(city)),
    ];
    const others = tiers.flatMap(tier => shuffle(tier)).slice(0, 3);
    choices = shuffle([city, ...others]);
  }

  function renderChoices() {
    choicesEl.textContent = "";
    if (!choices) return;
    for (const c of choices) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.textContent = c.display;
      b.disabled = guessedIds.has(c.id);
      b.addEventListener("click", () => submitGuess(c.display));
      choicesEl.appendChild(b);
    }
  }

  function openGuess() {
    setState("guessing");
    nextCard();
    guessInput.value = "";
    guessInput.disabled = false;
    guessFeedback.textContent = "";
    guessFeedback.className = "feedback";
    hide(btnContinue);
    hide(btnQuit);
    show(guessPrompt);
    renderPrompt();
    renderClues();
    if (choices) {
      renderChoices();
      show(choicesEl);
      hide(guessInput); hide(btnGuess);
    } else {
      hide(choicesEl);
      show(guessInput); show(btnGuess);
    }
    ovGuess.dataset.pos = panelHalf();
    moveCard(0, 0);
    show(ovGuess);
    if (!coarse.matches) {
      const first = choices ? choicesEl.querySelector("button:not(:disabled)") : guessInput;
      if (first) first.focus({ preventScroll: true });
    }
  }

  // the Crash! card can be dragged anywhere on the board, so it never hides the uncovered map
  let drag = null;
  const moveCard = (x, y) => {
    guessCard.style.transform = x || y ? `translate(${x}px, ${y}px)` : "";
    guessCard.dataset.x = x; guessCard.dataset.y = y;
  };
  guessCard.addEventListener("pointerdown", e => {
    if (e.button !== 0 || narrow.matches || e.target.closest("input, button, a")) return;
    const card = guessCard.getBoundingClientRect(), board = ovGuess.getBoundingClientRect();
    drag = {
      id: e.pointerId, sx: e.clientX, sy: e.clientY,
      ox: +guessCard.dataset.x || 0, oy: +guessCard.dataset.y || 0,
      minX: board.left - card.left, maxX: board.right - card.right,
      minY: board.top - card.top, maxY: board.bottom - card.bottom,
    };
    guessCard.setPointerCapture(e.pointerId);
    guessCard.classList.add("dragging");
    e.preventDefault();
  });
  guessCard.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = Math.min(drag.maxX, Math.max(drag.minX, e.clientX - drag.sx));
    const dy = Math.min(drag.maxY, Math.max(drag.minY, e.clientY - drag.sy));
    moveCard(drag.ox + dx, drag.oy + dy);
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    guessCard.classList.remove("dragging");
  };
  guessCard.addEventListener("pointerup", endDrag);
  guessCard.addEventListener("pointercancel", endDrag);
  narrow.addEventListener("change", placeGuess);
  placeGuess();

  // one clue per wrong guess: 1st the country, 2nd the shape, then distance and direction from the
  // guessed city (only when the guess is a known city)
  function addClue(guessed) {
    if (wrongCount === 1) clues.push({ k: "country" });
    else if (wrongCount === 2) clues.push({ k: "shape" });
    else if (guessed && !clues.some(c => c.k === "dist" && c.id === guessed.id)) {
      clues.push({ k: "dist", id: guessed.id, name: guessed.display,
                   km: Math.round(distanceKm(guessed, city)), dir: compass(guessed, city) });
    }
  }

  function submitGuess(text) {
    if (state !== "guessing") return;
    const answer = normalize(text);
    if (!answer) {
      guessFeedback.textContent = t("guess.empty");
      guessFeedback.className = "feedback bad";
      return;
    }
    if (matchesCity(city, answer)) {
      endRound(true);
      return;
    }
    hearts--;
    wrongCount++;
    const guessed = CITIES.find(c => c !== city && matchesCity(c, answer));
    if (guessed) guessedIds.add(guessed.id);
    addClue(guessed);
    updateHud();
    if (hearts <= 0) {
      endRound(false);
      return;
    }
    if (wrongCount >= CHOICES_AFTER && !choices) buildChoices();
    state = "wrong";
    syncCard();
    guessInput.disabled = true;
    guessFeedback.textContent = hearts === 1 ? t("guess.wrong1") : t("guess.wrong", { n: hearts });
    guessFeedback.className = "feedback bad";
    hide(btnGuess);
    hide(choicesEl);
    show(btnContinue);
    hide(guessPrompt);   // the "Wrong!" line takes its place
    btnQuit.classList.toggle("hidden", wrongCount < QUIT_AFTER);
    renderClues();
    btnContinue.focus({ preventScroll: true });
  }

  ovGuess.addEventListener("submit", e => {
    e.preventDefault();
    submitGuess(guessInput.value);
  });

  // give up: end the round and go straight to the fully revealed map ("Back" shows the result card)
  btnQuit.addEventListener("click", () => {
    if (state !== "wrong") return;
    gaveUp = true;
    endRound(false);
    hide(ovEnd);
    show(btnBack);
    btnBack.focus({ preventScroll: true });
  });

  btnContinue.addEventListener("click", () => {
    if (state !== "wrong") return;
    hide(ovGuess);
    resetSnake();
    updateHud();
    // straight back into the game, no "ready" screen in between
    setState("running");
    lastTick = performance.now();
  });

  function endRound(won) {
    state = won ? "won" : "lost";
    syncCard();
    hide(ovGuess);
    const now = performance.now();
    for (let i = 0; i < revealed.length; i++) if (!revealed[i]) { revealed[i] = 1; revealTime[i] = now; }
    updateHud();
    renderEndText();
    show(ovEnd);
    btnAgain.focus({ preventScroll: true });
  }

  function renderEndText() {
    const won = state === "won";
    $("end-title").textContent = won ? t("end.winTitle") : t("end.loseTitle");
    $("end-text").textContent = won ? t("end.winText", { n: hearts }) : t(gaveUp ? "end.quitText" : "end.loseText");
    $("city-name").textContent = city.display;
    $("city-country").textContent = t("country." + (city.country || "nl"));
    $("city-shape").textContent = t("shape.label", { s: t("shape." + city.shape) });
    $("city-fact").textContent = city.fact[currentLang] || city.fact.en;
  }

  btnAgain.addEventListener("click", newRound);
  btnView.addEventListener("click", () => { hide(ovEnd); show(btnBack); });
  btnBack.addEventListener("click", () => { hide(btnBack); show(ovEnd); });

  // ---------- HUD ----------
  function updateHud() {
    hudLength.textContent = snake.length;
    let count = 0;
    for (let i = 0; i < revealed.length; i++) count += revealed[i];
    hudRevealed.textContent = Math.round((count / revealed.length) * 100) + "%";
    let html = "";
    for (let i = 0; i < MAX_HEARTS; i++) html += i < hearts ? "❤" : '<span class="lost">❤</span>';
    hudHearts.innerHTML = html;
    hudHearts.setAttribute("aria-label", hearts + " / " + MAX_HEARTS);
  }

  // ---------- rendering ----------
  function draw(now) {
    // map
    ctx.fillStyle = "#012326";
    ctx.fillRect(0, 0, SIZE, SIZE);
    if (imageReady) ctx.drawImage(image, 0, 0, SIZE, SIZE);

    // dark cover, with a faint grid on the unrevealed cells
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const i = idx(x, y);
        let alpha = 1;
        if (revealed[i]) {
          const age = now - revealTime[i];
          if (age >= 500) continue;
          alpha = 1 - age / 500;
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#012326";
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        ctx.strokeStyle = "rgba(2,83,115,0.45)";
        ctx.lineWidth = 1;
        ctx.strokeRect(x * CELL + 0.5, y * CELL + 0.5, CELL - 1, CELL - 1);
      }
    }
    ctx.globalAlpha = 1;

    // after a crash, show only the map so the player can study what was revealed
    if (state !== "running" && state !== "ready" && state !== "loading") return;

    // food (pulsing, aquamarine like the original)
    if (food) {
      const pulse = CELL * (0.1 + Math.sin(now / 160) * 0.06);
      ctx.shadowColor = "#05F2DB";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#05F2DB";
      ctx.fillRect(food.x * CELL + pulse, food.y * CELL + pulse, CELL - pulse * 2, CELL - pulse * 2);
      ctx.shadowBlur = 0;
    }

    // snake
    snake.forEach((s, n) => {
      const head = n === 0;
      ctx.shadowColor = "#F205CB";
      ctx.shadowBlur = head ? 12 : 6;
      ctx.fillStyle = head ? "#F205CB" : "#D9048E";
      ctx.fillRect(s.x * CELL + 3, s.y * CELL + 3, CELL - 6, CELL - 6);
    });
    ctx.shadowBlur = 0;

    // eyes on the head
    if (snake.length) {
      const h = snake[0];
      const v = DIRS[dir];
      const off = CELL * 0.2, eye = Math.round(CELL * 0.14);
      const cx = h.x * CELL + CELL / 2 + v.x * off;
      const cy = h.y * CELL + CELL / 2 + v.y * off;
      const px = v.y !== 0 ? off : 0;
      const py = v.x !== 0 ? off : 0;
      ctx.fillStyle = "#012326";
      ctx.fillRect(cx - px - eye / 2, cy - py - eye / 2, eye, eye);
      ctx.fillRect(cx + px - eye / 2, cy + py - eye / 2, eye, eye);
    }
  }

  function loop(now) {
    if (state === "running" && now - lastTick >= TICK_MS) {
      // catch up at most one step per frame so a slow frame cannot teleport the snake
      lastTick = now - Math.min(now - lastTick - TICK_MS, TICK_MS);
      tick();
    }
    draw(now);
    requestAnimationFrame(loop);
  }

  // ---------- language ----------
  onLanguageChange(() => {
    if (state === "loading" || state === "ready") renderStartText();
    if (state === "won" || state === "lost") renderEndText();
    if (state === "guessing" || state === "wrong" || state === "won" || state === "lost") renderCard();
    if (state === "wrong") guessFeedback.textContent = hearts === 1 ? t("guess.wrong1") : t("guess.wrong", { n: hearts });
    renderPrompt();
    renderClues();
  });

  // ---------- boot ----------
  // guess box suggestions, built from the city list so new cities show up automatically
  const options = $("city-options");
  CITIES.map(c => c.display).sort().forEach(name => {
    const o = document.createElement("option");
    o.value = name;
    options.appendChild(o);
  });

  // city card: satellite image, name and singel shape (used in the map popups and the fallback grid)
  const shapeLabels = [];
  const countryLabels = [];
  function cityCard(c) {
    const fig = document.createElement("figure");
    fig.className = "gallery-item";
    const img = document.createElement("img");
    img.src = cityImage(c);
    img.alt = c.display;
    img.loading = "lazy";
    img.width = 300; img.height = 300;
    const cap = document.createElement("figcaption");
    const name = document.createElement("strong");
    name.textContent = c.display;
    const shape = document.createElement("span");
    shape.textContent = t("shape." + c.shape);
    const country = document.createElement("span");
    country.className = "country";
    country.textContent = t("country." + (c.country || "nl"));
    cap.append(name, country, shape);
    countryLabels.push([country, c.country || "nl"]);
    fig.append(img, cap);
    shapeLabels.push([shape, c.shape]);
    return fig;
  }
  onLanguageChange(() => {
    shapeLabels.forEach(([el, sh]) => { el.textContent = t("shape." + sh); });
    countryLabels.forEach(([el, co]) => { el.textContent = t("country." + co); });
  });

  // City atlas: a map with a pin per city; the pin popups give the answers away.
  // The map is built the first time the section is opened, so Leaflet gets its real size.
  const mapEl = $("city-map");
  const gallery = $("gallery");
  const sortedCities = [...CITIES].sort((a, b) => a.display.localeCompare(b.display));
  let cityMap = null;

  function buildMap() {
    cityMap = L.map(mapEl, { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 4, maxZoom: 16, zoomControl: false });
    // + and - drawn as the same thin strokes (the pixel font draws them differently)
    L.control.zoom({ zoomInText: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1.5V8.5M1.5 5H8.5"/></svg>', zoomOutText: '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 5H8.5"/></svg>' }).addTo(cityMap);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(cityMap);
    const icon = L.divIcon({ className: "city-pin", html: "<span></span>", iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -10] });
    const points = [];
    sortedCities.forEach(c => {
      const marker = L.marker([c.lat, c.lon], { icon, title: c.display, alt: c.display, riseOnHover: true }).addTo(cityMap);
      marker.bindPopup(() => cityCard(c), { className: "city-popup", minWidth: 220, maxWidth: 220, autoPanPadding: [24, 24] });
      points.push([c.lat, c.lon]);
    });
    // start with all towns; a button zooms in on the Low Countries, where most of them are
    const home = L.latLngBounds(sortedCities.filter(c => c.lon < 8 && c.lat < 54).map(c => [c.lat, c.lon]));
    const all = L.latLngBounds(points);
    cityMap.fitBounds(all, { padding: [24, 24] });
    const ViewControl = L.Control.extend({
      options: { position: "topright" },
      onAdd() {
        const btn = L.DomUtil.create("button", "map-view-btn");
        btn.type = "button";
        let wide = true;
        const label = () => { btn.textContent = t(wide ? "map.home" : "map.all"); };
        label();
        onLanguageChange(label);
        L.DomEvent.disableClickPropagation(btn);
        L.DomEvent.on(btn, "click", () => {
          wide = !wide;
          cityMap.flyToBounds(wide ? all : home, { padding: [24, 24], duration: 0.8 });
          label();
        });
        return btn;
      },
    });
    cityMap.addControl(new ViewControl());
    // wheel zoom only after a click on the map, so the page still scrolls past it
    cityMap.on("click", () => cityMap.scrollWheelZoom.enable());
    mapEl.addEventListener("mouseleave", () => cityMap.scrollWheelZoom.disable());
  }

  if (window.L) {
    // build the map when it comes near the screen, so its tiles only load when needed
    const mapWatch = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      mapWatch.disconnect();
      buildMap();
    }, { rootMargin: "300px 0px" });
    mapWatch.observe(mapEl);
  } else {
    // no Leaflet (offline or blocked): show the plain grid of city cards instead
    hide(mapEl);
    show(gallery);
    sortedCities.forEach(c => gallery.appendChild(cityCard(c)));
  }
  applyLanguage(currentLang);
  newRound();
  requestAnimationFrame(loop);
})();
