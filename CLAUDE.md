# CLAUDE.md - Project Instructions

## Project Overview

**Miljö** is a Chrome Extension (Manifest V3) that helps Salesforce users visually differentiate between multiple Salesforce organizations. It customizes favicons, injects badges, and applies visual theming per org.

## Tech Stack

- **Frontend**: React 18 (JavaScript/JSX)
- **Build**: Webpack 5, Babel 7
- **Extension API**: Chrome Extension Manifest V3
- **Styling**: CSS on top of SLDS 2 (Cosmos), `@salesforce-ux/design-system-2`

## Project Structure

```
src/
├── assets/img/              # Extension icons
├── libs/
│   ├── icons/icons.js       # 200+ Salesforce symbol definitions
│   └── theme.js             # Styles, fonts, text colors (badge + favicon + popup)
├── pages/
│   ├── Content/             # Content script injected into pages
│   │   ├── index.js         # Main entry - handles favicon & badge injection
│   │   └── modules/         # Modular injection logic
│   │       ├── injectBadge.js
│   │       └── injectFavIcon.js
│   └── Popup/               # Extension popup UI (React)
├── utils/
│   └── getMiljoHost.js      # Extracts org host from URL
└── manifest.json            # Chrome extension manifest
```

## Key Files

- `src/manifest.json` - Extension configuration
- `src/pages/Content/index.js` - Main content script logic
- `src/pages/Popup/Popup.jsx` - Main popup UI component
- `webpack.config.js` - Build configuration (popup + content script)
- `src/libs/theme.js` - Styles, fonts, text colors; shared by popup, badge and favicon

## Development Commands

```bash
# Install dependencies
npm install

# Start development server with HMR
npm start

# Build for production (creates zip in /zip folder)
npm run build

# Format code
npm run prettier
```

## Loading the Extension in Chrome

1. Run `npm start` or `npm run build`
2. Open `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the `build` folder

## Architecture

### Data Flow
1. **Content Script** (`src/pages/Content/index.js`):
   - Loads on Salesforce pages
   - Reads org settings from `chrome.storage.sync`
   - Injects favicon and badge CSS

2. **Popup** (`src/pages/Popup/Popup.jsx`):
   - User interface for customization
   - Saves settings to Chrome storage
   - Sends `UPDATE_FAVICON` message to content script

### Storage Schema
```javascript
{
  "org-subdomain": {
    user: "OrgName",      // Display name
    color: "187",         // HSL hue value
    symbol: "salesforce1", // Icon identifier
    style: "shade",       // Gradient style (see STYLES in theme.js)
    font: "classic",      // Badge font (see FONTS in theme.js)
    textColor: "white"    // "white" | "black" | hsl()/hex color
  }
}
```

## Chrome APIs Used

- `chrome.storage.sync` - Persist settings per org
- `chrome.tabs` - Tab manipulation and querying
- `chrome.runtime` - Message passing
- `chrome.scripting` - Script execution

## Testing

### Manual Testing
1. Load the extension in Chrome
2. Navigate to a Salesforce org (*.salesforce.com or *.force.com)
3. Click the extension icon to open the popup
4. Set a name, or open Customize for icon, color, style, text color and font
5. Verify the favicon changes and badge appears

### Testing Different Orgs
- Test with multiple Salesforce orgs to verify each saves separately
- Verify settings persist across browser restarts

## Code Conventions

- Use JSX for React components
- CSS modules are not used; global CSS files per component
- Styles, fonts and text colors go in `src/libs/theme.js`
- Icon definitions in `src/libs/icons/icons.js`

## Common Tasks

### Adding a New Icon
Add to `src/libs/icons/icons.js`:
```javascript
export const icons = {
  // ... existing icons
  newicon: '<svg>...</svg>'
};
```

### Adding a New Style
Add an entry to `STYLES` and a `case` in `gradientStops()` in `src/libs/theme.js`.
The favicon (SVG), badge (CSS) and popup preview all use it automatically.

### Modifying Badge Injection
Edit `src/pages/Content/modules/injectBadge.js`

### Modifying Favicon Generation
Edit `src/pages/Content/modules/injectFavIcon.js` and `svgGradient()` in `src/libs/theme.js`

## Build Output

- `build/` - Unpacked extension files
- `zip/miljo-{version}.zip` - Packaged extension for Chrome Web Store

## Webpack Entry Points

1. `popup` → popup.html (+ `slds2.css`, copied from `@salesforce-ux/design-system-2`)
2. `contentScript` → contentScript.bundle.js

Fonts (`build/fonts`) and third-party licenses (`build/licenses`) are copied by
CopyWebpackPlugin. There is no background service worker.
