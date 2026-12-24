var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var index_exports = {};
__export(index_exports, {
  activate: () => activate,
  deactivate: () => deactivate
});
module.exports = __toCommonJS(index_exports);

// src/core/state.js
var DEFAULTS = { confirmDelete: true, longPressMs: 500 };
var state = {
  ctx: null,
  panels: null,
  prefs: { ...DEFAULTS },
  roots: /* @__PURE__ */ new Set(),
  saveChain: Promise.resolve(),
  openCombo: null,
  fileOptions: null,
  iconOptions: null,
  commandOptions: null,
  repaint: () => {
  }
};

// src/core/i18n.js
var STRINGS = {
  panelName: { en: "Buttons Panel", zh: "按钮面板" },
  statusOpen: { en: "Buttons Panel", zh: "按钮面板" },
  addCategory: { en: "Add category", zh: "添加分类" },
  addButton: { en: "Add button", zh: "添加按钮" },
  emptyCategories: { en: "No categories yet. Tap + to add one.", zh: "还没有分类，点击 + 添加。" },
  emptyButtons: { en: "No buttons in this category. Tap + to add one.", zh: "当前分类还没有按钮，点击 + 添加。" },
  edit: { en: "Edit", zh: "编辑" },
  duplicate: { en: "Duplicate", zh: "复制" },
  moveLeft: { en: "Move forward", zh: "前移" },
  moveRight: { en: "Move backward", zh: "后移" },
  moveToStart: { en: "Move to first", zh: "移动到第一个" },
  moveToEnd: { en: "Move to last", zh: "移动到最后一个" },
  moveToCategory: { en: "Move to category…", zh: "移动到分类…" },
  back: { en: "Back", zh: "返回" },
  delete: { en: "Delete", zh: "删除" },
  newCategory: { en: "New category", zh: "新建分类" },
  editCategory: { en: "Edit category", zh: "编辑分类" },
  newButton: { en: "New button", zh: "新建按钮" },
  editButton: { en: "Edit button", zh: "编辑按钮" },
  nameLabel: { en: "Name", zh: "名称" },
  namePlaceholder: { en: "Display name", zh: "显示名称" },
  iconLabel: { en: "Icon", zh: "图标" },
  iconPlaceholder: { en: "Search icons or paste SVG…", zh: "搜索图标或直接粘贴 SVG…" },
  filePlaceholder: { en: "Search files…", zh: "搜索文件…" },
  commandPlaceholder: { en: "Search commands or type a command id…", zh: "搜索命令或输入命令 id…" },
  noMatches: { en: "No matches", zh: "没有匹配项" },
  descriptionLabel: { en: "Description", zh: "描述" },
  descriptionPlaceholder: { en: "Shown on hover", zh: "鼠标悬停时显示" },
  actionsLabel: { en: "Actions (run in order)", zh: "动作（按顺序执行）" },
  actionIndex: { en: "Action {n}", zh: "动作{n}" },
  moveUp: { en: "Move up", zh: "上移" },
  moveDown: { en: "Move down", zh: "下移" },
  addAction: { en: "Add action", zh: "添加动作" },
  save: { en: "Save", zh: "保存" },
  cancel: { en: "Cancel", zh: "取消" },
  close: { en: "Close", zh: "关闭" },
  required: { en: "Required", zh: "不能为空" },
  invalidUrl: { en: "Enter a valid URL with a scheme", zh: "请输入带协议的有效链接" },
  deleteCategoryTitle: { en: "Delete category?", zh: "删除分类？" },
  deleteButtonTitle: { en: "Delete button?", zh: "删除按钮？" },
  deleteConfirmMessage: { en: "This cannot be undone.", zh: "删除后无法撤销。" },
  saveFailed: { en: "Failed to save panel", zh: "面板保存失败" },
  actionFailed: { en: "Action failed", zh: "动作执行失败" },
  noActions: { en: "No actions configured for this button", zh: "这个按钮还没有配置动作" },
  unsupported: { en: "Not supported by this Morz version", zh: "当前 Morz 版本不支持该动作" },
  commandRejected: { en: "Command was rejected", zh: "命令未被执行" },
  openFailed: { en: "Could not open link", zh: "无法打开链接" },
  copySuffix: { en: " copy", zh: " 副本" },
  defaultCategory: { en: "General", zh: "常用" },
  settingConfirmDelete: { en: "Confirm before deleting", zh: "删除前确认" },
  settingLongPress: { en: "Long-press delay (ms)", zh: "长按触发时长（毫秒）" },
  actionOpenFile: { en: "Open file", zh: "打开文件" },
  actionInsertText: { en: "Insert text", zh: "插入文本" },
  actionOpenUrl: { en: "Open link", zh: "打开链接" },
  actionRunCommand: { en: "Run command", zh: "执行命令" },
  actionNewTab: { en: "New tab", zh: "新建标签页" },
  actionDaily: { en: "Open daily note", zh: "打开今日笔记" },
  actionCopy: { en: "Copy text", zh: "复制文本" },
  actionNotice: { en: "Show notice", zh: "显示提示" },
  fieldPath: { en: "File path", zh: "文件路径" },
  fieldNewTab: { en: "Open in a new tab", zh: "在新标签页打开" },
  fieldText: { en: "Text", zh: "文本" },
  fieldUrl: { en: "URL", zh: "链接" },
  fieldCommand: { en: "Command", zh: "命令" },
  fieldArg: { en: "Argument", zh: "参数" },
  fieldMessage: { en: "Message", zh: "消息" },
  fieldKind: { en: "Level", zh: "级别" },
  levelInfo: { en: "Info", zh: "信息" },
  levelSuccess: { en: "Success", zh: "成功" },
  levelWarning: { en: "Warning", zh: "警告" },
  levelError: { en: "Error", zh: "错误" }
};
function t(key, vars) {
  const entry = STRINGS[key] || { en: key, zh: key };
  let text = state.ctx.i18n.t(key, entry);
  if (vars) {
    for (const name of Object.keys(vars)) text = text.split(`{${name}}`).join(String(vars[name]));
  }
  return text;
}

// src/core/settings.js
function defineSettingsSchema() {
  state.ctx.settings.defineSchema([
    { key: "confirmDelete", label: t("settingConfirmDelete"), type: "boolean" },
    { key: "longPressMs", label: t("settingLongPress"), type: "number", min: 200, max: 1500, advanced: true }
  ]);
}
function readPrefs(saved) {
  const data = saved && typeof saved === "object" ? saved : {};
  const ms = Number(data.longPressMs);
  return {
    confirmDelete: data.confirmDelete !== false,
    longPressMs: Number.isFinite(ms) ? Math.min(1500, Math.max(200, ms)) : DEFAULTS.longPressMs
  };
}

// src/core/format.js
function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function parseCommand(value) {
  const raw = String(value || "").trim();
  const split = raw.indexOf(":");
  if (split < 0) return { name: raw, args: [] };
  let arg = raw.slice(split + 1);
  if (/^-?\d+$/.test(arg)) arg = Number(arg);
  else if (arg === "true") arg = true;
  else if (arg === "false") arg = false;
  return { name: raw.slice(0, split), args: arg === "" ? [] : [arg] };
}
function normalizeUrl(raw) {
  let url = String(raw || "").trim();
  if (/^\/\//.test(url)) url = `https:${url}`;
  else if (/^www\./i.test(url)) url = `https://${url}`;
  return url;
}
function isSafeUrl(url) {
  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) return false;
  return !/^(javascript|data|file|vbscript):/i.test(url);
}
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

// src/services/external.js
function openExternal(url) {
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
      } catch (_2) {
      }
    }
  }
  try {
    if (window.open(url, "_blank")) return true;
  } catch (_) {
  }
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
  } catch (_) {
  }
  try {
    window.open(url);
    return true;
  } catch (_) {
    return false;
  }
}

// src/services/commands.js
function commandApi() {
  const ctx = state.ctx;
  return ctx && ctx.commands ? ctx.commands : null;
}
function normalizeCommand(item) {
  if (typeof item === "string") {
    const value = item.trim();
    return value ? { value, label: value, detail: "" } : null;
  }
  if (!item) return null;
  const id = String(item.id || item.command || item.name || "").trim();
  if (!id) return null;
  const name = String(item.name || item.title || item.label || id);
  const hotkey = String(item.hotkey || item.shortcut || item.key || "");
  const hidden = item.hidden === true || item.visible === false;
  const disabled = item.disabled === true || item.enabled === false;
  const flags = [];
  if (hidden) flags.push("hidden");
  if (disabled) flags.push("disabled");
  const label = hotkey ? `${name} (${hotkey})` : name;
  const detail = [id].concat(flags).join(" · ");
  return { value: id, label, detail };
}
function commandList(result) {
  if (Array.isArray(result)) return result;
  if (result && Array.isArray(result.commands)) return result.commands;
  if (result && Array.isArray(result.items)) return result.items;
  return [];
}
async function refreshCommandOptions() {
  const api = commandApi();
  if (api && typeof api.list === "function") {
    try {
      const listed = await api.list({ includeHidden: true, includeDisabled: true });
      state.commandOptions = commandList(listed).map(normalizeCommand).filter(Boolean);
      return state.commandOptions;
    } catch (err) {
      state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    }
  }
  state.commandOptions = [];
  return state.commandOptions;
}
function getCommandOptions() {
  return state.commandOptions || [];
}
function subscribeCommandChanges(onChange) {
  const api = commandApi();
  if (!api || typeof api.onChange !== "function") return () => {
  };
  return api.onChange(() => {
    void refreshCommandOptions().then(() => onChange());
  });
}
async function runCommandValue(raw) {
  const value = String(raw || "").trim();
  if (!value) throw new Error(t("required"));
  const api = commandApi();
  if (api && typeof api.run === "function") {
    const result2 = await api.run(value);
    if (result2 === false) throw new Error(t("commandRejected"));
    return;
  }
  const ctx = state.ctx;
  if (!ctx.editor || typeof ctx.editor.runCommand !== "function") throw new Error(t("unsupported"));
  const parsed = parseCommand(value);
  if (!parsed.name) throw new Error(t("required"));
  const result = ctx.editor.runCommand.apply(ctx.editor, [parsed.name].concat(parsed.args));
  if (result === false) throw new Error(t("commandRejected"));
}

// src/services/actions.js
var ACTION_DEFS = {
  openFile: {
    label: "actionOpenFile",
    fields: [
      { key: "path", label: "fieldPath", type: "text", control: "file", required: true, placeholder: "notes/today.md" },
      { key: "newTab", label: "fieldNewTab", type: "checkbox" }
    ]
  },
  insertText: {
    label: "actionInsertText",
    fields: [{ key: "text", label: "fieldText", type: "textarea", required: true }]
  },
  openUrl: {
    label: "actionOpenUrl",
    fields: [{ key: "url", label: "fieldUrl", type: "text", required: true, placeholder: "https://…" }]
  },
  runCommand: {
    label: "actionRunCommand",
    fields: [{ key: "command", label: "fieldCommand", type: "text", control: "command", required: true }]
  },
  newTab: {
    label: "actionNewTab",
    fields: [{ key: "text", label: "fieldText", type: "textarea" }]
  },
  openDaily: { label: "actionDaily", fields: [] },
  copyText: {
    label: "actionCopy",
    fields: [{ key: "text", label: "fieldText", type: "textarea", required: true }]
  },
  notice: {
    label: "actionNotice",
    fields: [
      { key: "message", label: "fieldMessage", type: "text", required: true },
      {
        key: "kind",
        label: "fieldKind",
        type: "select",
        options: [["info", "levelInfo"], ["success", "levelSuccess"], ["warning", "levelWarning"], ["error", "levelError"]]
      }
    ]
  }
};
async function runAction(action) {
  const ctx = state.ctx;
  switch (action.type) {
    case "openFile": {
      const path = String(action.path || "").trim();
      if (!path) throw new Error(t("required"));
      ctx.openFile(path, { newTab: Boolean(action.newTab) });
      break;
    }
    case "insertText": {
      if (!ctx.active || typeof ctx.active.insert !== "function") throw new Error(t("unsupported"));
      ctx.active.insert(String(action.text || ""));
      break;
    }
    case "openUrl": {
      const url = normalizeUrl(action.url);
      if (!isSafeUrl(url)) throw new Error(t("invalidUrl"));
      if (!openExternal(url)) throw new Error(t("openFailed"));
      break;
    }
    case "runCommand": {
      await runCommandValue(action.command);
      break;
    }
    case "newTab": {
      if (!ctx.tabs || typeof ctx.tabs.create !== "function") throw new Error(t("unsupported"));
      const text = String(action.text || "").trim();
      ctx.tabs.create(text || void 0);
      break;
    }
    case "openDaily": {
      if (!ctx.daily || typeof ctx.daily.open !== "function") throw new Error(t("unsupported"));
      await ctx.daily.open();
      break;
    }
    case "copyText": {
      if (typeof ctx.ui.copy !== "function") throw new Error(t("unsupported"));
      await ctx.ui.copy(String(action.text || ""));
      break;
    }
    case "notice": {
      const kind = ["info", "success", "warning", "error"].indexOf(action.kind) >= 0 ? action.kind : "info";
      ctx.ui.notice(String(action.message || ""), { kind });
      break;
    }
    default:
      break;
  }
}
async function runActions(button) {
  const ctx = state.ctx;
  if (!button.actions || !button.actions.length) {
    ctx.ui.notice(t("noActions"), { kind: "warning" });
    return;
  }
  for (const action of button.actions) {
    try {
      await runAction(action);
    } catch (err) {
      ctx.ui.notice(`${t("actionFailed")}: ${err && err.message ? err.message : String(err)}`, { kind: "error" });
      break;
    }
  }
}

// src/services/panel-store.js
function defaultAction() {
  return { id: uid("act"), type: "openFile", path: "", newTab: false };
}
function normalizeButton(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const actions = Array.isArray(data.actions) ? data.actions.filter((a) => a && ACTION_DEFS[a.type]).map((a) => ({ ...a, id: String(a.id || uid("act")) })) : [];
  return {
    id: String(data.id || uid("btn")),
    name: String(data.name || ""),
    icon: typeof data.icon === "string" ? data.icon : "",
    description: String(data.description || ""),
    actions
  };
}
function normalizeTab(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    id: String(data.id || uid("tab")),
    name: String(data.name || t("defaultCategory")),
    icon: typeof data.icon === "string" ? data.icon : "",
    buttons: Array.isArray(data.buttons) ? data.buttons.map(normalizeButton) : []
  };
}
function normalizeState(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const tabs = Array.isArray(data.tabs) ? data.tabs.map(normalizeTab) : [];
  const active = tabs.some((tab) => tab.id === data.activeTabId) ? data.activeTabId : tabs[0] ? tabs[0].id : "";
  return { version: 1, activeTabId: active, tabs };
}
function load(stored) {
  state.panels = normalizeState(stored && stored.panels);
}
function persist() {
  const snapshot = clone(state.panels);
  state.saveChain = state.saveChain.then(() => state.ctx.settings.set({ panels: snapshot })).catch((err) => state.ctx.ui.notice(`${t("saveFailed")}: ${err && err.message ? err.message : String(err)}`, { kind: "error" }));
  return state.saveChain;
}
function commit(mutate) {
  try {
    mutate();
  } catch (err) {
    state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    return;
  }
  void persist();
  state.repaint();
}

// src/ui/dom.js
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== void 0 && text !== null) node.textContent = String(text);
  return node;
}

// src/ui/icons.js
var SVG_NS = "http://www.w3.org/2000/svg";
var SVG_TAGS = /* @__PURE__ */ new Set(["g", "path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);
var SVG_ATTRS = /* @__PURE__ */ new Set([
  "d",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "opacity",
  "transform",
  "viewBox",
  "preserveAspectRatio",
  "class"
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
async function refreshIconOptions() {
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
function getIconOptions() {
  return state.iconOptions || [];
}
function pickIcon(...candidates) {
  const names = (state.iconOptions || []).map((item) => item.value);
  const key = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const available = new Map(names.map((name) => [key(name), name]));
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
    const node = size === void 0 || size === null ? iconsApi.render(name) : iconsApi.render(name, size);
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
function isCustomSvg(value) {
  return typeof value === "string" && /^<svg[\s>]|^<path[\s>]/i.test(value.trim());
}
function safeSvg(raw) {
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
function makeIcon(name, extraClass, size) {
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

// src/ui/controls.js
function textControl(value, placeholder, multiline) {
  const input = el(multiline ? "textarea" : "input");
  if (!multiline) input.type = "text";
  input.value = value || "";
  if (placeholder) input.placeholder = placeholder;
  return input;
}
function selectControl(options, value) {
  const select = el("select");
  for (const option of options) {
    const item = el("option", "", option[1]);
    item.value = option[0];
    select.append(item);
  }
  select.value = value === void 0 || value === null ? "" : String(value);
  return select;
}
function checkboxControl(checked) {
  const input = el("input");
  input.type = "checkbox";
  input.checked = Boolean(checked);
  return input;
}
function addField(parent, label, control) {
  const complex = control.classList.contains("bp-select") || control.classList.contains("bp-combo");
  const row = el(complex ? "div" : "label", "bp-field");
  if (control.type === "checkbox") row.classList.add("bp-field-check");
  if (control.classList.contains("bp-combo") && control.querySelector(".bp-combo-icon")) row.classList.add("bp-field-icon");
  row.append(el("span", "bp-field-label", label), control);
  parent.append(row);
  return control;
}
function clearInvalid(node) {
  node.querySelectorAll(".bp-invalid").forEach((item) => item.classList.remove("bp-invalid"));
}
function markInvalid(control) {
  control.classList.add("bp-invalid");
}
var popups = /* @__PURE__ */ new Set();
function cleanupPopups() {
  for (const popup of popups) {
    popup.remove();
    popup.hidden = true;
  }
  popups.clear();
  state.openCombo = null;
}
function closeCombo() {
  if (state.openCombo) {
    state.openCombo.classList.remove("open");
    state.openCombo = null;
  }
  for (const popup of popups) {
    popup.remove();
    popup.hidden = true;
  }
}
function searchControl(getOptions, initial, placeholder, config) {
  const settings = config || {};
  const wrapper = el("div", "bp-combo");
  const field = el("div", "bp-combo-field");
  const iconSlot = settings.showIcon === false ? null : el("span", "bp-combo-icon");
  const input = el("input", "bp-combo-input");
  input.type = "text";
  input.placeholder = placeholder || "";
  input.autocomplete = "off";
  const popup = el("div", "bp-suggest");
  popup.hidden = true;
  if (iconSlot) field.append(iconSlot);
  field.append(input);
  wrapper.append(field);
  wrapper._popup = popup;
  popups.add(popup);
  let options = [];
  let active = 0;
  let popupInteractUntil = 0;
  function markPopupInteraction() {
    popupInteractUntil = Date.now() + 300;
  }
  popup.addEventListener("pointerdown", markPopupInteraction);
  popup.addEventListener("mousedown", markPopupInteraction);
  popup.addEventListener("contextmenu", (event) => event.preventDefault());
  const textOf = (value) => settings.labelFor ? settings.labelFor(value) : String(value || "");
  const valueOf = (text) => settings.valueFor ? settings.valueFor(text) : String(text || "");
  const iconOf = (value) => settings.iconFor ? settings.iconFor(value) : "";
  function setIcon(icon) {
    if (!iconSlot) return;
    iconSlot.replaceChildren();
    if (icon) iconSlot.append(makeIcon(icon));
  }
  function setSelected(value, text, icon) {
    const finalValue = value === void 0 || value === null ? "" : String(value);
    input.value = text === void 0 || text === null ? textOf(finalValue) : String(text);
    setIcon(icon === void 0 ? iconOf(finalValue) : icon);
  }
  function positionPopup() {
    const rect = input.getBoundingClientRect();
    const height = popup.offsetHeight || 0;
    const viewport = window.innerHeight || 9999;
    let top = (rect.bottom || 0) + 2;
    if (rect.top && top + height > viewport) top = Math.max(4, rect.top - height - 2);
    popup.style.left = `${rect.left || 0}px`;
    popup.style.top = `${top}px`;
    popup.style.width = `${rect.width || 200}px`;
    let z = 1100;
    if (window.getComputedStyle) {
      const nodes = document.body.querySelectorAll(".modal-backdrop, .modal-backdrop .modal");
      for (const node of nodes) {
        const value = Number(window.getComputedStyle(node).zIndex);
        if (Number.isFinite(value)) z = Math.max(z, value + 1);
      }
    }
    popup.style.zIndex = String(z);
  }
  function scrollActiveIntoView() {
    const items = popup.querySelectorAll(".bp-suggest-item");
    const item = items[active];
    if (!item) return;
    const top = Number(item.offsetTop);
    const height = Number(item.offsetHeight);
    const viewHeight = Number(popup.clientHeight);
    if (!Number.isFinite(top) || !Number.isFinite(height) || !Number.isFinite(viewHeight)) return;
    const viewTop = Number(popup.scrollTop) || 0;
    if (top < viewTop) popup.scrollTop = top;
    else if (top + height > viewTop + viewHeight) popup.scrollTop = top + height - viewHeight;
  }
  function renderPopup() {
    if (!wrapper.isConnected) return;
    popup.replaceChildren();
    const query = String(input.value || "").trim().toLowerCase();
    const matches = options.filter(
      (option) => !query || String(option.label).toLowerCase().includes(query) || String(option.value).toLowerCase().includes(query)
    );
    active = 0;
    if (!matches.length) {
      popup.append(el("div", "bp-suggest-empty", t("noMatches")));
    } else {
      matches.forEach((option, index) => {
        const item = el("button", `bp-suggest-item${index === 0 ? " active" : ""}`);
        item.type = "button";
        if (option.icon) item.append(makeIcon(option.icon));
        const text = el("span", "bp-suggest-value", option.label);
        if (option.detail) text.title = option.detail;
        item.append(text);
        item.addEventListener("pointerdown", (event) => event.preventDefault());
        item.addEventListener("click", (event) => {
          event.stopPropagation();
          setSelected(option.value, option.label, option.icon);
          closeCombo();
        });
        popup.append(item);
      });
    }
    if (!popup.isConnected) document.body.append(popup);
    popup.hidden = false;
    popup.scrollTop = 0;
    positionPopup();
  }
  async function show() {
    if (state.openCombo && state.openCombo !== wrapper) closeCombo();
    if (!options.length) {
      const loaded = await getOptions();
      options = Array.isArray(loaded) ? loaded : [];
    }
    if (!wrapper.isConnected) return;
    renderPopup();
    state.openCombo = wrapper;
    wrapper.classList.add("open");
  }
  input.addEventListener("focus", () => {
    void show();
  });
  input.addEventListener("click", () => {
    if (popup.hidden) void show();
  });
  input.addEventListener("input", () => {
    setIcon(iconOf(valueOf(input.value)));
    if (popup.hidden) void show();
    else renderPopup();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCombo();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const items = popup.querySelectorAll(".bp-suggest-item");
      if (!items.length) return;
      active = event.key === "ArrowDown" ? (active + 1) % items.length : (active - 1 + items.length) % items.length;
      items.forEach((item, index) => item.classList.toggle("active", index === active));
      scrollActiveIntoView();
      return;
    }
    if (event.key === "Enter" && !popup.hidden) {
      const item = popup.querySelectorAll(".bp-suggest-item")[active];
      if (item) {
        event.preventDefault();
        item.click();
      }
    }
  });
  input.addEventListener("blur", () => {
    state.ctx.timers.setTimeout(() => {
      if (Date.now() < popupInteractUntil) return;
      if (state.openCombo === wrapper) closeCombo();
      const value = valueOf(input.value);
      setSelected(value, textOf(value), iconOf(value));
    }, 120);
  });
  Object.defineProperty(wrapper, "value", {
    get: () => valueOf(input.value),
    set: (next) => {
      const value = next === void 0 || next === null ? "" : String(next);
      setSelected(value, textOf(value), iconOf(value));
    },
    configurable: true
  });
  wrapper.focus = () => input.focus();
  wrapper.setOptions = (list) => {
    options = Array.isArray(list) ? list : [];
  };
  setSelected(initial, textOf(initial), iconOf(initial));
  return wrapper;
}
function iconComboControl(value) {
  const control = searchControl(
    async () => {
      if (!state.iconOptions) await refreshIconOptions();
      return getIconOptions();
    },
    value,
    t("iconPlaceholder"),
    {
      showIcon: true,
      valueFor: (text) => String(text || "").trim(),
      labelFor: (val) => {
        const current = String(val || "");
        if (isCustomSvg(current)) return current;
        const option = getIconOptions().find((item) => item.value === current);
        return option ? option.label : current;
      },
      iconFor: (val) => String(val || "")
    }
  );
  control.setOptions(getIconOptions());
  return control;
}
function fileComboControl(value) {
  return searchControl(
    async () => {
      if (!state.fileOptions) {
        try {
          const files = await state.ctx.vault.list();
          state.fileOptions = files.map((file) => ({ value: file.path, label: file.path, detail: file.basename }));
        } catch (err) {
          state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
          state.fileOptions = [];
        }
      }
      return state.fileOptions;
    },
    String(value || ""),
    t("filePlaceholder"),
    { showIcon: false }
  );
}
function commandComboControl(value) {
  const options = getCommandOptions();
  const byId = new Map(options.map((item) => [item.value, item]));
  const byLabel = new Map(options.map((item) => [item.label, item.value]));
  const control = searchControl(
    async () => {
      if (!state.commandOptions) await refreshCommandOptions();
      return getCommandOptions();
    },
    String(value || ""),
    t("commandPlaceholder"),
    {
      showIcon: false,
      valueFor: (text) => {
        const raw = String(text || "").trim();
        if (!raw) return "";
        if (byId.has(raw)) return raw;
        if (byLabel.has(raw)) return byLabel.get(raw);
        return raw;
      },
      labelFor: (next) => {
        const current = String(next || "");
        const option = byId.get(current);
        return option ? option.label : current;
      }
    }
  );
  control.setOptions(options);
  return control;
}

// src/ui/modal.js
var SVG_NS2 = "http://www.w3.org/2000/svg";
var activeModal = null;
var backdropHandler = null;
function getMenu(root) {
  return Array.from(root.children).find((node) => node.classList.contains("bp-menu")) || null;
}
function closeMenu(root) {
  const menu = getMenu(root);
  if (!menu) return;
  menu.hidden = true;
  menu.replaceChildren();
}
function closeModal() {
  closeCombo();
  if (backdropHandler) {
    document.removeEventListener("click", backdropHandler, true);
    backdropHandler = null;
  }
  if (!activeModal) return;
  activeModal.remove();
  activeModal = null;
}
function closeOverlay(root) {
  closeMenu(root);
  closeModal();
}
function openMenu(root, items, clientX, clientY) {
  const menu = getMenu(root);
  if (!menu) return;
  const visible = items.filter((item) => item.enabled !== false);
  if (!visible.length) return;
  menu.replaceChildren();
  for (const item of visible) {
    const entry = el("button", `bp-menu-item${item.danger ? " danger" : ""}`);
    entry.type = "button";
    if (item.icon) entry.append(makeIcon(item.icon));
    entry.append(el("span", "", item.label));
    entry.addEventListener("click", (event) => {
      event.stopPropagation();
      closeMenu(root);
      item.run();
    });
    menu.append(entry);
  }
  menu.hidden = false;
  const rect = root.getBoundingClientRect();
  const left = Math.max(4, Math.min(clientX - rect.left, rect.width - menu.offsetWidth - 4));
  const top = Math.max(4, Math.min(clientY - rect.top, rect.height - menu.offsetHeight - 4));
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
}
function closeIcon() {
  const icon = el("span", "icon");
  const svg = document.createElementNS(SVG_NS2, "svg");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(SVG_NS2, "path");
  path.setAttribute("d", "M6 6l12 12M18 6 6 18");
  svg.append(path);
  icon.append(svg);
  return icon;
}
function openModal(title, buildBody) {
  closeModal();
  const modal = el("div", "modal bp-editor-modal");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", title);
  modal.tabIndex = -1;
  const header = el("div", "modal-header");
  header.append(el("h2", "modal-title", title));
  const close = el("button", "icon-button modal-close");
  close.type = "button";
  close.setAttribute("aria-label", t("close"));
  close.append(closeIcon());
  close.addEventListener("click", () => closeModal());
  header.append(close);
  const body = el("div", "modal-body");
  const footer = el("div", "modal-footer");
  const cancel = el("button", "button", t("cancel"));
  cancel.type = "button";
  cancel.setAttribute("data-value", "cancel");
  cancel.addEventListener("click", () => closeModal());
  const save = el("button", "button button-primary", t("save"));
  save.type = "button";
  save.setAttribute("data-value", "ok");
  footer.append(cancel, save);
  modal.append(header, body, footer);
  modal.addEventListener("contextmenu", (event) => {
    const tag = event.target && event.target.tagName ? String(event.target.tagName).toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;
    event.preventDefault();
    event.stopPropagation();
  });
  const backdrop = el("div", "modal-backdrop");
  backdrop.append(modal);
  document.body.append(backdrop);
  activeModal = backdrop;
  backdropHandler = (event) => {
    if (activeModal !== backdrop) return;
    const target = event.target;
    if (modal.contains(target)) return;
    if (target && target.closest && target.closest(".bp-suggest")) return;
    closeModal();
  };
  document.addEventListener("click", backdropHandler, true);
  const collect = buildBody(body) || (() => true);
  save.addEventListener("click", () => {
    clearInvalid(body);
    try {
      if (collect() !== false) closeModal();
    } catch (err) {
      state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    }
  });
  const first = body.querySelector("input, select, textarea");
  if (first) first.focus();
}

// src/ui/button.js
function mkButton(label, cls, onClick, iconName) {
  const button = el("button", `bp-button${cls ? ` ${cls}` : ""}`);
  button.type = "button";
  if (iconName) button.append(makeIcon(iconName));
  if (label) button.append(el("span", "", label));
  button.addEventListener("click", onClick);
  return button;
}

// src/ui/render.js
function attachPress(element, onLongPress) {
  let timer = null;
  let startX = 0;
  let startY = 0;
  let fired = false;
  let suppressContextUntil = 0;
  const cancel = () => {
    if (timer !== null) {
      state.ctx.timers.clear(timer);
      timer = null;
    }
  };
  element.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || event.button !== 0) return;
    startX = event.clientX;
    startY = event.clientY;
    fired = false;
    const x = event.clientX;
    const y = event.clientY;
    timer = state.ctx.timers.setTimeout(() => {
      timer = null;
      fired = true;
      suppressContextUntil = Date.now() + 900;
      onLongPress(x, y);
    }, state.prefs.longPressMs);
  });
  element.addEventListener("pointermove", (event) => {
    if (timer !== null && Math.hypot(event.clientX - startX, event.clientY - startY) > 8) cancel();
  });
  element.addEventListener("pointerup", cancel);
  element.addEventListener("pointercancel", cancel);
  element.addEventListener("pointerleave", cancel);
  element.addEventListener("click", (event) => {
    if (!fired) return;
    fired = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  element.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (Date.now() < suppressContextUntil) return;
    cancel();
    onLongPress(event.clientX, event.clientY);
  });
}
function buildMenu(root) {
  const existing = getMenu(root);
  if (existing) return existing;
  const menu = el("div", "bp-menu");
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  return menu;
}
function paint(root, deps) {
  const { commit: commit2, openTabEditor: openTabEditor2, openButtonEditor: openButtonEditor2, openTabMenu: openTabMenu2, openButtonMenu: openButtonMenu2, runActions: runActions2 } = deps;
  root.className = "bp-panel";
  state.openCombo = null;
  root.replaceChildren();
  root.append(buildMenu(root));
  if (!state.panels.tabs.length) {
    const empty = el("div", "bp-empty");
    empty.append(el("div", "bp-empty-text", t("emptyCategories")));
    empty.append(mkButton(t("addCategory"), "bp-btn-primary", () => openTabEditor2(root, null), "plus"));
    root.append(empty);
    return;
  }
  const tabbar = el("div", "bp-tabs");
  tabbar.setAttribute("role", "tablist");
  for (const tab of state.panels.tabs) {
    const active = tab.id === state.panels.activeTabId;
    const item = el("button", `bp-tab${active ? " active" : ""}`);
    item.type = "button";
    item.setAttribute("role", "tab");
    item.setAttribute("aria-selected", String(active));
    item.title = tab.name;
    item.append(makeIcon(tab.icon), el("span", "bp-tab-name", tab.name));
    item.addEventListener("click", () => {
      if (tab.id !== state.panels.activeTabId) commit2(() => {
        state.panels.activeTabId = tab.id;
      });
    });
    attachPress(item, (x, y) => openTabMenu2(root, tab, x, y));
    tabbar.append(item);
  }
  const addTab = mkButton(null, "bp-add bp-add-tab", () => openTabEditor2(root, null), "plus");
  addTab.title = t("addCategory");
  addTab.setAttribute("aria-label", t("addCategory"));
  tabbar.append(addTab);
  root.append(tabbar);
  const current = state.panels.tabs.find((tab) => tab.id === state.panels.activeTabId) || state.panels.tabs[0];
  const content = el("div", "bp-content");
  const grid = el("div", "bp-actions");
  for (const button of current.buttons) {
    const item = el("button", "bp-action");
    item.type = "button";
    item.title = button.description || button.name;
    item.append(makeIcon(button.icon, "", 32), el("span", "bp-action-name", button.name));
    item.addEventListener("click", () => {
      void runActions2(button);
    });
    attachPress(item, (x, y) => openButtonMenu2(root, current, button, x, y));
    grid.append(item);
  }
  const addButton = mkButton(null, "bp-add bp-add-action", () => openButtonEditor2(root, current.id, null), "plus");
  addButton.title = t("addButton");
  addButton.setAttribute("aria-label", t("addButton"));
  grid.append(addButton);
  content.append(grid);
  if (!current.buttons.length) content.append(el("div", "bp-empty-hint", t("emptyButtons")));
  root.append(content);
}

// src/ui/editors.js
function openTabEditor(root, tabId) {
  const tab = tabId ? state.panels.tabs.find((item) => item.id === tabId) : null;
  openModal(t(tab ? "editCategory" : "newCategory"), (body) => {
    const name = addField(body, t("nameLabel"), textControl(tab ? tab.name : "", t("namePlaceholder")));
    const icon = addField(body, t("iconLabel"), iconComboControl(tab ? tab.icon : ""));
    return () => {
      const value = name.value.trim();
      if (!value) {
        markInvalid(name);
        return false;
      }
      const iconValue = icon.value;
      commit(() => {
        if (tab) {
          tab.name = value;
          tab.icon = iconValue;
        } else {
          const created = { id: uid("tab"), name: value, icon: iconValue, buttons: [] };
          state.panels.tabs.push(created);
          state.panels.activeTabId = created.id;
        }
      });
      return true;
    };
  });
}
function openButtonEditor(root, tabId, buttonId) {
  const tab = state.panels.tabs.find((item) => item.id === tabId);
  if (!tab) return;
  const button = buttonId ? tab.buttons.find((item) => item.id === buttonId) : null;
  const draft = button ? clone(button) : { id: uid("btn"), name: "", icon: "", description: "", actions: [defaultAction()] };
  const actionDraft = draft.actions.map((action) => ({ ...action }));
  const controls = /* @__PURE__ */ new Map();
  openModal(t(button ? "editButton" : "newButton"), (body) => {
    const name = addField(body, t("nameLabel"), textControl(draft.name, t("namePlaceholder")));
    const icon = addField(body, t("iconLabel"), iconComboControl(draft.icon));
    const description = addField(body, t("descriptionLabel"), textControl(draft.description, t("descriptionPlaceholder")));
    body.append(el("div", "bp-section-title", t("actionsLabel")));
    const list = el("div", "bp-action-list");
    body.append(list);
    function syncActionInputs() {
      for (const action of actionDraft) {
        const inputs = controls.get(action.id);
        if (!inputs) continue;
        for (const field of ACTION_DEFS[action.type].fields) {
          const control = inputs[field.key];
          if (!control) continue;
          const value = field.type === "checkbox" ? control.checked : String(control.value || "").trim();
          action[field.key] = value;
        }
      }
    }
    function renderActions() {
      syncActionInputs();
      list.replaceChildren();
      controls.clear();
      actionDraft.forEach((action, index) => {
        const row = el("div", "bp-action-row");
        const head = el("div", "bp-action-row-head");
        head.append(el("span", "bp-action-index", t("actionIndex", { n: index + 1 })));
        const type = selectControl(Object.keys(ACTION_DEFS).map((key) => [key, t(ACTION_DEFS[key].label)]), action.type);
        type.addEventListener("change", () => {
          const fresh = { id: action.id, type: type.value };
          for (const field of ACTION_DEFS[fresh.type].fields) fresh[field.key] = field.type === "checkbox" ? false : "";
          actionDraft[index] = fresh;
          renderActions();
        });
        head.append(type);
        row.append(head);
        const up = mkButton(null, "bp-mini", () => {
          if (index === 0) return;
          [actionDraft[index - 1], actionDraft[index]] = [actionDraft[index], actionDraft[index - 1]];
          renderActions();
        }, "arrow-up");
        const down = mkButton(null, "bp-mini", () => {
          if (index === actionDraft.length - 1) return;
          [actionDraft[index + 1], actionDraft[index]] = [actionDraft[index], actionDraft[index + 1]];
          renderActions();
        }, "arrow-down");
        const remove = mkButton(null, "bp-mini danger", () => {
          actionDraft.splice(index, 1);
          renderActions();
        }, "trash");
        up.title = t("moveUp");
        down.title = t("moveDown");
        remove.title = t("delete");
        up.disabled = index === 0;
        down.disabled = index === actionDraft.length - 1;
        const fields = el("div", "bp-action-fields");
        const inputs = {};
        for (const field of ACTION_DEFS[action.type].fields) {
          let control;
          if (field.control === "file") control = fileComboControl(action[field.key]);
          else if (field.control === "command") control = commandComboControl(action[field.key]);
          else if (field.type === "checkbox") control = checkboxControl(action[field.key]);
          else if (field.type === "textarea") control = textControl(action[field.key], field.placeholder, true);
          else if (field.type === "select") {
            const options = field.options.map((option) => [option[0], t(option[1])]);
            control = selectControl(options, action[field.key] === void 0 ? options[0][0] : action[field.key]);
          } else control = textControl(action[field.key], field.placeholder);
          inputs[field.key] = addField(fields, t(field.label), control);
        }
        controls.set(action.id, inputs);
        row.append(fields);
        const foot = el("div", "bp-action-row-foot");
        const moveTools = el("div", "bp-action-move");
        moveTools.append(up, down);
        foot.append(moveTools, remove);
        row.append(foot);
        list.append(row);
      });
      list.append(mkButton(t("addAction"), "bp-add-action", () => {
        actionDraft.push(defaultAction());
        renderActions();
      }, "plus"));
    }
    renderActions();
    return () => {
      const value = name.value.trim();
      if (!value) {
        markInvalid(name);
        return false;
      }
      let ok = true;
      for (const action of actionDraft) {
        const inputs = controls.get(action.id) || {};
        for (const field of ACTION_DEFS[action.type].fields) {
          const control = inputs[field.key];
          if (!control) continue;
          const fieldValue = field.type === "checkbox" ? control.checked : String(control.value || "").trim();
          if (field.required && !fieldValue) {
            markInvalid(control);
            ok = false;
          }
          if (field.key === "url" && fieldValue && !isSafeUrl(normalizeUrl(fieldValue))) {
            markInvalid(control);
            ok = false;
          }
          if (field.key === "url") action[field.key] = normalizeUrl(fieldValue);
          else action[field.key] = fieldValue;
        }
      }
      if (!ok) return false;
      const iconValue = icon.value;
      const final = {
        id: draft.id,
        name: value,
        icon: iconValue,
        description: description.value.trim(),
        actions: actionDraft
      };
      commit(() => {
        const current = state.panels.tabs.find((item) => item.id === tabId);
        if (!current) return;
        const index = current.buttons.findIndex((item) => item.id === buttonId);
        if (button && index >= 0) current.buttons[index] = final;
        else current.buttons.push(final);
      });
      return true;
    };
  });
}

// src/ui/menus.js
var ICON_LEFT = ["left", "arrow-left", "arrowLeft", "chevron-left", "chevronLeft"];
var ICON_RIGHT = ["right", "arrow-right", "arrowRight", "chevron-right", "chevronRight"];
var ICON_START = ["chevrons-left", "chevronsLeft", "skip-back", "skipBack", "first", "arrow-left", "arrowLeft", "chevron-left", "chevronLeft", "left"];
var ICON_END = ["chevrons-right", "chevronsRight", "skip-forward", "skipForward", "last", "arrow-right", "arrowRight", "chevron-right", "chevronRight", "right"];
function openTabMenu(root, tab, x, y) {
  const index = state.panels.tabs.findIndex((item) => item.id === tab.id);
  if (index < 0) return;
  const items = [
    { label: t("edit"), icon: "pencil", run: () => openTabEditor(root, tab.id) },
    {
      label: t("duplicate"),
      icon: "copy",
      run: () => commit(() => {
        const copy = clone(tab);
        copy.id = uid("tab");
        copy.name = `${tab.name}${t("copySuffix")}`;
        copy.buttons = copy.buttons.map((button) => ({
          ...button,
          id: uid("btn"),
          actions: button.actions.map((action) => ({ ...action, id: uid("act") }))
        }));
        state.panels.tabs.splice(index + 1, 0, copy);
        state.panels.activeTabId = copy.id;
      })
    },
    {
      label: t("moveLeft"),
      icon: pickIcon(...ICON_LEFT),
      enabled: index > 0,
      run: () => commit(() => {
        const list = state.panels.tabs;
        [list[index - 1], list[index]] = [list[index], list[index - 1]];
      })
    },
    {
      label: t("moveRight"),
      icon: pickIcon(...ICON_RIGHT),
      enabled: index < state.panels.tabs.length - 1,
      run: () => commit(() => {
        const list = state.panels.tabs;
        [list[index + 1], list[index]] = [list[index], list[index + 1]];
      })
    },
    {
      label: t("moveToStart"),
      icon: pickIcon(...ICON_START),
      enabled: index > 0,
      run: () => commit(() => {
        const list = state.panels.tabs;
        list.unshift(list.splice(index, 1)[0]);
      })
    },
    {
      label: t("moveToEnd"),
      icon: pickIcon(...ICON_END),
      enabled: index < state.panels.tabs.length - 1,
      run: () => commit(() => {
        const list = state.panels.tabs;
        list.push(list.splice(index, 1)[0]);
      })
    },
    { label: t("delete"), icon: "trash", danger: true, run: () => void deleteTab(tab) }
  ];
  openMenu(root, items, x, y);
}
function openButtonMenu(root, tab, button, x, y) {
  const index = tab.buttons.findIndex((item) => item.id === button.id);
  if (index < 0) return;
  const moveTo = (targetId) => commit(() => {
    const source = state.panels.tabs.find((item) => item.id === tab.id);
    const target = state.panels.tabs.find((item) => item.id === targetId);
    if (!source || !target) return;
    const buttonIndex = source.buttons.findIndex((item) => item.id === button.id);
    if (buttonIndex < 0) return;
    target.buttons.push(source.buttons.splice(buttonIndex, 1)[0]);
    state.panels.activeTabId = target.id;
  });
  const submenu = state.panels.tabs.filter((item) => item.id !== tab.id).map((item) => ({ label: item.name, icon: "folder", run: () => moveTo(item.id) }));
  const items = [
    { label: t("edit"), icon: "pencil", run: () => openButtonEditor(root, tab.id, button.id) },
    {
      label: t("duplicate"),
      icon: "copy",
      run: () => commit(() => {
        const copy = clone(button);
        copy.id = uid("btn");
        copy.name = `${button.name}${t("copySuffix")}`;
        copy.actions = copy.actions.map((action) => ({ ...action, id: uid("act") }));
        tab.buttons.splice(index + 1, 0, copy);
      })
    },
    {
      label: t("moveLeft"),
      icon: pickIcon(...ICON_LEFT),
      enabled: index > 0,
      run: () => commit(() => {
        const list = tab.buttons;
        [list[index - 1], list[index]] = [list[index], list[index - 1]];
      })
    },
    {
      label: t("moveRight"),
      icon: pickIcon(...ICON_RIGHT),
      enabled: index < tab.buttons.length - 1,
      run: () => commit(() => {
        const list = tab.buttons;
        [list[index + 1], list[index]] = [list[index], list[index + 1]];
      })
    },
    {
      label: t("moveToStart"),
      icon: pickIcon(...ICON_START),
      enabled: index > 0,
      run: () => commit(() => {
        const list = tab.buttons;
        list.unshift(list.splice(index, 1)[0]);
      })
    },
    {
      label: t("moveToEnd"),
      icon: pickIcon(...ICON_END),
      enabled: index < tab.buttons.length - 1,
      run: () => commit(() => {
        const list = tab.buttons;
        list.push(list.splice(index, 1)[0]);
      })
    },
    {
      label: t("moveToCategory"),
      icon: "folder",
      enabled: submenu.length > 0,
      run: () => openMenu(root, submenu.concat([{ label: t("back"), icon: pickIcon(...ICON_LEFT), run: () => openMenu(root, items, x, y) }]), x, y)
    },
    { label: t("delete"), icon: "trash", danger: true, run: () => void deleteButton(tab, button) }
  ];
  openMenu(root, items, x, y);
}
async function deleteTab(tab) {
  if (state.prefs.confirmDelete) {
    const ok = await state.ctx.ui.confirm({
      title: t("deleteCategoryTitle"),
      message: t("deleteConfirmMessage"),
      confirmLabel: t("delete"),
      danger: true
    });
    if (!ok) return;
  }
  commit(() => {
    state.panels.tabs = state.panels.tabs.filter((item) => item.id !== tab.id);
    if (!state.panels.tabs.some((item) => item.id === state.panels.activeTabId)) {
      state.panels.activeTabId = state.panels.tabs[0] ? state.panels.tabs[0].id : "";
    }
  });
}
async function deleteButton(tab, button) {
  if (state.prefs.confirmDelete) {
    const ok = await state.ctx.ui.confirm({
      title: t("deleteButtonTitle"),
      message: t("deleteConfirmMessage"),
      confirmLabel: t("delete"),
      danger: true
    });
    if (!ok) return;
  }
  commit(() => {
    const current = state.panels.tabs.find((item) => item.id === tab.id);
    if (current) current.buttons = current.buttons.filter((item) => item.id !== button.id);
  });
}

// src/ui/panel.js
function createPanelController() {
  const deps = {
    commit,
    openTabEditor,
    openButtonEditor,
    openTabMenu,
    openButtonMenu,
    runActions
  };
  function repaintAll() {
    for (const root of Array.from(state.roots)) {
      if (!root.isConnected && Date.now() - (root._bpCreated || 0) > 2e3) {
        state.roots.delete(root);
        continue;
      }
      paint(root, deps);
    }
  }
  function onKeyDown(event) {
    if (event.key !== "Escape") return;
    for (const root of state.roots) closeOverlay(root);
    closeCombo();
  }
  function onCaptureContext(event) {
    const target = event.target;
    if (!target) return;
    const tag = String(target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    for (const root of state.roots) {
      if (target === root || root.contains(target)) {
        event.preventDefault();
        return;
      }
    }
  }
  function createRoot() {
    const root = el("div", "bp-panel");
    root._bpCreated = Date.now();
    root.tabIndex = -1;
    state.roots.add(root);
    root.addEventListener("pointerdown", (event) => {
      if (state.openCombo && !state.openCombo.contains(event.target)) closeCombo();
      const menu = getMenu(root);
      if (menu && !menu.hidden && !menu.contains(event.target)) closeMenu(root);
    }, true);
    root.addEventListener("contextmenu", (event) => {
      const tag = event.target && event.target.tagName ? String(event.target.tagName).toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;
      event.preventDefault();
      event.stopPropagation();
    });
    paint(root, deps);
    return root;
  }
  return { createRoot, repaintAll, onKeyDown, onCaptureContext };
}

// src/index.js
async function activate(context) {
  state.ctx = context;
  defineSettingsSchema();
  const stored = await context.settings.get();
  state.prefs = readPrefs(stored);
  load(stored);
  const controller = createPanelController();
  state.repaint = controller.repaintAll;
  await Promise.all([refreshIconOptions(), refreshCommandOptions()]);
  context.onDispose(subscribeCommandChanges(() => {
    void refreshCommandOptions().then(() => state.repaint());
  }));
  context.ui.panel({
    id: "buttons-panel",
    name: t("panelName"),
    icon: '<path d="M12 2a7 7 0 0 0-7 7v6a7 7 0 0 0 14 0V9a7 7 0 0 0-7-7z M12 6v4"/>',
    render: controller.createRoot
  });
  context.ui.statusBar({
    id: "buttons-panel",
    text: t("statusOpen"),
    title: t("panelName"),
    onClick: () => context.ui.openPanel("buttons-panel")
  });
  context.settings.onChange(async () => {
    const updated = await context.settings.get();
    state.prefs = readPrefs(updated);
    controller.repaintAll();
  });
  if (context.vault && typeof context.vault.on === "function") {
    for (const event of ["create", "delete", "rename"]) {
      const off = context.vault.on(event, () => {
        state.fileOptions = null;
      });
      if (typeof off === "function") context.onDispose(off);
    }
  }
  window.addEventListener("keydown", controller.onKeyDown);
  window.addEventListener("contextmenu", controller.onCaptureContext, true);
  context.onDispose(() => {
    window.removeEventListener("keydown", controller.onKeyDown);
    window.removeEventListener("contextmenu", controller.onCaptureContext, true);
  });
}
function deactivate() {
  closeModal();
  cleanupPopups();
  state.roots.clear();
  state.panels = null;
  state.fileOptions = null;
  state.iconOptions = null;
  state.commandOptions = null;
  state.openCombo = null;
  state.ctx = null;
  state.repaint = () => {
  };
}
