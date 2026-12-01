// The per-org settings key: the first label of the page's own hostname, e.g.
// "acme--uat" for acme--uat.sandbox.my.salesforce.com. Deliberately ignores
// the URL's query string, so a crafted link can't make one org show another
// org's badge and colors.
export function getMiljoHost(url) {
  try {
    return new URL(url).hostname.split(".")[0];
  } catch {
    return "";
  }
}

// True for production orgs. Everything else Salesforce hosts has a marker in
// the domain: sandboxes (`name--sb.sandbox.my.salesforce.com`), scratch orgs
// (`.scratch.`), Developer Edition (`-dev-ed`, `.develop.`) and Trailhead
// playgrounds (`.trailblaze.`).
export function isProductionHost(hostname) {
  const host = String(hostname).toLowerCase();
  const first = host.split(".")[0];
  if (first.includes("--")) return false;
  if (first.endsWith("-dev-ed")) return false;
  return !/\.(sandbox|scratch|develop|trailblaze)\./.test(host);
}
