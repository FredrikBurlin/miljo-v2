import { printLine } from './modules/printLine';
import { observeBadgeInjection, injectBadgeCSS } from './modules/injectBadge';
import { updateFavIcon } from './modules/injectFavIcon';
import { getMiljoHost } from '../../utils/getMiljoHost';

console.log('Content script works!');
console.log('Must reload extension for modifications to take effect.');

printLine("Using the 'printLine' function from the Print Module");

observeBadgeInjection("My Prod", 152);

// Expose injectBadgeCSS to window for scripting
window.injectBadgeCSS = injectBadgeCSS;
// Expose updateFavIcon to window for scripting
window.updateFavIcon = updateFavIcon;

// Automatically inject the favicon on page load, using storage if available
(function() {
  const hostKey = getMiljoHost(window.location.href);
  chrome.storage.sync.get([hostKey], (result) => {
    const data = result[hostKey] || {};
    updateFavIcon({
      color: data.color || "187",
      symbol: data.symbol || "salesforce1",
      flag: data.flag || "gradient"
    });
  });
})();

// Listen for messages from the popup to update the favicon
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "UPDATE_FAVICON") {
    updateFavIcon({
      color: message.color,
      symbol: message.symbol,
      flag: message.flag,
    });
  }
});
