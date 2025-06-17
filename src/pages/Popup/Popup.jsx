import React, { useEffect, useState } from "react";
import { getMiljoHost } from "../../utils/getMiljoHost";
import logo from '../../assets/img/logo.svg';
import Greetings from '../../containers/Greetings/Greetings';
import './Popup.css';
import { symbolNames } from "../../libs/icons/icons.js";
import { flagNames } from "../../libs/flags/flags.js";
import { makeIconBody, updateFavIcon } from "../../libs/utils.js";

const DEFAULT_COLOR = "187";
const DEFAULT_USER = "Cloudy";
const DEFAULT_SYMBOL = "salesforce1";
const DEFAULT_FLAG = "gradient";

export default function Popup() {
  const [miljoUser, setMiljoUser] = useState(DEFAULT_USER);
  const [miljoColor, setMiljoColor] = useState(DEFAULT_COLOR);
  const [miljoHost, setMiljoHost] = useState("");
  const [tabId, setTabId] = useState(null);
  const [miljoSymbol, setMiljoSymbol] = useState(DEFAULT_SYMBOL);
  const [miljoFlag, setMiljoFlag] = useState(DEFAULT_FLAG);

  useEffect(() => {
    chrome.tabs.query({ active: true, lastFocusedWindow: true }, (tabs) => {
      const url = tabs[0]?.url;
      const id = tabs[0]?.id;
      if (!url) return;
      const hostKey = getMiljoHost(url);
      setMiljoHost(hostKey);
      setTabId(id);

      chrome.storage.sync.get([hostKey], (result) => {
        if (result[hostKey]) {
          setMiljoUser(result[hostKey].user || DEFAULT_USER);
          setMiljoColor(result[hostKey].color || DEFAULT_COLOR);
          setMiljoSymbol(result[hostKey].symbol || DEFAULT_SYMBOL);
          setMiljoFlag(result[hostKey].flag || DEFAULT_FLAG);
        }
      });
    });
  }, []);

  const save = () => {
    if (!miljoHost) return;
    const hostObj = {
      [miljoHost]: {
        user: miljoUser,
        color: miljoColor,
        symbol: miljoSymbol,
        flag: miljoFlag,
      },
    };
    chrome.storage.sync.set(hostObj, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(
          tabs[0].id,
          {
            type: "UPDATE_FAVICON",
            color: miljoColor,
            symbol: miljoSymbol,
            flag: miljoFlag,
          }
        );
      });
      chrome.scripting.executeScript({
        target: { tabId: Number(tabId) },
        func: (user, color) => {
          window.injectBadgeCSS(user, color);
        },
        args: [miljoUser, miljoColor],
      });
      window.close();
    });
  };

  return (
    <div style={{ padding: 16, minWidth: 200 }}>
      <label>
        Name:
        <input
          value={miljoUser}
          onChange={e => setMiljoUser(e.target.value)}
          style={{ marginLeft: 8 }}
        />
      </label>
      <br />
      <label>
        Color:
        <input
          type="number"
          value={miljoColor}
          onChange={e => setMiljoColor(e.target.value)}
          style={{ marginLeft: 8 }}
        />
      </label>
      <br />
      <label>
        Icon:
        <select value={miljoSymbol} onChange={e => setMiljoSymbol(e.target.value)} style={{ marginLeft: 8 }}>
          {symbolNames.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </label>
      <br />
      <label>
        Flag:
        <select value={miljoFlag} onChange={e => setMiljoFlag(e.target.value)} style={{ marginLeft: 8 }}>
          <option value="gradient">gradient</option>
          {flagNames.map(name => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </label>
      <br />
      <button onClick={save} style={{ marginTop: 12 }}>Save</button>
    </div>
  );
}
