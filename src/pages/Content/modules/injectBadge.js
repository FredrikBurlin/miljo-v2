import { badgeDeclarations, cssBackground, getFont } from "../../../libs/theme.js";
import { pickSymbol } from "./injectFavIcon.js";

// Make a value safe inside a CSS string literal (content: "..."): control
// characters (newline, carriage return, form feed, …) could end the string
// early, so they become spaces; backslashes and quotes are escaped.
const cssString = (value) =>
  String(value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"');

// The chosen icon as a standalone SVG data URL. With `fill` it is drawn in
// that color (background image); without, it's black and used as a CSS mask.
function iconUrl(symbol, fill = "#000") {
  const icon = pickSymbol(symbol);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><defs>${icon.markup}</defs><use href="#${icon.id}" fill="${fill}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const important = (decl, skip = []) =>
  Object.entries(decl)
    .filter(([prop]) => !skip.includes(prop))
    .map(([prop, value]) => `${prop}: ${value} !important;`)
    .join("\n      ");

// Load a bundled font straight from the extension into the page's font set.
// Going through FontFace (bytes, not a URL) keeps the page's CSP font-src out
// of the picture.
const loadedFonts = new Map();
function ensureFont(font) {
  if (!font.file || loadedFonts.has(font.family)) return loadedFonts.get(font.family);
  const promise = fetch(chrome.runtime.getURL(`fonts/${font.file}`))
    .then((r) => r.arrayBuffer())
    .then((buf) => {
      const face = new FontFace(font.family, buf, {
        weight: String(font.weight),
        style: font.italic ? "italic" : "normal",
      });
      document.fonts.add(face);
      return face.load();
    })
    .catch((err) => {
      loadedFonts.delete(font.family);
      console.warn("[Miljö] could not load font", font.family, err);
    });
  loadedFonts.set(font.family, promise);
  return promise;
}

// The font Salesforce uses for headings on this page (e.g. the app name in
// the header), so "Classic" matches the org's own typography.
function salesforceHeadingFont() {
  const el = document.querySelector(
    ".slds-context-bar__app-name, .appName, .slds-page-header__title, h1"
  );
  return el ? getComputedStyle(el).fontFamily : null;
}

// Production-only warning line in the org's colors. Lightning's header is
// fixed to the top, so the line is a fixed overlay along the window's top
// edge; Classic pages get it in the normal flow.
const productionLine = (background) => `
    html::before,
    .sfdcBody::before {
      content: "";
      display: block;
      height: 0.375rem;
      background: ${background} !important;
      pointer-events: none;
    }
    html::before {
      position: fixed;
      inset: 0 0 auto 0;
      z-index: 2147483647;
    }
    /* Classic already has .sfdcBody's line in the flow */
    html:has(.sfdcBody)::before {
      content: none;
    }
`;

export function injectBadgeCSS({ user, color, style, font, textColor, symbol, production }) {
  let el = document.getElementById("miljo-badge-style");
  if (!el) {
    el = document.createElement("style");
    el.id = "miljo-badge-style";
    document.head.appendChild(el);
  }

  const f = getFont(font);
  ensureFont(f);
  const decl = badgeDeclarations(style, color, font, textColor, salesforceHeadingFont());
  const typography = ["font-family", "font-weight", "font-style", "letter-spacing"];
  const typeDecl = typography.map((p) => `${p}: ${decl[p]} !important;`).join(" ");
  const name = cssString(user);
  const mask = iconUrl(symbol);
  const coloredIcon = iconUrl(symbol, decl.color);

  el.textContent = `
    /* Lets the replacement text keep Salesforce's own font size (1em of the
       badge) even though the original text is shrunk to 0. */
    @property --miljo-font-size {
      syntax: "<length>";
      inherits: true;
      initial-value: 13px; /* must be absolute, or the rule is ignored */
    }

    /* ── Salesforce's org badge (header, "Sandbox (NAME)"), when present ──
       Same height as Salesforce's, but pill-shaped like ours. */
    .org-info-badge {
      --miljo-font-size: 1em;
      ${important(decl, typography)}
      border-radius: 2rem !important;
    }
    .org-info-badge .org-info-badge-text {
      font-size: 0 !important;
    }
    .org-info-badge .org-info-badge-text::after {
      content: "${name}";
      position: relative;
      top: ${f.nudge}em;
      font-size: calc(var(--miljo-font-size) * ${f.scale}) !important;
      ${typeDecl}
    }
    /* Swap their org-type icon for ours, same size, in the text color */
    .org-info-badge lightning-icon {
      background: currentColor !important;
      -webkit-mask: ${mask} center / contain no-repeat;
      mask: ${mask} center / contain no-repeat;
    }
    .org-info-badge lightning-icon svg {
      opacity: 0 !important;
    }

    /* ── Fallback: our own pill (icon + name) next to the app launcher ── */
    .appLauncher.slds-context-bar__icon-action::after {
      content: "${name}";
      ${important(decl, ["background"])}
      background: ${coloredIcon} no-repeat 0.55em center / 1.05em 1.05em, ${decl.background} !important;
      font-size: calc(var(--lwc-fontSize1, 0.57rem) * ${f.scale}) !important;
      border-radius: 2rem !important;
      padding: calc(0.2rem + ${f.nudge}em) 0.5rem calc(0.2rem - ${f.nudge}em) 1.85em !important;
      margin: auto !important;
      margin-right: var(--lwc-varSpacingXxSmall, 0.25rem) !important;
      vertical-align: middle;
    }
    /* Salesforce's badge already shows the org; don't show two. */
    body:has(.org-info-badge) .appLauncher.slds-context-bar__icon-action::after {
      content: none !important;
    }

    ${production ? productionLine(cssBackground(style, color)) : ""}
  `;
}
