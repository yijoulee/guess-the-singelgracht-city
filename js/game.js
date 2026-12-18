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
              nl: "Een Hanzestad waarvan de singel nog de stervorm van de oude bastions volgt. Zoek de Sassenpoort." } }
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
  // phones: show the card under the board; wider screens: inside the Crash! panel
  const narrow = window.matchMedia("(max-width: 560px)");
  const placeCard = () => (narrow.matches ? cardSlot : guessCard).appendChild(cardEl);
  narrow.addEventListener("change", placeCard);
  placeCard();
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

  // ---------- helpers ----------
  const normalize = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]/g, "");
  const idx = (x, y) => y * GRID + x;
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
    food = null;
    resetSnake();
    hide(ovGuess); hide(ovEnd); hide(btnBack);
    imageReady = false;
    image = new Image();
    image.onload = () => {
      imageReady = true;
      if (state === "loading") setState("ready");
    };
    image.src = "cities/" + city.id + ".png";
    startMode = "start";
    setState(image.complete && image.naturalWidth ? "ready" : "loading");
    if (state === "ready") imageReady = true;
    updateHud();
  }

  function setState(s) {
    state = s;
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

  function openGuess() {
    setState("guessing");
    nextCard();
    guessInput.value = "";
    guessInput.disabled = false;
    guessFeedback.textContent = "";
    guessFeedback.className = "feedback";
    show(btnGuess);
    hide(btnContinue);
    show(guessPrompt);
    // put the card on the half of the board away from where the snake crashed
    ovGuess.dataset.pos = snake[0].y >= GRID / 2 ? "top" : "bottom";
    moveCard(0, 0);
    show(ovGuess);
    guessInput.focus({ preventScroll: true });
  }

  // the Crash! card can be dragged anywhere on the board, so it never hides the uncovered map
  let drag = null;
  const moveCard = (x, y) => {
    guessCard.style.transform = x || y ? `translate(${x}px, ${y}px)` : "";
    guessCard.dataset.x = x; guessCard.dataset.y = y;
  };
  guessCard.addEventListener("pointerdown", e => {
    if (e.button !== 0 || e.target.closest("input, button, a")) return;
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

  ovGuess.addEventListener("submit", e => {
    e.preventDefault();
    if (state !== "guessing") return;
    const answer = normalize(guessInput.value);
    if (!answer) {
      guessFeedback.textContent = t("guess.empty");
      guessFeedback.className = "feedback bad";
      return;
    }
    if (answer === normalize(city.id) || answer === normalize(city.display)) {
      endRound(true);
      return;
    }
    hearts--;
    updateHud();
    if (hearts <= 0) {
      endRound(false);
      return;
    }
    state = "wrong";
    guessInput.disabled = true;
    guessFeedback.textContent = hearts === 1 ? t("guess.wrong1") : t("guess.wrong", { n: hearts });
    guessFeedback.className = "feedback bad";
    hide(btnGuess);
    show(btnContinue);
    hide(guessPrompt);   // the "Wrong!" line takes its place, keeping the panel the same height
    btnContinue.focus({ preventScroll: true });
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
    $("end-text").textContent = won ? t("end.winText", { n: hearts }) : t("end.loseText");
    $("city-name").textContent = city.display;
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
    if (state === "guessing" || state === "wrong") renderCard();
    if (state === "wrong") guessFeedback.textContent = hearts === 1 ? t("guess.wrong1") : t("guess.wrong", { n: hearts });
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
  function cityCard(c) {
    const fig = document.createElement("figure");
    fig.className = "gallery-item";
    const img = document.createElement("img");
    img.src = "cities/" + c.id + ".png";
    img.alt = c.display;
    img.loading = "lazy";
    img.width = 300; img.height = 300;
    const cap = document.createElement("figcaption");
    const name = document.createElement("strong");
    name.textContent = c.display;
    const shape = document.createElement("span");
    shape.textContent = t("shape." + c.shape);
    cap.append(name, shape);
    fig.append(img, cap);
    shapeLabels.push([shape, c.shape]);
    return fig;
  }
  onLanguageChange(() => shapeLabels.forEach(([el, sh]) => { el.textContent = t("shape." + sh); }));

  // "All cities" (folded, it gives the answers away): a map with a pin per city.
  // The map is built the first time the section is opened, so Leaflet gets its real size.
  const fold = document.querySelector(".gallery-fold");
  const mapEl = $("city-map");
  const gallery = $("gallery");
  const sortedCities = [...CITIES].sort((a, b) => a.display.localeCompare(b.display));
  let cityMap = null;

  function buildMap() {
    cityMap = L.map(mapEl, { scrollWheelZoom: false, zoomSnap: 0.25, minZoom: 6, maxZoom: 16 });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(cityMap);
    const icon = L.divIcon({ className: "city-pin", html: "<span></span>", iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -12] });
    const points = [];
    sortedCities.forEach(c => {
      const marker = L.marker([c.lat, c.lon], { icon, title: c.display, alt: c.display, riseOnHover: true }).addTo(cityMap);
      marker.bindPopup(() => cityCard(c), { className: "city-popup", minWidth: 220, maxWidth: 220, autoPanPadding: [24, 24] });
      points.push([c.lat, c.lon]);
    });
    cityMap.fitBounds(points, { padding: [36, 36] });
    // wheel zoom only after a click on the map, so the page still scrolls past it
    cityMap.on("click", () => cityMap.scrollWheelZoom.enable());
    mapEl.addEventListener("mouseleave", () => cityMap.scrollWheelZoom.disable());
  }

  if (window.L) {
    fold.addEventListener("toggle", () => {
      if (!fold.open) return;
      if (!cityMap) buildMap(); else cityMap.invalidateSize();
    });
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
