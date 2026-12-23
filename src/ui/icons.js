import { state } from '../core/state.js';
import { el } from './dom.js';

export const SVG_NS = "http://www.w3.org/2000/svg";

const SVG_TAGS = new Set(["g", "path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);
const SVG_ATTRS = new Set([
  "d", "cx", "cy", "r", "rx", "ry", "x", "y", "x1", "y1", "x2", "y2", "points",
  "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin",
  "opacity", "transform", "viewBox", "preserveAspectRatio", "class",
]);

function normalizeIcon(item) {
  if (typeof item === "string") {
    const value = item.trim();
    return value ? { value, label: value, icon: value, detail: "" } : null;
  }
  if (!item) return null;
  const name = String(item.name || item.value || "").trim();
  if (!name) return null;
  return { value: name, label: name, icon: name, detail: String(item.source || "") };
}

function iconList(result) {
  if (Array.isArray(result)) return result;
  if (result && Array.isArray(result.icons)) return result.icons;
  if (result && Array.isArray(result.items)) return result.items;
  return [];
}

export async function refreshIconOptions() {
  const ui = state.ctx && state.ctx.ui;
  const iconsApi = ui && ui.icons;
  if (iconsApi && typeof iconsApi.list === "function") {
    try {
      const listed = await iconsApi.list();
      state.iconOptions = iconList(listed).map(normalizeIcon).filter(Boolean);
      return state.iconOptions;
    } catch (err) {
      state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    }
  }
  state.iconOptions = [];
  return state.iconOptions;
}

export function getIconOptions() {
  return state.iconOptions || [];
}

export function pickIcon(...candidates) {
  const names = (state.iconOptions || []).map(item => item.value);
  const key = value => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const available = new Map(names.map(name => [key(name), name]));
  for (const candidate of candidates) {
    if (names.includes(candidate)) return candidate;
    const hit = available.get(key(candidate));
    if (hit) return hit;
  }
  return "";
}

function hostIcon(name, extraClass, size) {
  const ui = state.ctx && state.ctx.ui;
  const iconsApi = ui && ui.icons;
  if (!iconsApi || typeof iconsApi.render !== "function") return null;
  try {
    const node = size === undefined || size === null ? iconsApi.render(name) : iconsApi.render(name, size);
    if (!node) return null;
    if (node.classList && typeof node.classList.add === "function") {
      node.classList.add("bp-svg");
      if (extraClass) node.classList.add(extraClass);
    }
    return node;
  } catch (_) {
    return null;
  }
}

export function isCustomSvg(value) {
  return typeof value === "string" && /^<svg[\s>]|^<path[\s>]/i.test(value.trim());
}

export function safeSvg(raw) {
  let text = String(raw || "").trim();
  if (!text) return null;
  if (!/^<svg[\s>]/i.test(text)) {
    text = `<svg xmlns="${SVG_NS}" viewBox="0 0 24 24">${text}</svg>`;
  }
  const template = document.createElement("template");
  template.innerHTML = text;
  const source = template.content.querySelector("svg");
  if (!source) return null;
  const svg = document.createElementNS(SVG_NS, "svg");
  for (const attr of Array.from(source.attributes)) {
    if (!SVG_ATTRS.has(attr.name) || /javascript:/i.test(attr.value)) continue;
    svg.setAttribute(attr.name, attr.value);
  }
  if (!svg.getAttribute("viewBox")) svg.setAttribute("viewBox", "0 0 24 24");
  svg.classList.add("bp-svg");
  const copyChildren = (from, to) => {
    for (const child of Array.from(from.children)) {
      const tag = child.nodeName.toLowerCase();
      if (!SVG_TAGS.has(tag)) continue;
      const node = document.createElementNS(SVG_NS, tag);
      for (const attr of Array.from(child.attributes)) {
        if (!SVG_ATTRS.has(attr.name) || /javascript:/i.test(attr.value)) continue;
        node.setAttribute(attr.name, attr.value);
      }
      to.append(node);
      copyChildren(child, node);
    }
  };
  copyChildren(source, svg);
  return svg.children.length ? svg : null;
}

export function makeIcon(name, extraClass, size) {
  if (isCustomSvg(name)) {
    const custom = safeSvg(name);
    if (custom) {
      if (extraClass) custom.classList.add(extraClass);
      return custom;
    }
  }
  const rendered = hostIcon(String(name || "").trim(), extraClass, size);
  if (rendered) return rendered;
  return el("span", `bp-glyph${extraClass ? ` ${extraClass}` : ""}`, name || "");
}
