import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { clone, uid, normalizeUrl, isSafeUrl } from '../core/format.js';
import { commit, defaultAction } from '../services/panel-store.js';
import { ACTION_DEFS } from '../services/actions.js';
import { el } from './dom.js';
import { mkButton } from './button.js';
import {
  textControl, selectControl, checkboxControl, addField, markInvalid,
  iconComboControl, fileComboControl, commandComboControl,
} from './controls.js';
import { openModal } from './modal.js';

export function openTabEditor(root, tabId) {
  const tab = tabId ? state.panels.tabs.find(item => item.id === tabId) : null;
  openModal(root, t(tab ? "editCategory" : "newCategory"), body => {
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

export function openButtonEditor(root, tabId, buttonId) {
  const tab = state.panels.tabs.find(item => item.id === tabId);
  if (!tab) return;
  const button = buttonId ? tab.buttons.find(item => item.id === buttonId) : null;
  const draft = button ? clone(button) : { id: uid("btn"), name: "", icon: "", description: "", actions: [defaultAction()] };
  const actionDraft = draft.actions.map(action => ({ ...action }));
  const controls = new Map();

  openModal(root, t(button ? "editButton" : "newButton"), body => {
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
        const type = selectControl(Object.keys(ACTION_DEFS).map(key => [key, t(ACTION_DEFS[key].label)]), action.type);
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
            const options = field.options.map(option => [option[0], t(option[1])]);
            control = selectControl(options, action[field.key] === undefined ? options[0][0] : action[field.key]);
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
        actions: actionDraft,
      };
      commit(() => {
        const current = state.panels.tabs.find(item => item.id === tabId);
        if (!current) return;
        const index = current.buttons.findIndex(item => item.id === buttonId);
        if (button && index >= 0) current.buttons[index] = final;
        else current.buttons.push(final);
      });
      return true;
    };
  });
}
