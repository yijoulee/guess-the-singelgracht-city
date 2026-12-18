# Guess the Singelgracht City (web version)

A browser version of the Python/snake game [Guess-the-Gracht-City](https://github.com/yijoulee/Guess-the-Gracht-City), with an introduction to the Dutch singelgracht.

- `index.html`: the page (intro, shape guide, game, Go deeper, city map, credits)
- `css/style.css`: retro arcade styling
- `js/i18n.js`: English and Dutch text
- `js/flashcards.js`: the singelgracht flash cards shown on the Crash! panel (English and Dutch)
- `js/game.js`: the snake game
- `cities/`: the 49 satellite images (the first 18 as PNG, the towns added later as square JPEG)

No build step. To play locally, open `index.html` in a browser. To publish, push these files to a GitHub repository and turn on GitHub Pages.

The "All cities" map uses [Leaflet](https://leafletjs.com/) and OpenStreetMap tiles, loaded from the web. Each city needs a `lat` / `lon` in `js/game.js` to get a pin.
