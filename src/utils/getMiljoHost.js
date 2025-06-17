export function getMiljoHost(url) {
  try {
    const addr = new URL(url);
    return addr.host.split(".")[0];
  } catch {
    return "";
  }
} 