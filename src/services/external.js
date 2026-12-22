export function openExternal(url) {
  const hosts = [window, window.parent, window.top, window.opener];
  for (const host of hosts) {
    if (!host) continue;
    const fn = host.openUrl;
    if (typeof fn !== "function") continue;
    try {
      fn.call(host, url);
      return true;
    } catch (_) {
      try {
        fn.call(host, { url });
        return true;
      } catch (_) { /* 继续尝试其它方式 */ }
    }
  }
  try {
    if (window.open(url, "_blank")) return true;
  } catch (_) { /* 继续尝试其它方式 */ }
  try {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    return true;
  } catch (_) { /* 继续尝试其它方式 */ }
  try {
    window.open(url);
    return true;
  } catch (_) {
    return false;
  }
}
