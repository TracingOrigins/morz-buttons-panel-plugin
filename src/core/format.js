export function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function formatValue(command, arg) {
  return arg === undefined || arg === "" ? String(command) : `${command}:${arg}`;
}

export function parseCommand(value) {
  const raw = String(value || "").trim();
  const split = raw.indexOf(":");
  if (split < 0) return { name: raw, args: [] };
  let arg = raw.slice(split + 1);
  if (/^-?\d+$/.test(arg)) arg = Number(arg);
  else if (arg === "true") arg = true;
  else if (arg === "false") arg = false;
  return { name: raw.slice(0, split), args: arg === "" ? [] : [arg] };
}

export function normalizeUrl(raw) {
  let url = String(raw || "").trim();
  if (/^\/\//.test(url)) url = `https:${url}`;
  else if (/^www\./i.test(url)) url = `https://${url}`;
  return url;
}

export function isSafeUrl(url) {
  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) return false;
  return !/^(javascript|data|file|vbscript):/i.test(url);
}

export function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
