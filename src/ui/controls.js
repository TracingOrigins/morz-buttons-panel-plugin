import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { el } from './dom.js';
import { makeIcon, isCustomSvg, getIconOptions, refreshIconOptions } from './icons.js';
import { getCommandOptions, refreshCommandOptions } from '../services/commands.js';

export function textControl(value, placeholder, multiline) {
  const input = el(multiline ? "textarea" : "input");
  if (!multiline) input.type = "text";
  input.value = value || "";
  if (placeholder) input.placeholder = placeholder;
  return input;
}

export function selectControl(options, value) {
  const select = el("select");
  for (const option of options) {
    const item = el("option", "", option[1]);
    item.value = option[0];
    select.append(item);
  }
  select.value = value === undefined || value === null ? "" : String(value);
  return select;
}

export function checkboxControl(checked) {
  const input = el("input");
  input.type = "checkbox";
  input.checked = Boolean(checked);
  return input;
}

export function addField(parent, label, control) {
  const complex = control.classList.contains("bp-select") || control.classList.contains("bp-combo");
  const row = el(complex ? "div" : "label", "bp-field");
  if (control.type === "checkbox") row.classList.add("bp-field-check");
  if (control.classList.contains("bp-combo") && control.querySelector(".bp-combo-icon")) row.classList.add("bp-field-icon");
  row.append(el("span", "bp-field-label", label), control);
  parent.append(row);
  return control;
}

export function clearInvalid(node) {
  node.querySelectorAll(".bp-invalid").forEach(item => item.classList.remove("bp-invalid"));
}

export function markInvalid(control) {
  control.classList.add("bp-invalid");
}

const popups = new Set();

export function cleanupPopups() {
  for (const popup of popups) {
    popup.remove();
    popup.hidden = true;
  }
  popups.clear();
  state.openCombo = null;
}

export function closeCombo() {
  if (state.openCombo) {
    state.openCombo.classList.remove("open");
    state.openCombo = null;
  }
  for (const popup of popups) {
    popup.remove();
    popup.hidden = true;
  }
}

export function searchControl(getOptions, initial, placeholder, config) {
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
  popup.addEventListener("contextmenu", event => event.preventDefault());

  const textOf = value => (settings.labelFor ? settings.labelFor(value) : String(value || ""));
  const valueOf = text => (settings.valueFor ? settings.valueFor(text) : String(text || ""));
  const iconOf = value => (settings.iconFor ? settings.iconFor(value) : "");

  function setIcon(icon) {
    if (!iconSlot) return;
    iconSlot.replaceChildren();
    if (icon) iconSlot.append(makeIcon(icon));
  }

  function setSelected(value, text, icon) {
    const finalValue = value === undefined || value === null ? "" : String(value);
    input.value = text === undefined || text === null ? textOf(finalValue) : String(text);
    setIcon(icon === undefined ? iconOf(finalValue) : icon);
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
    const matches = options.filter(option =>
      !query || String(option.label).toLowerCase().includes(query) || String(option.value).toLowerCase().includes(query)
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
        item.addEventListener("pointerdown", event => event.preventDefault());
        item.addEventListener("click", event => {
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
  input.addEventListener("click", () => { if (popup.hidden) void show(); });
  input.addEventListener("input", () => {
    setIcon(iconOf(valueOf(input.value)));
    if (popup.hidden) void show();
    else renderPopup();
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCombo();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const items = popup.querySelectorAll(".bp-suggest-item");
      if (!items.length) return;
      active = event.key === "ArrowDown"
        ? (active + 1) % items.length
        : (active - 1 + items.length) % items.length;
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
    set: next => {
      const value = next === undefined || next === null ? "" : String(next);
      setSelected(value, textOf(value), iconOf(value));
    },
    configurable: true,
  });
  wrapper.focus = () => input.focus();
  wrapper.setOptions = list => { options = Array.isArray(list) ? list : []; };
  setSelected(initial, textOf(initial), iconOf(initial));
  return wrapper;
}

export function iconComboControl(value) {
  const control = searchControl(
    async () => {
      if (!state.iconOptions) await refreshIconOptions();
      return getIconOptions();
    },
    value,
    t("iconPlaceholder"),
    {
      showIcon: true,
      valueFor: text => String(text || "").trim(),
      labelFor: val => {
        const current = String(val || "");
        if (isCustomSvg(current)) return current;
        const option = getIconOptions().find(item => item.value === current);
        return option ? option.label : current;
      },
      iconFor: val => String(val || ""),
    }
  );
  control.setOptions(getIconOptions());
  return control;
}

export function fileComboControl(value) {
  return searchControl(
    async () => {
      if (!state.fileOptions) {
        try {
          const files = await state.ctx.vault.list();
          state.fileOptions = files.map(file => ({ value: file.path, label: file.path, detail: file.basename }));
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

export function commandComboControl(value) {
  const options = getCommandOptions();
  const byId = new Map(options.map(item => [item.value, item]));
  const byLabel = new Map(options.map(item => [item.label, item.value]));
  const control = searchControl(
    async () => {
      if (!state.commandOptions) await refreshCommandOptions();
      return getCommandOptions();
    },
    String(value || ""),
    t("commandPlaceholder"),
    {
      showIcon: false,
      valueFor: text => {
        const raw = String(text || "").trim();
        if (!raw) return "";
        if (byId.has(raw)) return raw;
        if (byLabel.has(raw)) return byLabel.get(raw);
        return raw;
      },
      labelFor: next => {
        const current = String(next || "");
        const option = byId.get(current);
        return option ? option.label : current;
      },
    }
  );
  control.setOptions(options);
  return control;
}
