import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { el } from './dom.js';
import { mkButton } from './button.js';
import { makeIcon } from './icons.js';
import { clearInvalid, closeCombo } from './controls.js';

export function getMenu(root) {
  return Array.from(root.children).find(node => node.classList.contains("bp-menu")) || null;
}

export function getModal(root) {
  return Array.from(root.children).find(node => node.classList.contains("bp-modal")) || null;
}

export function closeMenu(root) {
  const menu = getMenu(root);
  if (!menu) return;
  menu.hidden = true;
  menu.replaceChildren();
}

export function closeModal(root) {
  const modal = getModal(root);
  if (!modal) return;
  closeCombo();
  modal.hidden = true;
  modal.replaceChildren();
}

export function closeOverlay(root) {
  closeMenu(root);
  closeModal(root);
}

export function openMenu(root, items, clientX, clientY) {
  const menu = getMenu(root);
  if (!menu) return;
  const visible = items.filter(item => item.enabled !== false);
  if (!visible.length) return;
  menu.replaceChildren();
  for (const item of visible) {
    const entry = el("button", `bp-menu-item${item.danger ? " danger" : ""}`);
    entry.type = "button";
    if (item.icon) entry.append(makeIcon(item.icon));
    entry.append(el("span", "", item.label));
    entry.addEventListener("click", event => {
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

export function openModal(root, title, buildBody) {
  const modal = getModal(root);
  if (!modal) return;
  modal.replaceChildren();
  const dialog = el("div", "bp-dialog");
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  const body = el("div", "bp-dialog-body");
  dialog.append(el("div", "bp-dialog-title", title), body);
  const actions = el("div", "bp-dialog-actions");
  const cancel = mkButton(t("cancel"), "bp-btn-ghost", () => closeModal(root));
  const save = el("button", "bp-button bp-btn-primary", t("save"));
  save.type = "button";
  dialog.append(actions);
  const collect = buildBody(body) || (() => true);
  save.addEventListener("click", () => {
    clearInvalid(body);
    try {
      if (collect() !== false) closeModal(root);
    } catch (err) {
      state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    }
  });
  actions.append(cancel, save);
  modal.append(dialog);
  modal.hidden = false;
  const first = body.querySelector("input, select, textarea");
  if (first) first.focus();
}
