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
      return "linear-gradient(45deg, #fe0000 16.66%, #fd8c00 16.66%, #ffe500 33.32%, #119f0b 49.98%, #0644b3 66.64%, #c22edc 83.3%)";
    case "transgender":
      return "linear-gradient(45deg, #5bcefa 20%, #f5a9b8 20%, #ffffff 40%, #f5a9b8 60%, #5bcefa 80%)";
    case "philly":
      return "linear-gradient(45deg, #181818 12.5%, #784f17 12.5%, #fe0000 25%, #fd8c00 37.5%, #ffe500 50%, #119f0b 62.5%, #0644b3 75%, #c22edc 87.5%)";
    case "genderfluid":
      return "linear-gradient(45deg, #ff77a3 20%, #ffffff 20%, #be18d6 40%, #181818 60%, #333ebd 80%)";
    case "bisexual":
      return "linear-gradient(45deg, #d60270 40%, #9b4f96 40%, #0038a8 60%)";
    case "jk":
      return "linear-gradient(45deg, rgb(254, 0, 0) 16.66%, rgb(253, 140, 0) 16.66%, rgb(255, 229, 0) 33.32%, rgb(17, 159, 11) 49.98%, rgb(6, 68, 179) 66.64%, rgb(194, 46, 220) 83.3%)";
    case "australia":
      return "linear-gradient(180deg, #012169 14.285%, #012169 14.285%, #e4002b 28.57%, #ffffff 42.855%, #e4002b 57.14%, #012169 71.425%, #012169 85.71%)";
    case "sweden":
      return "linear-gradient(45deg, rgb(0, 85, 155) 40%, rgb(255, 206, 0) 40%, rgb(0, 85, 155) 60%)";
    case "japan":
      return "radial-gradient(circle, rgb(188, 0, 45) 30%, rgb(255, 255, 255) 30%)";
    case "india":
      return "linear-gradient(180deg, #ff9933 33.33%, #ffffff 33.33%, #000080 48.33%, #ffffff 51.66%, #138808 66.66%)";
    case "usa":
      return "linear-gradient(90deg, #b22234 33.33%, #ffffff 33.33%, #ffffff 66.66%, #3c3b6e 66.66%)";
    case "brazil":
      return "radial-gradient(circle, #009b3a 30%, #ffdf00 30%)";
    case "germany":
      return "linear-gradient(180deg, #000000 33.33%, #dd0000 33.33%, #dd0000 66.66%, #ffce00 66.66%)";
    case "southKorea":
      return "radial-gradient(circle, #003478 30%, #c60c30 30%)";
    case "canada":
      return "linear-gradient(180deg, #ff0000 50%, #ffffff 50%, #ff0000 100%)";
    case "mexico":
      return "radial-gradient(circle, #006847 30%, #ce1126 30%)";
    case "italy":
      return "linear-gradient(90deg, #009246 33.33%, #ffffff 33.33%, #ffffff 66.66%, #ce2b37 66.66%)";
    case "france":
      return "linear-gradient(90deg, #002395 33.33%, #ffffff 33.33%, #ffffff 66.66%, #ed2939 66.66%)";
    case "uk":
      return "linear-gradient(90deg, #00247d 40%, #cf142b 40%, #cf142b 60%, #00247d 60%)";
    case "nigeria":
      return "radial-gradient(circle, #008753 30%, #ffffff 30%)";
    case "spain":
      return "linear-gradient(90deg, #aa151b 40%, #f1bf00 40%, #f1bf00 60%, #aa151b 60%)";
    case "southAfrica":
      return "radial-gradient(circle, #007a4d 30%, #b57d2e 30%)";
    case "egypt":
      return "linear-gradient(180deg, #ce1126 33.33%, #ffffff 33.33%, #ffffff 66.66%, #000000 66.66%)";
    case "newZealand":
      return "radial-gradient(circle, #00247d 30%, #cc142b 30%)";
    case "netherlands":
      return "linear-gradient(180deg, #21468b 33.33%, #ffffff 33.33%, #ffffff 66.66%, #ae1c28 66.66%)";
    case "turkey":
      return "radial-gradient(circle, #e30a17 30%, #ffffff 30%)";
    case "greece":
      return "linear-gradient(90deg, #0d5eaf 40%, #ffffff 40%, #ffffff 60%, #0d5eaf 60%)";
    case "poland":
      return "radial-gradient(circle, #dc143c 30%, #ffffff 30%)";
    case "russia":
      return "linear-gradient(180deg, #ffffff 33.33%, #0000ff 33.33%, #0000ff 66.66%, #ff0000 66.66%)";
    default:
      return `repeating-linear-gradient(45deg, hsl(${color}, 95%, 50%), hsl(${color}, 95%, 52%) 40px, hsl(${color}, 80%, 42%) 40px, hsl(${color}, 80%, 44%) 80px)`;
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

export { delay, makeIconBody, makeProdBanner, updateFavIcon, cssBackground };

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
