<img src="src/assets/img/miljo128.png" width="64"/>

# Miljö - Salesforce Org Differentiator

A Chrome Extension (Manifest V3) that helps you visually differentiate between multiple Salesforce organizations with custom favicons, badges, and color themes.

## Features

- **Custom Favicons** - Generate dynamic favicons with custom colors, symbols, and flag patterns
- **Badge Injection** - Display organization name badges in the Salesforce app launcher
- **200+ Icons** - Choose from Salesforce's symbol library for your favicon
- **30+ Flag Themes** - Country flags, pride flags, and gradient styles
- **Per-Org Settings** - Each Salesforce org saves its own configuration
- **Real-time Updates** - Changes apply instantly without page refresh
- **Persistent Storage** - Settings sync across Chrome sessions

## Installation

### From Source (Development)

1. Ensure [Node.js](https://nodejs.org/) version >= **18**
2. Clone this repository:
   ```bash
   git clone https://github.com/FredrikBurlin/miljo-v2.git
   cd miljo-v2
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```
5. Load the extension in Chrome:
   1. Navigate to `chrome://extensions/`
   2. Enable **Developer mode** (toggle in top right)
   3. Click **Load unpacked**
   4. Select the `build` folder

### Production Build

```bash
npm run build
```

This creates a packaged extension in `zip/miljo-{version}.zip` ready for Chrome Web Store submission.

## Usage

1. Navigate to any Salesforce org (*.salesforce.com or *.force.com)
2. Click the Miljö extension icon in your browser toolbar
3. Configure your org:
   - **Name** - Display name for the badge
   - **Color** - Select a color theme (HSL-based)
   - **Icon** - Choose from 200+ Salesforce symbols
   - **Flag** - Select a flag or gradient pattern
4. Settings are automatically saved and applied

## Testing

### Manual Testing Checklist

#### Basic Functionality
- [ ] Load extension in Chrome (Developer mode)
- [ ] Navigate to a Salesforce org
- [ ] Open extension popup
- [ ] Set org name, color, icon, and flag
- [ ] Verify favicon updates in the browser tab
- [ ] Verify badge appears in Salesforce UI

#### Multi-Org Testing
- [ ] Configure settings for Org A
- [ ] Navigate to Org B and configure different settings
- [ ] Return to Org A and verify original settings persist
- [ ] Restart browser and verify all settings remain

#### Edge Cases
- [ ] Test with very long org names
- [ ] Test color picker at extreme values (0, 180, 360)
- [ ] Test rapid setting changes
- [ ] Test on both *.salesforce.com and *.force.com domains

### Development Testing

```bash
# Start dev server with hot reload
npm start

# Watch for console errors in:
# - Chrome DevTools (F12) on Salesforce pages
# - Extension service worker (chrome://extensions/ → Inspect views)
```

### Browser Compatibility
- Chrome 88+ (Manifest V3 required)
- Edge 88+ (Chromium-based)

## Project Structure

```
src/
├── assets/img/              # Extension icons (16, 32, 48, 128px)
├── libs/
│   ├── icons/icons.js       # Salesforce symbol definitions
│   ├── flags/flags.js       # Flag & gradient configurations
│   └── utils.js             # Core utilities
├── pages/
│   ├── Background/          # Service Worker
│   ├── Content/             # Content script (favicon & badge injection)
│   ├── Popup/               # Extension popup UI
│   ├── Options/             # Options page
│   └── Panel/               # DevTools panel
└── manifest.json            # Extension manifest
```

## Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server with hot reload (port 3000) |
| `npm run build` | Production build + zip package |
| `npm run prettier` | Format code with Prettier |

### Custom Port

```bash
PORT=6002 npm start
```

### Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety (Options & Panel pages)
- **Webpack 5** - Module bundler with HMR
- **Babel 7** - JavaScript transpilation
- **Chrome Extension Manifest V3** - Modern extension APIs

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see [LICENSE](LICENSE) for details.

## Acknowledgments

- Built on [chrome-extension-boilerplate-react](https://github.com/lxieyang/chrome-extension-boilerplate-react) by Michael Xieyang Liu
- Icons from Salesforce Lightning Design System


link https://chrome.google.com/webstore/devconsole/0effbedc-2f8d-445f-8411-e7a647657257/bemielpooiedlbjigecgcengagoedfpi/edit/listing