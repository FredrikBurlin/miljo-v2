const addBadge = (text, color, flag) => {
  // Check if badge already exists
  let badge = document.querySelector(".miljo-badge");

  // If the badge doesn't exist, create a new one
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "miljo-badge"; // Assign a unique class to our badge for identification
  }

  // Update badge text content
  badge.textContent = text;

  // Apply styles and classes to the badge
  if (flag && flag !== "gradient") {
    badge.setAttribute("class", "miljo-badge  " + flag);
    badge.style.textShadow = "#303030bd 0px 0px 3px";
  } else {
    badge.setAttribute("class", "miljo-badge");
    badge.style.backgroundColor = `hsl(${color}, 90%, 50%)`;
    badge.style.margin = "0 8px"; // Adjust as per your requirements
  }

  // Insert the badge inside the appLauncher container, but after the <one-app-launcher-header>
  const appLauncherContainer = document.querySelector(
    ".appLauncher.slds-context-bar__icon-action"
  );
  const oneAppLauncherHeader = appLauncherContainer.querySelector(
    "one-app-launcher-header"
  );

  // Insert the badge right after the oneAppLauncherHeader
  oneAppLauncherHeader.insertAdjacentElement("afterend", badge);

  // Ensure the parent container uses flexbox styling for consistent spacing and alignment
  appLauncherContainer.style.display = "flex";
  appLauncherContainer.style.alignItems = "center"; // Vertical centering
};

export { addBadge };
