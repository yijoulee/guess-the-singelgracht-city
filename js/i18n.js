// All page and game text in English and Dutch.
// Static page text is matched by data-i18n / data-i18n-html / data-i18n-placeholder attributes.

const I18N = {
  en: {

    "hero.kicker": "A singelgracht arcade game",
    "hero.t1": "Guess the",
    "hero.t2": "Singelgracht",
    "hero.t3": "City",
    "hero.sub": "49 moat towns, from Zeeland to Gdańsk. One hidden satellite image. Steer the snake, crash to reveal the map, and name the city before your hearts run out.",
    "hero.play": "▶ Press start",
    "hero.learn": "What is a singelgracht?",

    "intro.level": "World 1",
    "intro.title": "What is a singelgracht?",
    "intro.c1.title": "The word",
    "intro.c1.body": "In Dutch, a <em>gracht</em> is a canal dug through a town, and a <em>singel</em> is the canal or moat that <strong>encircles</strong> it. A <span class='pink'>singelgracht</span> is the ring of water around a historic city centre: the moat that once lay just outside the town's walls or ramparts. Seen from above, it still outlines the old town.",

    "read.level": "World 3",
    "read.title": "How to read a city from above",
    "read.lead": "From a satellite the singel is a dark line of water wrapped around a dense, older street pattern. Its shape is your best clue in the game.",
    "read.star.body": "Sharp bastions all the way round, sometimes with a double moat. Typical of small fortified towns.",
    "read.bastion.body": "A larger town whose singel zig-zags with bastions on some or all sides, often with a river or harbour cutting through.",
    "read.oval.body": "A rounded or irregular loop that grew outward over centuries, crossed by older canals and a river.",
    "read.half.body": "The singel curves round the land side only; a river or harbour closes the ring on the other side.",

    "shape.label": "Shape: {s}",
    "shape.star": "Star fortress",
    "shape.bastion": "Bastioned ring",
    "shape.oval": "Organic oval",
    "shape.half": "Half ring on a river",
    "shape.hybrid": "Hybrid",
    "country.nl": "Netherlands",
    "country.be": "Belgium",
    "country.fr": "France",
    "country.dk": "Denmark",
    "country.se": "Sweden",
    "country.pl": "Poland",
    "map.all": "Show all towns",
    "map.home": "Go to the Low Countries",

    "play.level": "World 4",
    "play.title": "Play",
    "howto.keys": "or WASD to steer (swipe on phones)",
    "howto.food": "A longer snake reveals more when it crashes, so eat before you crash.",
    "howto.crash": "Crash into a wall or yourself to reveal the map under your body",
    "howto.hearts": "Every wrong guess costs a heart",

    "hud.length": "Length",
    "hud.revealed": "Revealed",
    "hud.hearts": "Hearts",

    "start.title": "Ready?",
    "start.text": "A city is hiding under the darkness.",
    "start.btn": "Start",
    "start.hint": "Space / Enter",
    "start.loading": "Loading map…",
    "pause.title": "Paused",
    "pause.text": "Press start to keep going.",

    "guess.title": "Crash!",
    "guess.prompt": "Which city is it?",
    "guess.placeholder": "Type a city",
    "guess.btn": "Guess",
    "guess.continue": "Continue",
    "guess.wrong": "Wrong! {n} hearts left.",
    "guess.wrong1": "Wrong! Last heart left.",
    "guess.empty": "Type a city name first.",
    "guess.pick": "Pick the right city:",
    "guess.quit": "Quit · view map",
    "clue.country": "Country: {c}",
    "clue.dist": "Not {city}: {km} km to the {dir}",
    "dir.n": "north", "dir.ne": "north-east", "dir.e": "east", "dir.se": "south-east",
    "dir.s": "south", "dir.sw": "south-west", "dir.w": "west", "dir.nw": "north-west",
    "card.label": "Did you know? · {n}/{total}",

    "end.winTitle": "You got it!",
    "end.winText": "Score: {n} ❤ left.",
    "end.loseTitle": "Game over",
    "end.loseText": "Out of hearts. Score: 0.",
    "end.quitText": "You gave up. Score: 0.",
    "end.again": "New city",
    "end.view": "View map",
    "end.back": "Back",

    "deeper.level": "Bonus world",
    "deeper.title": "Go deeper",
    "deeper.lead": "Guessed a few cities? Here is the longer story of the singelgracht.",
    "deeper.d1.title": "A medieval tradition",
    "deeper.d1.body": "The Low Countries were so low and wet that any ditch dug around a town filled with water by itself. From the 12th to the 14th century towns such as Utrecht (after 1122), Leiden (around 1250) and Bruges (1297) dug a moat around their built-up area and piled the earth into a rampart behind it. Townspeople did the work, under emperors, bishops, counts and dukes.",
    "deeper.d2.title": "The building wave, 1570–1680",
    "deeper.d2.body": "From the 1570s to around 1680, many towns rebuilt their defences with earthen ramparts and pointed bastions behind wide moats. Town councils mostly paid, and engineers such as Adriaen Anthonisz and Simon Stevin drew the plans. Some singels still zig-zag in a star shape; others were smoothed when the ramparts became parks.",
    "deeper.d3.title": "Water, trade & drainage",
    "deeper.d3.body": "The water did more than keep enemies out. The singel marked the town boundary, drained rainwater, stored water for the surrounding polders, supplied drinking water and carried boats with goods to the warehouses and markets inside. Because it stayed useful every day, many singels survived long after their military role ended.",
    "deeper.d4.title": "Exported abroad",
    "deeper.d4.body": "From the 1610s, Dutch engineers and settlers took the model abroad. Ring moats in the Dutch style were dug in Bremen, Hamburg, Emden, Friedrichstadt, Christianshavn in Copenhagen and Gothenburg in Sweden.",
    "deeper.d5.title": "From walls to parks",
    "deeper.d5.body": "In the 19th century the fortifications became useless and most ramparts were removed. Towns turned them into landscape parks, often designed by the Zocher family, such as the park along Utrecht's singel and the <em>Singelpark</em> that now loops around central Leiden. The water stayed, because it still drained the town.",

    "gallery.level": "World 2",
    "gallery.title": "City atlas",
    "gallery.summary": "Click a pin to see the town's satellite image (spoilers!)",

    "credits.title": "Credits",
    "footer.text": "Based on the Python game <a href=\"https://github.com/yijoulee/Guess-the-Gracht-City\" target=\"_blank\" rel=\"noopener\">Guess-the-Gracht-City</a>.",
    "credits.images": "Satellite images: Google Earth",
    "credits.map": "Header map data © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a> contributors"
  },

  nl: {

    "hero.kicker": "Een arcadespel over singelgrachten",
    "hero.t1": "Raad de",
    "hero.t2": "Singelgracht",
    "hero.t3": "Stad",
    "hero.sub": "49 vestingsteden, van Zeeland tot Gdańsk. Eén verborgen satellietfoto. Stuur de slang, bots om de kaart te onthullen en raad de stad voordat je hartjes op zijn.",
    "hero.play": "▶ Druk op start",
    "hero.learn": "Wat is een singelgracht?",

    "intro.level": "Wereld 1",
    "intro.title": "Wat is een singelgracht?",
    "intro.c1.title": "Het woord",
    "intro.c1.body": "Een <em>gracht</em> is een gegraven kanaal door een stad, en een <em>singel</em> is de gracht die de stad <strong>omringt</strong>. Een <span class='pink'>singelgracht</span> is de ring van water rond een historische binnenstad: de gracht die vroeger net buiten de stadsmuren of wallen lag. Van bovenaf tekent hij nog steeds de omtrek van de oude stad.",

    "read.level": "Wereld 3",
    "read.title": "Een stad lezen van bovenaf",
    "read.lead": "Vanuit een satelliet is de singel een donkere lijn water rond een dicht, ouder stratenpatroon. De vorm ervan is je beste aanwijzing in het spel.",
    "read.star.body": "Scherpe bastions rondom, soms met een dubbele gracht. Typisch voor kleine vestingsteden.",
    "read.bastion.body": "Een grotere stad waarvan de singel aan een of meer kanten zigzagt met bastions, vaak doorsneden door een rivier of haven.",
    "read.oval.body": "Een ronde of onregelmatige lus die eeuwenlang naar buiten groeide, doorkruist door oudere grachten en een rivier.",
    "read.half.body": "De singel buigt alleen om de landzijde; aan de andere kant sluit een rivier of haven de ring.",

    "shape.label": "Vorm: {s}",
    "shape.star": "Vestingster",
    "shape.bastion": "Ring met bastions",
    "shape.oval": "Organisch ovaal",
    "shape.half": "Halve ring aan een rivier",
    "shape.hybrid": "Hybride",
    "country.nl": "Nederland",
    "country.be": "België",
    "country.fr": "Frankrijk",
    "country.dk": "Denemarken",
    "country.se": "Zweden",
    "country.pl": "Polen",
    "map.all": "Toon alle steden",
    "map.home": "Ga naar de Lage Landen",

    "play.level": "Wereld 4",
    "play.title": "Spelen",
    "howto.keys": "of WASD om te sturen (vegen op telefoons)",
    "howto.food": "Een langere slang onthult meer als hij botst, dus eet eerst voordat je botst.",
    "howto.crash": "Bots tegen de rand of jezelf om de kaart onder je lijf te onthullen",
    "howto.hearts": "Elke foute gok kost een hartje",

    "hud.length": "Lengte",
    "hud.revealed": "Onthuld",
    "hud.hearts": "Hartjes",

    "start.title": "Klaar?",
    "start.text": "Er verstopt zich een stad in het donker.",
    "start.btn": "Start",
    "start.hint": "Spatie / Enter",
    "start.loading": "Kaart laden…",
    "pause.title": "Pauze",
    "pause.text": "Druk op start om verder te gaan.",

    "guess.title": "Botsing!",
    "guess.prompt": "Welke stad is het?",
    "guess.placeholder": "Typ een stad",
    "guess.btn": "Raden",
    "guess.continue": "Verder",
    "guess.wrong": "Fout! Nog {n} hartjes.",
    "guess.wrong1": "Fout! Nog maar één hartje.",
    "guess.empty": "Typ eerst een stadsnaam.",
    "guess.pick": "Kies de juiste stad:",
    "guess.quit": "Stoppen · bekijk kaart",
    "clue.country": "Land: {c}",
    "clue.dist": "Niet {city}: {km} km naar het {dir}",
    "dir.n": "noorden", "dir.ne": "noordoosten", "dir.e": "oosten", "dir.se": "zuidoosten",
    "dir.s": "zuiden", "dir.sw": "zuidwesten", "dir.w": "westen", "dir.nw": "noordwesten",
    "card.label": "Wist je dat? · {n}/{total}",

    "end.winTitle": "Goed geraden!",
    "end.winText": "Score: nog {n} ❤ over.",
    "end.loseTitle": "Game over",
    "end.loseText": "Geen hartjes meer. Score: 0.",
    "end.quitText": "Opgegeven. Score: 0.",
    "end.again": "Nieuwe stad",
    "end.view": "Bekijk kaart",
    "end.back": "Terug",

    "deeper.level": "Bonuswereld",
    "deeper.title": "Dieper graven",
    "deeper.lead": "Een paar steden geraden? Dit is het langere verhaal van de singelgracht.",
    "deeper.d1.title": "Een middeleeuwse traditie",
    "deeper.d1.body": "De Lage Landen waren zo laag en nat dat elke sloot rond een stad zich vanzelf met water vulde. Van de 12de tot de 14de eeuw groeven steden als Utrecht (na 1122), Leiden (rond 1250) en Brugge (1297) een gracht rond hun bebouwing en wierpen de aarde op tot een wal erachter. De burgers deden het werk, onder keizers, bisschoppen, graven en hertogen.",
    "deeper.d2.title": "De bouwgolf, 1570–1680",
    "deeper.d2.body": "Van de jaren 1570 tot rond 1680 bouwden veel steden hun verdediging om: aarden wallen met puntige bastions achter brede grachten. Meestal betaalde de vroedschap, en ingenieurs als Adriaen Anthonisz en Simon Stevin tekenden de plannen. Sommige singels zigzaggen nog in stervorm; andere werden gladgestreken toen de wallen parken werden.",
    "deeper.d3.title": "Water, handel & afwatering",
    "deeper.d3.body": "Het water hield niet alleen vijanden buiten. De singel markeerde de stadsgrens, voerde regenwater af, borg water voor de polders rondom, leverde drinkwater en bracht boten vol goederen naar de pakhuizen en markten in de stad. Omdat hij elke dag nuttig bleef, bleven veel singels bestaan lang nadat hun militaire rol voorbij was.",
    "deeper.d4.title": "Export naar het buitenland",
    "deeper.d4.body": "Vanaf de jaren 1610 brachten Nederlandse ingenieurs en kolonisten het model naar het buitenland. Ringgrachten in Nederlandse stijl werden gegraven in Bremen, Hamburg, Emden, Friedrichstadt, Christianshavn in Kopenhagen en Göteborg in Zweden.",
    "deeper.d5.title": "Van wallen naar parken",
    "deeper.d5.body": "In de 19de eeuw werden de vestingwerken overbodig en werden de meeste wallen afgegraven. Steden maakten er wandelparken van, vaak ontworpen door de familie Zocher, zoals het park langs de Utrechtse singel en het <em>Singelpark</em> dat nu om de binnenstad van Leiden loopt. Het water bleef, want het voerde nog steeds water af.",

    "gallery.level": "Wereld 2",
    "gallery.title": "Stedenatlas",
    "gallery.summary": "Klik op een pin voor de satellietfoto van de stad (spoilers!)",

    "credits.title": "Credits",
    "footer.text": "Gebaseerd op het Python-spel <a href=\"https://github.com/yijoulee/Guess-the-Gracht-City\" target=\"_blank\" rel=\"noopener\">Guess-the-Gracht-City</a>.",
    "credits.images": "Satellietbeelden: Google Earth",
    "credits.map": "Kaartgegevens in de header © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a>-bijdragers"
  }
};

let currentLang = "nl";
try {
  const saved = localStorage.getItem("gtsc-lang");
  if (saved && I18N[saved]) currentLang = saved;
} catch (e) { /* storage unavailable */ }

function t(key, vars) {
  let s = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}

const langListeners = [];
function onLanguageChange(fn) { langListeners.push(fn); }

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.title = lang === "nl" ? "Raad de Singelgracht Stad" : "Guess the Singelgracht City";
  try { localStorage.setItem("gtsc-lang", lang); } catch (e) {}
  langListeners.forEach(fn => fn(lang));
}

document.querySelectorAll(".lang button").forEach(b => {
  b.addEventListener("click", () => applyLanguage(b.dataset.lang));
});
