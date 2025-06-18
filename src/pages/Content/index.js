import { printLine } from './modules/printLine';
import { injectBadgeCSS } from './modules/injectBadge';
import { updateFavIcon } from './modules/injectFavIcon';
import { getMiljoHost } from '../../utils/getMiljoHost';

console.log('Content script works!');
console.log('Must reload extension for modifications to take effect.');

printLine("Using the 'printLine' function from the Print Module");

// Expose injectBadgeCSS to window for scripting
window.injectBadgeCSS = injectBadgeCSS;
// Expose updateFavIcon to window for scripting
window.updateFavIcon = updateFavIcon;

// On page load, inject badge using storage values
(function() {
  const hostKey = getMiljoHost(window.location.href);
  chrome.storage.sync.get([hostKey], (result) => {
    const data = result[hostKey] || {};
    updateFavIcon({
      color: data.color || "187",
      symbol: data.symbol || "salesforce1",
      flag: data.flag || "gradient"
    });
    // Inject badge with user, color, and flag from storage
    injectBadgeCSS(data.user || "Cloudy", data.color || "187", data.flag || "gradient");
  });
})();

// Listen for messages from the popup to update the favicon and badge
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "UPDATE_FAVICON") {
    updateFavIcon({
      color: message.color,
      symbol: message.symbol,
      flag: message.flag,
    });
    // Also update badge with new user, color, and flag from storage
    const hostKey = getMiljoHost(window.location.href);
    chrome.storage.sync.get([hostKey], (result) => {
      const data = result[hostKey] || {};
      injectBadgeCSS(data.user || "Cloudy", data.color || "187", data.flag || "gradient");
    });
  }
});
