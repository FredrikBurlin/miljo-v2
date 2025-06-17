import { symbols } from "./icons/icons.js";
import { flagGradients, flagNames, applyFlag } from "./flags/flags.js";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const makeIconBody = (
  color = "187",
  symbol = "salesforce1",
  flag = "gradient"
) => {
  const paths = symbols;
  const flags = flagGradients;
  return `
    ${paths}
    <defs>
    <linearGradient id="gradient" gradientTransform="rotate(45)">
      <stop offset="16.66%" stop-color="hsl(${color}, 90%, 55%)" />
      <stop offset="83.3%" stop-color="hsl(${color}, 90%, 43%)" />
    </linearGradient>
    ${flags}
    </defs>
    <use href="#${symbol}" fill="url('#${flag}')"/>`;
};

const cssBackground = (flag, color) => {
  switch (flag) {
    case "lgbt":
      return `
        background: linear-gradient(
          45deg,
          #fe0000 16.66%,
          #fd8c00 16.66%,
          33.32%,
          #ffe500 33.32%,
          49.98%,
          #119f0b 49.98%,
          66.64%,
          #0644b3 66.64%,
          83.3%,
          #c22edc 83.3%
        );`;

    case "transgender":
      return `
        background: linear-gradient(
          45deg,
          #5bcefa 20%,
          #f5a9b8 20%,
          40%,
          #ffffff 40%,
          60%,
          #f5a9b8 60%,
          80%,
          #5bcefa 80%
        );`;

    case "philly":
      return `
        background: linear-gradient(
          45deg,
          #181818 12.5%,
          #784f17 12.5%,
          25%,
          #fe0000 25%,
          37.5%,
          #fd8c00 37.5%,
          50%,
          #ffe500 50%,
          62.5%,
          #119f0b 62.5%,
          75%,
          #0644b3 75%,
          87.5%,
          #c22edc 87.5%
        );`;

    case "genderfluid":
      return `
        background: linear-gradient(
          45deg,
          #ff77a3 20%,
          #ffffff 20%,
          40%,
          #be18d6 40%,
          60%,
          #181818 60%,
          80%,
          #333ebd 80%
        );`;

    case "bisexual":
      return `
        background: linear-gradient(
          45deg,
          #d60270 40%,
          #9b4f96 40%,
          60%,
          #0038a8 60%
        );`;

    case "jk":
      return `
        background: linear-gradient(
          45deg,
          rgb(254, 0, 0) 16.66%,
          rgb(253, 140, 0) 16.66%,
          33.32%,
          rgb(255, 229, 0) 33.32%,
          49.98%,
          rgb(17, 159, 11) 49.98%,
          66.64%,
          rgb(6, 68, 179) 66.64%,
          83.3%,
          rgb(194, 46, 220) 83.3%
        );`;

    /* Nations */
    case "australia":
      return `
        background: linear-gradient(
          180deg,
          #012169 14.285%,
          #012169 14.285%,
          28.57%,
          #e4002b 28.57%,
          42.855%,
          #ffffff 42.855%,
          57.14%,
          #e4002b 57.14%,
          71.425%,
          #012169 71.425%,
          85.71%,
          #012169 85.71%
        );`;

    case "sweden":
      return `
        background: linear-gradient(
          45deg,
          rgb(0, 85, 155) 40%,
          rgb(255, 206, 0) 40%,
          60%,
          rgb(0, 85, 155) 60%
        );`;

    case "japan":
      return `
        background: radial-gradient(
          circle,
          rgb(188, 0, 45) 30%,
          rgb(255, 255, 255) 30%
        );`;

    case "india":
      return `
        background: linear-gradient(
          180deg,
          #ff9933 33.33%,
          #ffffff 33.33%,
          48.33%,
          #000080 48.33%,
          51.66%,
          #ffffff 51.66%,
          66.66%,
          #138808 66.66%
        );`;

    default:
      return `
        background: repeating-linear-gradient(45deg,
              hsl(${color}, 95%, 50%),
              hsl(${color}, 95%, 52%) 40px,
              hsl(${color}, 80%, 42%) 40px,
              hsl(${color}, 80%, 44%) 80px) !important;`;
  }
};

const makeProdBanner = (miljoFlag, miljoColor) => {
  // Generate the CSS string
  const cssContent = `
        .oneSystemMessage::after {
            content: "";
            display: block;
            height: 0.75rem !important;
            ${cssBackground(miljoFlag, miljoColor)}
        }
        .sfdcBody::before {
            content: "";
            display: block;
            height: 0.75rem !important;
            ${cssBackground(miljoFlag, miljoColor)}
        }
        `;
  // Log to verify that the CSS is generated correctly
  console.log("Generated CSS: ", cssContent);

  // Ensure this code runs after DOM is fully loaded
  window.addEventListener("load", () => {
    let styleTag = document.querySelector("style#customUserStyles");

    // If the style tag doesn't exist, create a new one
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "customUserStyles"; // Give the <style> tag an ID for easy identification
      document.getElementsByTagName("head")[0].appendChild(styleTag);
    }

    // Update the <style> tag content with the generated CSS
    styleTag.innerHTML = cssContent;

    // Log to verify that the style tag is injected
    console.log("Style tag injected into the document.");
  });
};

// used by popup.js and service-worker
const updateFavIcon = (iconBody) => {
  const href =
    "data:image/svg+xml;base64," +
    window.btoa(`
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" display="none">
            ${iconBody}
        </svg>`);
  let link = document.querySelector("link[rel~='icon']");
  console.log("link", link);
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.getElementsByTagName("head")[0].appendChild(link);
  }
  link.href = href;
};

export { delay, makeIconBody, makeProdBanner, updateFavIcon };

// const setLinkTag = (link) => {
//   link.rel = "icon";
//   link.id = "miljo-favicon";
//   link.href = getHref(color, icon, flag);
// };
// if (
//   document?.querySelector("link[rel~='icon']") &&
//   !document.getElementById("miljo-favicon")
// ) {
//   let link = document.querySelector("link[rel~='icon']");
//   setLinkTag(link);
// }
// if (!document?.getElementById("miljo-favicon")) {
//   let link = document.createElement("link");
//   setLinkTag(link);
//   document.head.appendChild(link);
// }
// };
