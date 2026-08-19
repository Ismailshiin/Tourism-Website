# DUULE TOURISM

A premium, cinematic tourism information website for Somaliland — built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no backend, no build step.

**"Discover the extraordinary beauty of Somaliland."**

---

## Running it locally

Because the pages load structured content from the `data/*.json` files with `fetch()`, most browsers will block those requests if you just double-click `index.html` (the `file://` protocol disallows local fetches). Every page still works in that case — a small embedded copy of each dataset kicks in automatically — but for the full experience, serve the folder over HTTP:

```bash
# from the project root
python3 -m http.server 8080
# then open http://localhost:8080
```

Any static server works equally well (VS Code's "Live Server" extension, `npx serve`, etc.).

## Project structure

```
duule-tourism/
├── index.html                  Home
├── IMAGE_SOURCES.md             Photo licensing status — read before public use
├── README.md
├── pages/
│   ├── destinations.html       Destination grid + category filters
│   ├── experiences.html        Experience categories
│   ├── gallery.html            Masonry gallery + lightbox
│   └── about.html              Brand story
├── css/
│   ├── style.css               Design tokens, typography, layout, hero, footer
│   ├── components.css          Cards, motif art, filters, lightbox
│   └── responsive.css          Breakpoints (1440 → 375px)
├── js/
│   ├── main.js                 Icon/motif injection, newsletter form
│   ├── navigation.js           Sticky header, mobile menu, search overlay
│   ├── animations.js           Scroll-reveal (respects prefers-reduced-motion)
│   ├── destinations.js         Destination card rendering + filtering
│   ├── experiences.js          Experience card rendering
│   ├── gallery.js              Gallery grid + lightbox (keyboard + click nav)
│   ├── motifs.js               The signature illustration library (see below)
│   └── icons.js                Shared UI icon set
├── data/
│   ├── destinations.json       10 destinations
│   ├── experiences.json        6 experience categories
│   └── gallery.json            12 gallery entries
└── assets/
    └── images/
        ├── hero/            Berbera sunset (jpg + webp)
        ├── destinations/    Berbera, Laas Geel, Daallo Mountains, Zeila
        ├── experiences/     5 of 6 categories (Photography uses the motif system)
        ├── gallery/         5 real photos mixed with motif entries
        └── about/           People & culture photo
```

## Design notes

**Palette:** deep navy (`#0a1d30`, `#06121f`) with a warm gold accent (`#c8a24c`), white and sand neutrals — defined as CSS custom properties in `css/style.css`.

**Type:** Playfair Display for headings, Montserrat for UI and body text, per the brief.

**The signature element — motif illustrations + real photography.** Where a real Somaliland photograph is available (Berbera, Laas Geel, Daallo Mountains, Zeila, and 5 of 6 experience categories), the site uses it. Everywhere else — Sheikh, Maydh, Hargeisa, Borama, Lughaya, Las Qorey, and the Photography experience — it falls back to the original signature system: a single-line gold contour illustration on a navy gradient field (a dhow boat for the coast, a mountain range for the highlands, a herder-and-cattle mark for rock art heritage, a coral archway for historic ports, a small skyline for cities), defined once in `js/motifs.js` and reused consistently. This keeps every card visually coherent whether or not a photo exists for it.

**⚠️ Image licensing.** See `IMAGE_SOURCES.md` before using this site publicly or commercially. The six real photographs currently in the project were supplied directly by the project owner with no source/license metadata attached — that file documents each one honestly as "source unknown" rather than guessing, and flags two images that show identifiable people and need consent/license verification specifically.

**Content data.** `data/*.json` is the canonical, structured source for destinations, experiences and gallery items — edit those files to add or change places. Each corresponding JS file (`destinations.js`, `experiences.js`, `gallery.js`) fetches from there and falls back to a small embedded copy of the same data if `fetch()` is unavailable (see "Running it locally" above).

## Adding a destination

Add an entry to `data/destinations.json`:

```json
{
  "id": "unique-slug",
  "name": "Place Name",
  "location": "Region",
  "category": "Coast | Mountains | Heritage | Cities",
  "motif": "boat | mountains | rockart | coral | city",
  "description": "One or two sentences shown on the card.",
  "image": "assets/images/destinations/place-name.webp",
  "alt": "Descriptive alt text — what's in the photo, where it is"
}
```

`image` and `alt` are optional — omit them entirely and the card falls back to the `motif` illustration automatically. Image paths are stored root-relative (no leading `../`); the JS prefixes `../` automatically on pages under `pages/` and leaves it bare on the homepage preview.

Then update the matching fallback array near the top of `js/destinations.js` so the page still works when opened without a server.

## Accessibility

Semantic landmarks (`header`, `nav`, `main`, `footer`), visible focus states, keyboard-operable lightbox (arrow keys to navigate, Escape to close), alt text on the one real photograph, and `prefers-reduced-motion` support throughout.
