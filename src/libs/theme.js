// Color + gradient styles and badge fonts, shared by the favicon (SVG), the
// injected badge (CSS) and the popup preview. Everything derives from one hue
// (0–359) so favicon and badge always match.

export const STYLES = [
  { id: "solid", label: "Solid" },
  { id: "shade", label: "Shade" },
  { id: "blend", label: "Blend" },
  { id: "vivid", label: "Vivid" },
  { id: "lofi", label: "Lo-fi" },
  { id: "pastel", label: "Pastel" },
  { id: "neon", label: "Neon" },
  { id: "prism", label: "Prism" },
];

// Badge fonts. `file` fonts ship with the extension (build/fonts, OFL-licensed
// via @fontsource) so they look the same on every machine. `scale` evens out
// optical size; `nudge` (em, + = down) centers the glyphs vertically in the
// pill — measured against the system font, e.g. Special Elite sits high.
// Classic uses Salesforce's own heading font on the page (see injectBadge).
export const FONTS = [
  {
    id: "classic",
    label: "Classic",
    stack: "'Avant Garde for Salesforce', 'Salesforce Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    weight: 700,
    salesforceHeading: true,
  },
  { id: "script", label: "Script", family: "Miljo Pacifico", file: "pacifico-latin-400-normal.woff2", weight: 400, scale: 1.05, nudge: -0.07 },
  { id: "elegant", label: "Elegant", family: "Miljo Playfair", file: "playfair-display-latin-700-italic.woff2", weight: 700, italic: true, scale: 1.1, nudge: 0.03 },
  { id: "typewriter", label: "Typewriter", family: "Miljo Special Elite", file: "special-elite-latin-400-normal.woff2", weight: 400, scale: 1.05, nudge: 0.15 },
  { id: "marker", label: "Marker", family: "Miljo Marker", file: "permanent-marker-latin-400-normal.woff2", weight: 400, scale: 1.05, nudge: 0.06 },
  { id: "retro", label: "Retro", family: "Miljo Monoton", file: "monoton-latin-400-normal.woff2", weight: 400, spacing: "0.04em", nudge: 0.11 },
].map((f) => ({
  scale: 1,
  nudge: 0,
  spacing: "normal",
  ...f,
  stack: f.stack || `'${f.family}', system-ui, sans-serif`,
}));

export const FONT_FILES = FONTS.filter((f) => f.file).map((f) => f.file);

// Badge text color: white, black, or any color (the "Random" choice stores
// the generated color itself, e.g. "hsl(212, 90%, 70%)").
export const TEXT_COLORS = [
  { id: "white", label: "White", value: "#ffffff" },
  { id: "black", label: "Black", value: "#16161a" },
];

export const randomTextColor = () => `hsl(${Math.floor(Math.random() * 360)}, 90%, 72%)`;

export const DEFAULT_STYLE = "shade";
export const DEFAULT_FONT = "classic";
export const DEFAULT_TEXT_COLOR = "white";

// Font ids from earlier versions.
const LEGACY_FONTS = {
  sans: "classic", rounded: "classic", modern: "classic", strong: "classic", comic: "classic",
  serif: "elegant",
  mono: "typewriter", jetbrains: "typewriter", fira: "typewriter", terminal: "typewriter", pixel: "typewriter",
};

// Text color ids from earlier versions.
const LEGACY_TEXT_COLORS = {
  auto: "white", light: "white", ink: "black", dark: "black",
  gold: "#ffd966", mint: "#9ff5d0", pink: "#ffa8e0",
};
const COLOR_VALUE = /^(#[0-9a-f]{3,8}|hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\))$/i;

const hsl = (h, s, l) => `hsl(${((Math.round(h) % 360) + 360) % 360}, ${s}%, ${l}%)`;

// Older saved settings used `flag` ("gradient" or a country/pride flag name).
export function normalizeStyle(style) {
  return STYLES.some((s) => s.id === style) ? style : DEFAULT_STYLE;
}

export function normalizeFont(font) {
  const id = LEGACY_FONTS[font] || font;
  return FONTS.some((f) => f.id === id) ? id : DEFAULT_FONT;
}

export function normalizeTextColor(value) {
  const v = LEGACY_TEXT_COLORS[value] || value;
  if (TEXT_COLORS.some((c) => c.id === v)) return v;
  return COLOR_VALUE.test(v || "") ? v : DEFAULT_TEXT_COLOR;
}

export const getFont = (id) => FONTS.find((f) => f.id === normalizeFont(id));

// CSS color for a text-color setting.
export function textColorValue(value) {
  const v = normalizeTextColor(value);
  return TEXT_COLORS.find((c) => c.id === v)?.value || v;
}

// @font-face rules for the bundled fonts. `baseUrl` is where build/fonts is
// served from (chrome.runtime.getURL("fonts/")). Pass ids to limit the set.
export function fontFaceCss(baseUrl, ids) {
  return FONTS.filter((f) => f.file && (!ids || ids.includes(f.id)))
    .map(
      (f) => `@font-face {
  font-family: '${f.family}';
  src: url('${baseUrl}${f.file}') format('woff2');
  font-weight: ${f.weight};
  font-style: ${f.italic ? "italic" : "normal"};
  font-display: swap;
}`
    )
    .join("\n");
}

// Gradient stops as [offset 0–1, color].
export function gradientStops(style, color) {
  const h = Number(color) || 0;
  switch (normalizeStyle(style)) {
    case "solid":
      return [[0, hsl(h, 85, 46)], [1, hsl(h, 85, 46)]];
    case "blend":
      return [[0, hsl(h, 90, 52)], [1, hsl(h + 45, 90, 45)]];
    case "vivid":
      return [[0, hsl(h - 40, 95, 58)], [0.5, hsl(h, 90, 50)], [1, hsl(h + 40, 90, 42)]];
    case "lofi":
      // Muted, warm-shifted duotone, like a faded print
      return [[0, hsl(h - 20, 38, 64)], [1, hsl(h + 50, 30, 46)]];
    case "pastel":
      return [[0, hsl(h, 85, 80)], [1, hsl(h + 50, 80, 72)]];
    case "neon":
      return [[0, hsl(h, 100, 55)], [1, hsl(h + 70, 100, 50)]];
    case "prism":
      return [0, 1, 2, 3, 4].map((i) => [i / 4, hsl(h + i * 72, 88, 55)]);
    case "shade":
    default:
      return [[0, hsl(h, 90, 56)], [1, hsl(h, 90, 38)]];
  }
}

// Fine film grain, layered over the gradient for the Lo-fi style.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function cssBackground(style, color) {
  const stops = gradientStops(style, color)
    .map(([o, c]) => `${c} ${Math.round(o * 100)}%`)
    .join(", ");
  const gradient = `linear-gradient(135deg, ${stops})`;
  return normalizeStyle(style) === "lofi" ? `${GRAIN}, ${gradient}` : gradient;
}

export function svgGradient(style, color, id) {
  const stops = gradientStops(style, color)
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("");
  return `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`;
}

// Everything the badge needs, as CSS declarations (kebab-case). Font size is
// left to the caller; multiply it by getFont(font).scale.
export function badgeDeclarations(style, color, font, textColor, headingFont) {
  const s = normalizeStyle(style);
  const f = getFont(font);
  const h = Number(color) || 0;
  const text = textColorValue(textColor);
  const decl = {
    background: cssBackground(s, color),
    color: text,
    // On a Salesforce page the caller passes the page's real heading font.
    "font-family": (f.salesforceHeading && headingFont) || f.stack,
    "font-weight": String(f.weight),
    "font-style": f.italic ? "italic" : "normal",
    "letter-spacing": f.spacing,
    "text-shadow": s === "pastel" ? "none" : "0 0 2px rgb(0 0 0 / 30%)",
    "box-shadow": "none",
  };
  if (s === "neon") {
    decl["text-shadow"] = `0 0 4px ${text}`;
    decl["box-shadow"] = `0 0 6px ${hsl(h, 100, 55)}, 0 0 12px ${hsl(h + 70, 100, 50)}`;
  }
  return decl;
}

// Same declarations as a React style object.
export function badgeStyleObject(style, color, font, textColor) {
  return Object.fromEntries(
    Object.entries(badgeDeclarations(style, color, font, textColor)).map(([k, v]) => [
      k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()),
      v,
    ])
  );
}
