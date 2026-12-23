import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { el } from './dom.js';
import { mkButton } from './button.js';
import { makeIcon } from './icons.js';
import { getMenu, getModal } from './modal.js';

export function attachPress(element, onLongPress) {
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
  element.addEventListener("pointerdown", event => {
    // 桌面端（鼠标/触控笔）只认右键；只有触屏才启用长按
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
  element.addEventListener("pointermove", event => {
    if (timer !== null && Math.hypot(event.clientX - startX, event.clientY - startY) > 8) cancel();
  });
  element.addEventListener("pointerup", cancel);
  element.addEventListener("pointercancel", cancel);
  element.addEventListener("pointerleave", cancel);
  element.addEventListener("click", event => {
    if (!fired) return;
    fired = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  element.addEventListener("contextmenu", event => {
    event.preventDefault();
    // 阻止冒泡到宿主侧栏，避免同时弹出宿主的 popup-menu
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

function buildModal(root) {
  const existing = getModal(root);
  if (existing) return existing;
  const modal = el("div", "bp-modal");
  modal.hidden = true;
  return modal;
}

export function paint(root, deps) {
  const { commit, openTabEditor, openButtonEditor, openTabMenu, openButtonMenu, runActions } = deps;
  root.className = "bp-panel";
  state.openCombo = null;
  root.replaceChildren();
  root.append(buildMenu(root), buildModal(root));

  if (!state.panels.tabs.length) {
    const empty = el("div", "bp-empty");
    empty.append(el("div", "bp-empty-text", t("emptyCategories")));
    empty.append(mkButton(t("addCategory"), "bp-btn-primary", () => openTabEditor(root, null), "plus"));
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
      if (tab.id !== state.panels.activeTabId) commit(() => { state.panels.activeTabId = tab.id; });
    });
    attachPress(item, (x, y) => openTabMenu(root, tab, x, y));
    tabbar.append(item);
  }
  const addTab = mkButton(null, "bp-add bp-add-tab", () => openTabEditor(root, null), "plus");
  addTab.title = t("addCategory");
  addTab.setAttribute("aria-label", t("addCategory"));
  tabbar.append(addTab);
  root.append(tabbar);

  const current = state.panels.tabs.find(tab => tab.id === state.panels.activeTabId) || state.panels.tabs[0];
  const content = el("div", "bp-content");
  const grid = el("div", "bp-actions");
  for (const button of current.buttons) {
    const item = el("button", "bp-action");
    item.type = "button";
    item.title = button.description || button.name;
    item.append(makeIcon(button.icon, "", 32), el("span", "bp-action-name", button.name));
    item.addEventListener("click", () => { void runActions(button); });
    attachPress(item, (x, y) => openButtonMenu(root, current, button, x, y));
    grid.append(item);
  }
  const addButton = mkButton(null, "bp-add bp-add-action", () => openButtonEditor(root, current.id, null), "plus");
  addButton.title = t("addButton");
  addButton.setAttribute("aria-label", t("addButton"));
  grid.append(addButton);
  content.append(grid);
  if (!current.buttons.length) content.append(el("div", "bp-empty-hint", t("emptyButtons")));
  root.append(content);
}
