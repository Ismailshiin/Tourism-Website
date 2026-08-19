/* ==================================================
   DUULE TOURISM — MOTIF ILLUSTRATION LIBRARY
   Single-line gold contour icons standing in for photography,
   themed to Somaliland's coast, highlands, heritage and towns.
   ================================================== */

const MOTIFS = {
  boat: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 78 C 40 92, 80 92, 100 78" />
    <path d="M14 78 H 106" />
    <path d="M60 78 V 30" />
    <path d="M60 32 L 92 74 L 60 74 Z" />
    <path d="M60 40 L 40 74" />
    <circle cx="94" cy="24" r="9" opacity="0.7" />
  </svg>`,

  mountains: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="90" cy="28" r="10" opacity="0.7" />
    <path d="M10 92 L 42 46 L 60 68 L 76 42 L 110 92 Z" />
    <path d="M42 46 L 50 58 L 34 58 Z" opacity="0.55" />
    <path d="M76 42 L 84 56 L 66 56 Z" opacity="0.55" />
    <path d="M10 92 H 110" />
  </svg>`,

  rockart: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M30 70 C 24 60, 30 46, 42 46 C 46 38, 58 38, 62 46" />
    <path d="M62 46 C 74 46, 80 58, 74 70" />
    <path d="M30 70 L 26 90" />
    <path d="M74 70 L 78 90" />
    <path d="M40 70 L 36 92" />
    <path d="M62 70 L 64 92" />
    <path d="M40 44 L 34 30" />
    <path d="M58 40 L 58 24" />
    <path d="M10 100 H 110" opacity="0.5" />
  </svg>`,

  coral: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 96 V 46 Q 20 30 36 30 Q 44 30 44 42" />
    <path d="M44 42 V 96" />
    <path d="M76 96 V 46 Q 76 30 92 30 Q 100 30 100 42" />
    <path d="M100 42 V 96" />
    <path d="M44 40 Q 60 24 76 40" />
    <path d="M14 96 H 106" />
    <path d="M56 96 V 60" opacity="0.55" />
  </svg>`,

  city: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 96 H 108" />
    <path d="M22 96 V 58 H 42 V 96" />
    <path d="M50 96 V 40 H 72 V 96" />
    <path d="M80 96 V 66 H 98 V 96" />
    <path d="M58 40 L 61 30 L 64 40" />
    <path d="M28 58 H 36 M 28 68 H 36 M 28 78 H 36" opacity="0.55" />
    <path d="M56 50 H 66 M 56 60 H 66 M 56 70 H 66 M 56 80 H 66" opacity="0.55" />
  </svg>`
};

/**
 * Returns a .motif element's inner HTML for a given motif key.
 * Falls back to "mountains" if the key is unrecognised.
 */
function motifSVG(key) {
  return MOTIFS[key] || MOTIFS.mountains;
}
