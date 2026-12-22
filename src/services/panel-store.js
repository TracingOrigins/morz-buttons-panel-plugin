import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { clone, uid } from '../core/format.js';
import { ACTION_DEFS } from './actions.js';

export function defaultAction() {
  return { id: uid("act"), type: "openFile", path: "", newTab: false };
}

function normalizeButton(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const actions = Array.isArray(data.actions)
    ? data.actions
        .filter(a => a && ACTION_DEFS[a.type])
        .map(a => ({ ...a, id: String(a.id || uid("act")) }))
    : [];
  return {
    id: String(data.id || uid("btn")),
    name: String(data.name || ""),
    icon: typeof data.icon === "string" ? data.icon : "",
    description: String(data.description || ""),
    actions,
  };
}

function normalizeTab(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  return {
    id: String(data.id || uid("tab")),
    name: String(data.name || t("defaultCategory")),
    icon: typeof data.icon === "string" ? data.icon : "",
    buttons: Array.isArray(data.buttons) ? data.buttons.map(normalizeButton) : [],
  };
}

export function normalizeState(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const tabs = Array.isArray(data.tabs) ? data.tabs.map(normalizeTab) : [normalizeTab({})];
  const active = tabs.some(tab => tab.id === data.activeTabId) ? data.activeTabId : (tabs[0] ? tabs[0].id : "");
  return { version: 1, activeTabId: active, tabs };
}

export function load(stored) {
  state.panels = normalizeState(stored && stored.panels);
}

export function persist() {
  const snapshot = clone(state.panels);
  state.saveChain = state.saveChain
    .then(() => state.ctx.settings.set({ panels: snapshot }))
    .catch(err => state.ctx.ui.notice(`${t("saveFailed")}: ${err && err.message ? err.message : String(err)}`, { kind: "error" }));
  return state.saveChain;
}

export function commit(mutate) {
  try {
    mutate();
  } catch (err) {
    state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    return;
  }
  void persist();
  state.repaint();
}
