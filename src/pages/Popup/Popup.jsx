import React, { useEffect, useMemo, useState } from "react";
import { getMiljoHost } from "../../utils/getMiljoHost";
import "./Popup.css";
import { symbolNames, symbols } from "../../libs/icons/icons.js";
import {
  STYLES,
  FONTS,
  TEXT_COLORS,
  cssBackground,
  svgGradient,
  normalizeStyle,
  normalizeFont,
  normalizeTextColor,
  textColorValue,
  randomTextColor,
  badgeStyleObject,
  fontFaceCss,
  getFont,
} from "../../libs/theme.js";

// Register the bundled badge fonts for the font picker and preview.
const fontFaces = document.createElement("style");
fontFaces.textContent = fontFaceCss(chrome.runtime.getURL("fonts/"));
document.head.appendChild(fontFaces);


const DEFAULT_COLOR = "187";
const DEFAULT_USER = "Cloudy";
const DEFAULT_SYMBOL = "salesforce1";

const HUES = Array.from({ length: 24 }, (_, i) => i * 15);
// Text color swatches: white + black, then 22 light hues (2 rows of 12).
const TEXT_SWATCHES = [
  "white",
  "black",
  ...Array.from({ length: 22 }, (_, i) => `hsl(${Math.round(i * (360 / 22))}, 90%, 72%)`),
];
const CUSTOMIZE_KEY = "miljo-customize-open";
const SALESFORCE_HOST = /(^|\.)(salesforce|force|salesforce-setup|visualforce)\.com$/;
const PREVIEW_GRADIENT = "miljo-preview-gradient";

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Open a live-preview channel to the tab's content script. Tabs opened before
// the extension was (re)loaded have no content script yet, so inject it first.
function connectToTab(tabId, onReady) {
  const connect = () => onReady(chrome.tabs.connect(tabId, { name: "miljo-preview" }));
  chrome.tabs.sendMessage(tabId, { type: "MILJO_PING" }, () => {
    if (!chrome.runtime.lastError) return connect();
    chrome.scripting.executeScript(
      { target: { tabId }, files: ["contentScript.bundle.js"] },
      () => {
        if (!chrome.runtime.lastError) connect();
      }
    );
  });
}

// All icons come from one inline sprite (rendered once below). Referencing an
// external sprite file made Chrome fetch it once per icon — 545 times.
function Icon({ name, className = "slds-button__icon", fill }) {
  return (
    <svg className={className} viewBox="0 0 52 52" aria-hidden="true">
      <use href={`#${name}`} fill={fill} />
    </svg>
  );
}

const Sprite = React.memo(function Sprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: symbols }}
    />
  );
});

function Unsupported() {
  return (
    <div className="miljo">
      <Sprite />
      <header className="slds-modal__header">
        <h1 className="slds-modal__title slds-text-heading_medium">Miljö Settings</h1>
      </header>
      <div className="slds-modal__content miljo-empty">
        <Icon name="salesforce1" className="miljo-empty__icon" />
        <p className="slds-text-heading_small">Open a Salesforce org</p>
        <p className="slds-text-color_weak slds-m-top_xx-small">
          Switch to a tab on salesforce.com or force.com and open Miljö again.
        </p>
      </div>
    </div>
  );
}

// Label + [swatch ▾] [Random] trigger, with its picker panel right underneath.
function PickerField({ id, label, open, onToggle, onRandom, trigger, children }) {
  return (
    <div className="slds-form-element">
      <span className="slds-form-element__label" id={`${id}-label`}>
        {label}
      </span>
      <div className="miljo-row">
        <button
          type="button"
          className="slds-button slds-button_neutral miljo-picker"
          aria-expanded={open}
          aria-labelledby={`${id}-label`}
          onClick={onToggle}
        >
          {trigger}
          <Icon name="down" className="slds-button__icon miljo-picker__chevron" />
        </button>
        <button type="button" className="slds-button slds-button_neutral" onClick={onRandom}>
          Random
        </button>
      </div>
      {open && <div className="miljo-panel">{children}</div>}
    </div>
  );
}

export default function Popup() {
  const [user, setUser] = useState(DEFAULT_USER);
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [symbol, setSymbol] = useState(DEFAULT_SYMBOL);
  const [style, setStyle] = useState(normalizeStyle());
  const [font, setFont] = useState(normalizeFont());
  const [textColor, setTextColor] = useState(normalizeTextColor());
  const [host, setHost] = useState("");
  const [supported, setSupported] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [port, setPort] = useState(null);
  const [open, setOpen] = useState(null); // null | "icon" | "color" | "text"
  const [iconQuery, setIconQuery] = useState("");
  const [customizing, setCustomizing] = useState(
    () => localStorage.getItem(CUSTOMIZE_KEY) === "1"
  );

  useEffect(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      let hostname = "";
      try {
        hostname = new URL(tab?.url).hostname;
      } catch {
        /* not a web page */
      }
      if (!SALESFORCE_HOST.test(hostname)) {
        setSupported(false);
        return;
      }
      const hostKey = getMiljoHost(tab.url);
      setHost(hostKey);
      chrome.storage.sync.get([hostKey], (result) => {
        const saved = result[hostKey];
        if (saved) {
          setUser(saved.user || DEFAULT_USER);
          setColor(saved.color || DEFAULT_COLOR);
          setSymbol(saved.symbol || DEFAULT_SYMBOL);
          setStyle(normalizeStyle(saved.style ?? saved.flag));
          setFont(normalizeFont(saved.font));
          setTextColor(normalizeTextColor(saved.textColor));
        }
        setLoaded(true);
      });
      connectToTab(tab.id, (p) => {
        p.onDisconnect.addListener(() => {
          void chrome.runtime.lastError;
          setPort(null);
        });
        setPort(p);
      });
    });
  }, []);

  // Push every edit to the page so it updates as you go.
  const settings = useMemo(
    () => ({ user, color, symbol, style, font, textColor }),
    [user, color, symbol, style, font, textColor]
  );
  useEffect(() => {
    if (loaded && port) port.postMessage({ settings });
  }, [loaded, port, settings]);

  const visibleIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase().replace(/\s+/g, "_");
    return q ? symbolNames.filter((n) => n.includes(q)) : symbolNames;
  }, [iconQuery]);

  if (!supported) return <Unsupported />;

  const toggle = (panel) => setOpen((cur) => (cur === panel ? null : panel));
  const background = cssBackground(style, color);
  const gradientFill = `url(#${PREVIEW_GRADIENT})`;
  const badgeFont = getFont(font);
  const textValue = textColorValue(textColor);

  const toggleCustomize = () => {
    setCustomizing((cur) => {
      localStorage.setItem(CUSTOMIZE_KEY, cur ? "0" : "1");
      return !cur;
    });
  };

  // Randomize everything except the name. Text stays readable: black on
  // Pastel, white otherwise.
  const feelingLucky = () => {
    const nextStyle = pick(STYLES).id;
    setColor(String(Math.floor(Math.random() * 360)));
    setStyle(nextStyle);
    setFont(pick(FONTS).id);
    setSymbol(pick(symbolNames));
    setTextColor(nextStyle === "pastel" ? "black" : "white");
  };

  const save = (e) => {
    e.preventDefault();
    if (!host) return;
    // Content scripts listen for storage changes, so every open tab of this
    // org updates right away.
    chrome.storage.sync.set({ [host]: settings }, () => window.close());
  };

  return (
    <form className="miljo" onSubmit={save}>
      <Sprite />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs dangerouslySetInnerHTML={{ __html: svgGradient(style, color, PREVIEW_GRADIENT) }} />
      </svg>

      <header className="slds-modal__header">
        <h1 className="slds-modal__title slds-text-heading_medium">Miljö Settings</h1>
        {host && (
          <p className="slds-m-top_xx-small miljo-tagline">
            <span className="miljo-host">{host}</span>
          </p>
        )}
      </header>

      <div className="slds-modal__content miljo-content">
        {/* ── Preview: stays pinned while you scroll the options ── */}
        <div className="miljo-preview" aria-label="Preview">
          <div className="miljo-tab">
            <Icon name={symbol} className="miljo-tab__favicon" fill={gradientFill} />
            <span className="miljo-tab__title">Home | Salesforce</span>
            <Icon name="close" className="miljo-tab__close" />
          </div>
          <div className="miljo-preview__bar">
            <Icon name="apps" className="miljo-preview__apps" />
            <span
              className="miljo-preview__badge"
              style={{
                ...badgeStyleObject(style, color, font, textColor),
                fontSize: `calc(0.8125rem * ${badgeFont.scale})`,
              }}
            >
              <Icon name={symbol} className="miljo-preview__badge-icon" fill={textValue} />
              <span className="miljo-preview__badge-text" style={{ top: `${badgeFont.nudge}em` }}>
                {user || "\u00A0"}
              </span>
            </span>
          </div>
        </div>

        <div className="miljo-fields">
          {/* ── Quick start: name + lucky ── */}
          <div className="slds-form-element">
            <label className="slds-form-element__label" htmlFor="miljo-name">
              Org name
            </label>
            <div className="slds-form-element__control">
              <input
                id="miljo-name"
                type="text"
                className="slds-input"
                placeholder="e.g. UAT"
                value={user}
                maxLength={24}
                onChange={(e) => setUser(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <div className="miljo-quick">
            <button type="button" className="slds-button slds-button_neutral miljo-lucky" onClick={feelingLucky}>
              <Icon name="refresh" className="slds-button__icon slds-button__icon_left" />
              I'm feeling lucky
            </button>
            <button
              type="button"
              className="slds-button miljo-customize-toggle"
              aria-expanded={customizing}
              aria-controls="miljo-customize"
              onClick={toggleCustomize}
            >
              Customize
              <Icon
                name={customizing ? "chevronup" : "chevrondown"}
                className="slds-button__icon slds-button__icon_right"
              />
            </button>
          </div>

          {/* ── Full customization ── */}
          {customizing && (
            <div className="miljo-customize" id="miljo-customize">
              <PickerField
                id="miljo-icon"
                label="Icon"
                open={open === "icon"}
                onToggle={() => toggle("icon")}
                onRandom={() => setSymbol(pick(symbolNames))}
                trigger={<Icon name={symbol} className="miljo-picker__icon" fill={gradientFill} />}
              >
                <div className="slds-form-element__control slds-input-has-icon slds-input-has-icon_left">
                  <svg
                    className="slds-icon slds-input__icon slds-input__icon_left slds-icon-text-default"
                    viewBox="0 0 52 52"
                    aria-hidden="true"
                  >
                    <use href="#search" />
                  </svg>
                  <input
                    type="search"
                    className="slds-input"
                    placeholder={`Search ${symbolNames.length} icons`}
                    value={iconQuery}
                    onChange={(e) => setIconQuery(e.target.value)}
                    aria-label="Search icons"
                    autoFocus
                  />
                </div>
                <div className="miljo-icons" role="radiogroup" aria-label="Icon">
                  {visibleIcons.map((name) => {
                    const selected = symbol === name;
                    return (
                      <button
                        type="button"
                        key={name}
                        role="radio"
                        aria-checked={selected}
                        className={`miljo-icon${selected ? " is-selected" : ""}`}
                        onClick={() => setSymbol(name)}
                        title={name.replace(/_/g, " ")}
                      >
                        <Icon name={name} className="miljo-icon__svg" fill={selected ? gradientFill : undefined} />
                      </button>
                    );
                  })}
                  {visibleIcons.length === 0 && (
                    <p className="slds-text-color_weak miljo-icons__empty">No icons match “{iconQuery}”.</p>
                  )}
                </div>
              </PickerField>

              <PickerField
                id="miljo-color"
                label="Color"
                open={open === "color"}
                onToggle={() => toggle("color")}
                onRandom={() => setColor(String(Math.floor(Math.random() * 360)))}
                trigger={<span className="miljo-picker__swatch" style={{ background }} />}
              >
                <div className="miljo-hues" role="radiogroup" aria-label="Color">
                  {HUES.map((hue) => (
                    <button
                      type="button"
                      key={hue}
                      role="radio"
                      aria-checked={color === String(hue)}
                      className={`miljo-hue${color === String(hue) ? " is-selected" : ""}`}
                      style={{ background: cssBackground(style, hue) }}
                      onClick={() => setColor(String(hue))}
                      title={`Hue ${hue}°`}
                    />
                  ))}
                </div>
                <input
                  type="range"
                  min="0"
                  max="359"
                  className="miljo-hue-slider"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  aria-label="Fine-tune hue"
                />
              </PickerField>

              <PickerField
                id="miljo-text"
                label="Text color"
                open={open === "text"}
                onToggle={() => toggle("text")}
                onRandom={() => setTextColor(randomTextColor())}
                trigger={<span className="miljo-picker__swatch miljo-picker__swatch_text" style={{ background: textValue }} />}
              >
                <div className="miljo-hues" role="radiogroup" aria-label="Text color">
                  {TEXT_SWATCHES.map((value) => {
                    const selected = textColor === value;
                    const label = TEXT_COLORS.find((c) => c.id === value)?.label || value;
                    return (
                      <button
                        type="button"
                        key={value}
                        role="radio"
                        aria-checked={selected}
                        aria-label={label}
                        title={label}
                        className={`miljo-hue miljo-hue_text${selected ? " is-selected" : ""}`}
                        style={{ background: textColorValue(value) }}
                        onClick={() => setTextColor(value)}
                      />
                    );
                  })}
                </div>
              </PickerField>

              <div className="slds-form-element">
                <span className="slds-form-element__label" id="miljo-style-label">
                  Style
                </span>
                <div className="miljo-styles" role="radiogroup" aria-labelledby="miljo-style-label">
                  {STYLES.map((s) => (
                    <button
                      type="button"
                      key={s.id}
                      role="radio"
                      aria-checked={style === s.id}
                      className={`miljo-style${style === s.id ? " is-selected" : ""}`}
                      onClick={() => setStyle(s.id)}
                      title={s.label}
                    >
                      <span className="miljo-style__chip" style={{ background: cssBackground(s.id, color) }} />
                      <span className="miljo-style__label">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="slds-form-element">
                <span className="slds-form-element__label" id="miljo-font-label">
                  Badge font
                </span>
                <div className="miljo-fonts" role="radiogroup" aria-labelledby="miljo-font-label">
                  {FONTS.map((f) => (
                    <button
                      type="button"
                      key={f.id}
                      role="radio"
                      aria-checked={font === f.id}
                      aria-label={f.label}
                      className={`miljo-font${font === f.id ? " is-selected" : ""}`}
                      onClick={() => setFont(f.id)}
                      title={f.label}
                    >
                      <span
                        className="miljo-font__sample"
                        style={{
                          fontFamily: f.stack,
                          fontWeight: f.weight,
                          fontStyle: f.italic ? "italic" : "normal",
                          fontSize: `calc(0.875rem * ${f.scale})`,
                        }}
                      >
                        <span style={{ position: "relative", top: `${f.nudge}em` }}>Aa</span>
                      </span>
                      <span className="miljo-style__label">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="slds-modal__footer">
        <button type="button" className="slds-button slds-button_neutral" onClick={() => window.close()}>
          Cancel
        </button>
        <button type="submit" className="slds-button slds-button_brand" disabled={!host}>
          Save
        </button>
      </footer>
    </form>
  );
}
