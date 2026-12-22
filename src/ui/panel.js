import { state } from '../core/state.js';
import { el } from './dom.js';
import { closeCombo } from './controls.js';
import { closeOverlay, closeMenu, getMenu } from './modal.js';
import { paint } from './render.js';
import { openTabMenu, openButtonMenu } from './menus.js';
import { openTabEditor, openButtonEditor } from './editors.js';
import { commit } from '../services/panel-store.js';
import { runActions } from '../services/actions.js';

export function createPanelController() {
  const deps = {
    commit,
    openTabEditor,
    openButtonEditor,
    openTabMenu,
    openButtonMenu,
    runActions,
  };

  function repaintAll() {
    for (const root of Array.from(state.roots)) {
      if (!root.isConnected && Date.now() - (root._bpCreated || 0) > 2000) {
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
    root.addEventListener("pointerdown", event => {
      if (state.openCombo && !state.openCombo.contains(event.target)) closeCombo();
      const menu = getMenu(root);
      if (menu && !menu.hidden && !menu.contains(event.target)) closeMenu(root);
    }, true);
    root.addEventListener("contextmenu", event => {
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
