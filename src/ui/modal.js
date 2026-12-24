import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { el } from './dom.js';
import { makeIcon } from './icons.js';
import { clearInvalid, closeCombo } from './controls.js';

const SVG_NS = "http://www.w3.org/2000/svg";
let activeModal = null;
let backdropHandler = null;

export function getMenu(root) {
  return Array.from(root.children).find(node => node.classList.contains("bp-menu")) || null;
}

export function closeMenu(root) {
  const menu = getMenu(root);
  if (!menu) return;
  menu.hidden = true;
  menu.replaceChildren();
}

export function closeModal() {
  closeCombo();
  if (backdropHandler) {
    document.removeEventListener("click", backdropHandler, true);
    backdropHandler = null;
  }
  if (!activeModal) return;
  activeModal.remove();
  activeModal = null;
}

export function closeOverlay(root) {
  closeMenu(root);
  closeModal();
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

function closeIcon() {
  const icon = el("span", "icon");
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", "M6 6l12 12M18 6 6 18");
  svg.append(path);
  icon.append(svg);
  return icon;
}

export function openModal(title, buildBody) {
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
  modal.addEventListener("contextmenu", event => {
    const tag = event.target && event.target.tagName ? String(event.target.tagName).toLowerCase() : "";
    if (tag === "input" || tag === "textarea") return;
    event.preventDefault();
    event.stopPropagation();
  });
  const backdrop = el("div", "modal-backdrop");
  backdrop.append(modal);
  document.body.append(backdrop);
  activeModal = backdrop;
  backdropHandler = event => {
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
