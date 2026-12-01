import { injectBadgeCSS } from './modules/injectBadge';
import { updateFavIcon } from './modules/injectFavIcon';
import { getMiljoHost, isProductionHost } from '../../utils/getMiljoHost';
import { normalizeStyle, normalizeFont, normalizeTextColor } from '../../libs/theme';

// No "already loaded" guard on purpose: after the extension is reloaded, the
// old copy of this script is orphaned (its chrome.* listeners are dead) but a
// window flag it set would survive and block the fresh copy the popup injects.
// The popup only injects when nothing answers its ping, so this can't run twice.

const DEFAULTS = { user: 'Cloudy', color: '187', symbol: 'salesforce1' };
const hostKey = getMiljoHost(window.location.href);

// What's currently shown — saved settings, or a live preview from the popup.
let current = {};

const apply = (settings = {}) => {
  current = settings;
  const s = { ...DEFAULTS, ...settings };
  // `flag` is the pre-gradient setting name; map it onto a style.
  const style = normalizeStyle(s.style ?? s.flag);
  updateFavIcon({ color: s.color, symbol: s.symbol, style });
  injectBadgeCSS({
    user: s.user,
    color: s.color,
    style,
    font: normalizeFont(s.font),
    textColor: normalizeTextColor(s.textColor),
    symbol: s.symbol,
    production: isProductionHost(window.location.hostname),
  });
};

const applySaved = () => chrome.storage.sync.get([hostKey], (r) => apply(r[hostKey]));

// On page load, apply the saved settings for this org. Lightning renders its
// header after load, so apply once more then (picks up the heading font used
// by the "Classic" badge font).
applySaved();
// Re-apply what's shown (not what's saved, or it would undo a live preview).
window.addEventListener('load', () => setTimeout(() => apply(current), 1500), { once: true });

// Saved from the popup (in this or any other tab of the same org).
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && changes[hostKey]) apply(changes[hostKey].newValue);
});

// Live preview while the popup is open. When the popup closes, fall back to
// whatever is saved, so unsaved edits (Cancel / click away) are reverted.
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== 'miljo-preview') return;
  port.onMessage.addListener((msg) => apply(msg.settings));
  port.onDisconnect.addListener(applySaved);
});

// Lets the popup check whether a live copy of this script is in the tab.
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === 'MILJO_PING') sendResponse({ ok: true });
});
