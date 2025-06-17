import { symbols } from "../../../libs/icons/icons.js";
import { flagGradients } from "../../../libs/flags/flags.js";

function makeIconBody({ color = "187", symbol = "save", flag = "gradient" } = {}) {
  // symbols is a string of <symbol> elements
  // flagGradients is a function returning a string of <linearGradient>/<radialGradient> elements
  return `
    <svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 52 52'>
      <defs>
        ${flagGradients()}
        ${symbols}
        <linearGradient id="gradient" gradientTransform="rotate(45)">
          <stop offset="16.66%" stop-color="hsl(${color}, 90%, 55%)" />
          <stop offset="83.3%" stop-color="hsl(${color}, 90%, 43%)" />
        </linearGradient>
      </defs>
      <use href="#${symbol}" fill="url(#${flag})"/>
    </svg>`;
}

export function updateFavIcon({ color = "187", symbol = "save", flag = "gradient" } = {}) {
  const svg = makeIconBody({ color, symbol, flag });
  const url = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = url;
}

// Expose updateFavIcon to window for scripting
if (typeof window !== 'undefined') {
  window.updateFavIcon = updateFavIcon;
} 