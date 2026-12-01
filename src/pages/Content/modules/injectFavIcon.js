import { symbols } from "../../../libs/icons/icons.js";
import { svgGradient } from "../../../libs/theme.js";

// Pull a single <symbol> out of the sprite string. The favicon only needs the
// chosen icon; embedding all 545 made a ~490 KB data URL that Chrome had to
// decode on every page and in the tab strip.
export function pickSymbol(name) {
  const find = (id) =>
    symbols.match(new RegExp(`<symbol\\b[^>]*\\bid="${id}"[^>]*>[\\s\\S]*?</symbol>`))?.[0];
  const found = find(name);
  return found ? { id: name, markup: found } : { id: "salesforce1", markup: find("salesforce1") };
}

function makeIconBody({ color, symbol, style }) {
  const icon = pickSymbol(symbol);
  return `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 52 52'>
  <defs>${svgGradient(style, color, "miljo")}${icon.markup}</defs>
  <use href="#${icon.id}" fill="url(#miljo)"/>
</svg>`;
}

export function updateFavIcon({ color, symbol, style }) {
  const svg = makeIconBody({ color, symbol, style });
  const url = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
  // Salesforce can render several icon links; update them all so ours wins.
  let links = document.querySelectorAll("link[rel~='icon']");
  if (!links.length) {
    const link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
    links = [link];
  }
  links.forEach((link) => {
    link.type = "image/svg+xml";
    link.href = url;
  });
}
