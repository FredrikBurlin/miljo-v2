const flagNames = [
  "lgbt",
  "transgender",
  "philly",
  "genderfluid",
  "bisexual",
  "jk",
  "australia",
  "sweden",
  "japan",
  "india",
  "usa",
  "brazil",
  "germany",
  "southKorea",
  "canada",
  "mexico",
  "italy",
  "australia",
  "france",
  "russia",
  "uk",
  "nigeria",
  "spain",
  "southAfrica",
  "egypt",
  "newZealand",
  "netherlands",
  "turkey",
  "greece",
  "poland",
];

const applyFlag = (flag, elementId) => {
  if (!flag) {
    return;
  }
  let flagElement = document.getElementById(elementId);
  flagElement.classList.remove(...flagElement.classList);
  flagElement.classList.add("slds-swatch");
  flagElement.classList.add(flag);
  flagElement.style = `text-shadow: #303030bd 0px 0px 3px;`;
};
// const flagGradients = async () => {
//   return await fetch("./gradients.html");
// };
const flagGradients = () => {
  return `
    <linearGradient id="lgbt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="16.66%" stop-color="#fe0000" />
      <stop offset="16.66%" stop-color="#fd8c00" />
      <stop offset="33.32%" stop-color="#fd8c00" />
      <stop offset="33.32%" stop-color="#ffe500" />
      <stop offset="49.98%" stop-color="#ffe500" />
      <stop offset="49.98%" stop-color="#119f0b" />
      <stop offset="66.64%" stop-color="#119f0b" />
      <stop offset="66.64%" stop-color="#0644b3" />
      <stop offset="83.3%" stop-color="#0644b3" />
      <stop offset="83.3%" stop-color="#c22edc" />
    </linearGradient>
    <linearGradient id="transgender" x1="0" y1="0" x2="1" y2="1">
      <stop offset="20%" stop-color="#5bcefa" />
      <stop offset="20%" stop-color="#f5a9b8" />
      <stop offset="40%" stop-color="#f5a9b8" />
      <stop offset="40%" stop-color="#ffffff" />
      <stop offset="60%" stop-color="#ffffff" />
      <stop offset="60%" stop-color="#f5a9b8" />
      <stop offset="80%" stop-color="#f5a9b8" />
      <stop offset="80%" stop-color="#5bcefa" />
    </linearGradient>
    <linearGradient id="philly" x1="0" y1="0" x2="1" y2="1">
      <stop offset="12.5%" stop-color="#181818" />
      <stop offset="12.5%" stop-color="#784f17" />
      <stop offset="25%" stop-color="#784f17" />
      <stop offset="25%" stop-color="#fe0000" />
      <stop offset="37.5%" stop-color="#fe0000" />
      <stop offset="37.5%" stop-color="#fd8c00" />
      <stop offset="50%" stop-color="#fd8c00" />
      <stop offset="50%" stop-color="#ffe500" />
      <stop offset="62.5%" stop-color="#ffe500" />
      <stop offset="62.5%" stop-color="#119f0b" />
      <stop offset="75%" stop-color="#119f0b" />
      <stop offset="75%" stop-color="#0644b3" />
      <stop offset="87.5%" stop-color="#0644b3" />
      <stop offset="87.5%" stop-color="#c22edc" />
    </linearGradient>
    <linearGradient
      id="genderfluid"
      gradientTransform="rotate(45)"
      x1="0"
      x2="1"
      y1="0"
      y2="1"
    >
      <stop offset="20%" stop-color="#ff77a3" />
      <stop offset="20%" stop-color="#ffffff" />
      <stop offset="40%" stop-color="#ffffff" />
      <stop offset="40%" stop-color="#be18d6" />
      <stop offset="60%" stop-color="#be18d6" />
      <stop offset="60%" stop-color="#181818" />
      <stop offset="80%" stop-color="#181818" />
      <stop offset="80%" stop-color="#333ebd" />
    </linearGradient>
    <linearGradient
      id="bisexual"
      gradientTransform="rotate(45)"
      x1="0"
      x2="1"
      y1="0"
      y2="1"
    >
      <stop offset="40%" stop-color="#d60270" />
      <stop offset="40%" stop-color="#9b4f96" />
      <stop offset="60%" stop-color="#9b4f96" />
      <stop offset="60%" stop-color="#0038a8" />
    </linearGradient>
    <linearGradient id="jk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="16.66%" stop-color="rgb(254, 0, 0)" />
      <stop offset="16.66%" stop-color="rgb(253, 140, 0)" />
      <stop offset="33.32%" stop-color="rgb(253, 140, 0)" />
      <stop offset="33.32%" stop-color="rgb(255, 229, 0)" />
      <stop offset="49.98%" stop-color="rgb(255, 229, 0)" />
      <stop offset="49.98%" stop-color="rgb(17, 159, 11)" />
      <stop offset="66.64%" stop-color="rgb(17, 159, 11)" />
      <stop offset="66.64%" stop-color="rgb(6, 68, 179)" />
      <stop offset="83.3%" stop-color="rgb(6, 68, 179)" />
      <stop offset="83.3%" stop-color="rgb(194, 46, 220)" />
    </linearGradient>
    <linearGradient id="australia" x1="0" y1="0" x2="1" y2="1">
      <stop offset="14.285%" stop-color="#012169" />
      <stop offset="14.285%" stop-color="#012169" />
      <stop offset="28.57%" stop-color="#e4002b" />
      <stop offset="28.57%" stop-color="#e4002b" />
      <stop offset="42.855%" stop-color="#ffffff" />
      <stop offset="42.855%" stop-color="#ffffff" />
      <stop offset="57.14%" stop-color="#e4002b" />
      <stop offset="57.14%" stop-color="#e4002b" />
      <stop offset="71.425%" stop-color="#012169" />
      <stop offset="71.425%" stop-color="#012169" />
      <stop offset="85.71%" stop-color="#012169" />
    </linearGradient>
    <linearGradient id="sweden" x1="0" y1="0" x2="1" y2="1">
      <stop offset="40%" stop-color="rgb(0, 85, 155)" />
      <stop offset="40%" stop-color="rgb(255, 206, 0)" />
      <stop offset="60%" stop-color="rgb(255, 206, 0)" />
      <stop offset="60%" stop-color="rgb(0, 85, 155)" />
    </linearGradient>
    <radialGradient id="japan" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="rgb(188, 0, 45)" />
      <stop offset="30%" stop-color="rgb(255, 255, 255)" />
    </radialGradient>
    <linearGradient id="india" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="33.33%" stop-color="#ff9933" />
      <stop offset="33.33%" stop-color="#ff9933" />
      <stop offset="48.33%" stop-color="#ffffff" />
      <stop offset="48.33%" stop-color="#000080" />
      <stop offset="51.66%" stop-color="#ffffff" />
      <stop offset="51.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#138808" />
      <stop offset="66.66%" stop-color="#138808" />
    </linearGradient>
    <linearGradient id="usa" x1="0" y1="0" x2="1" y2="1">
      <stop offset="33.33%" stop-color="#b22234" />
      <stop offset="33.33%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#3c3b6e" />
    </linearGradient>
    <radialGradient id="brazil" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#009b3a" />
      <stop offset="30%" stop-color="#ffdf00" />
    </radialGradient>
    <linearGradient id="germany" x1="0" y1="0" x2="0" y2="1">
      <stop offset="33.33%" stop-color="#000000" />
      <stop offset="33.33%" stop-color="#dd0000" />
      <stop offset="66.66%" stop-color="#dd0000" />
      <stop offset="66.66%" stop-color="#ffce00" />
    </linearGradient>
    <radialGradient id="southKorea" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#003478" />
      <stop offset="30%" stop-color="#c60c30" />
    </radialGradient>
    <linearGradient id="canada" x1="0" y1="0" x2="0" y2="1">
      <stop offset="50%" stop-color="#ff0000" />
      <stop offset="50%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#ff0000" />
    </linearGradient>
    <radialGradient id="mexico" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#006847" />
      <stop offset="30%" stop-color="#ce1126" />
    </radialGradient>
    <linearGradient id="italy" x1="0" y1="0" x2="1" y2="0">
      <stop offset="33.33%" stop-color="#009246" />
      <stop offset="33.33%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ce2b37" />
    </linearGradient>
    <radialGradient id="australia" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#00008b" />
      <stop offset="30%" stop-color="#ffffff" />
    </radialGradient>
    <linearGradient id="france" x1="0" y1="0" x2="1" y2="0">
      <stop offset="33.33%" stop-color="#002395" />
      <stop offset="33.33%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ed2939" />
    </linearGradient>
    <linearGradient id="uk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="40%" stop-color="#00247d" />
      <stop offset="40%" stop-color="#cf142b" />
      <stop offset="60%" stop-color="#cf142b" />
      <stop offset="60%" stop-color="#00247d" />
    </linearGradient>
    <radialGradient id="nigeria" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#008753" />
      <stop offset="30%" stop-color="#ffffff" />
    </radialGradient>
    <linearGradient id="spain" x1="0" y1="0" x2="1" y2="1">
      <stop offset="40%" stop-color="#aa151b" />
      <stop offset="40%" stop-color="#f1bf00" />
      <stop offset="60%" stop-color="#f1bf00" />
      <stop offset="60%" stop-color="#aa151b" />
    </linearGradient>
    <radialGradient id="southAfrica" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#007a4d" />
      <stop offset="30%" stop-color="#b57d2e" />
    </radialGradient>
    <linearGradient id="egypt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="33.33%" stop-color="#ce1126" />
      <stop offset="33.33%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#000000" />
    </linearGradient>
    <radialGradient id="newZealand" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#00247d" />
      <stop offset="30%" stop-color="#cc142b" />
    </radialGradient>
    <linearGradient id="netherlands" x1="0" y1="0" x2="0" y2="1">
      <stop offset="33.33%" stop-color="#21468b" />
      <stop offset="33.33%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ffffff" />
      <stop offset="66.66%" stop-color="#ae1c28" />
    </linearGradient>
    <radialGradient id="turkey" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#e30a17" />
      <stop offset="30%" stop-color="#ffffff" />
    </radialGradient>
    <linearGradient id="greece" x1="0" y1="0" x2="1" y2="1">
      <stop offset="40%" stop-color="#0d5eaf" />
      <stop offset="40%" stop-color="#ffffff" />
      <stop offset="60%" stop-color="#ffffff" />
      <stop offset="60%" stop-color="#0d5eaf" />
    </linearGradient>
    <radialGradient id="poland" cx="50%" cy="50%" r="80%" fx="50%" fy="50%">
      <stop offset="30%" stop-color="#dc143c" />
      <stop offset="30%" stop-color="#ffffff" />
    </radialGradient>
`;
};

export { flagNames, flagGradients, applyFlag };
