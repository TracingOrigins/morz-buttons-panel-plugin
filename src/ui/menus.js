import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { clone, uid } from '../core/format.js';
import { commit } from '../services/panel-store.js';
import { openMenu } from './modal.js';
import { pickIcon } from './icons.js';
import { openTabEditor, openButtonEditor } from './editors.js';

const ICON_LEFT = ["left", "arrow-left", "arrowLeft", "chevron-left", "chevronLeft"];
const ICON_RIGHT = ["right", "arrow-right", "arrowRight", "chevron-right", "chevronRight"];
const ICON_START = ["chevrons-left", "chevronsLeft", "skip-back", "skipBack", "first", "arrow-left", "arrowLeft", "chevron-left", "chevronLeft", "left"];
const ICON_END = ["chevrons-right", "chevronsRight", "skip-forward", "skipForward", "last", "arrow-right", "arrowRight", "chevron-right", "chevronRight", "right"];

export function openTabMenu(root, tab, x, y) {
  const index = state.panels.tabs.findIndex(item => item.id === tab.id);
  if (index < 0) return;
  const items = [
    { label: t("edit"), icon: "pencil", run: () => openTabEditor(root, tab.id) },
    {
      label: t("duplicate"), icon: "copy",
      run: () => commit(() => {
        const copy = clone(tab);
        copy.id = uid("tab");
        copy.name = `${tab.name}${t("copySuffix")}`;
        copy.buttons = copy.buttons.map(button => ({
          ...button, id: uid("btn"), actions: button.actions.map(action => ({ ...action, id: uid("act") })),
        }));
        state.panels.tabs.splice(index + 1, 0, copy);
        state.panels.activeTabId = copy.id;
      }),
    },
    {
      label: t("moveLeft"), icon: pickIcon(...ICON_LEFT), enabled: index > 0,
      run: () => commit(() => { const list = state.panels.tabs; [list[index - 1], list[index]] = [list[index], list[index - 1]]; }),
    },
    {
      label: t("moveRight"), icon: pickIcon(...ICON_RIGHT), enabled: index < state.panels.tabs.length - 1,
      run: () => commit(() => { const list = state.panels.tabs; [list[index + 1], list[index]] = [list[index], list[index + 1]]; }),
    },
    {
      label: t("moveToStart"), icon: pickIcon(...ICON_START), enabled: index > 0,
      run: () => commit(() => { const list = state.panels.tabs; list.unshift(list.splice(index, 1)[0]); }),
    },
    {
      label: t("moveToEnd"), icon: pickIcon(...ICON_END), enabled: index < state.panels.tabs.length - 1,
      run: () => commit(() => { const list = state.panels.tabs; list.push(list.splice(index, 1)[0]); }),
    },
    { label: t("delete"), icon: "trash", danger: true, run: () => void deleteTab(tab) },
  ];
  openMenu(root, items, x, y);
}

export function openButtonMenu(root, tab, button, x, y) {
  const index = tab.buttons.findIndex(item => item.id === button.id);
  if (index < 0) return;
  const moveTo = targetId => commit(() => {
    const source = state.panels.tabs.find(item => item.id === tab.id);
    const target = state.panels.tabs.find(item => item.id === targetId);
    if (!source || !target) return;
    const buttonIndex = source.buttons.findIndex(item => item.id === button.id);
    if (buttonIndex < 0) return;
    target.buttons.push(source.buttons.splice(buttonIndex, 1)[0]);
    state.panels.activeTabId = target.id;
  });
  const submenu = state.panels.tabs
    .filter(item => item.id !== tab.id)
    .map(item => ({ label: item.name, icon: "folder", run: () => moveTo(item.id) }));
  const items = [
    { label: t("edit"), icon: "pencil", run: () => openButtonEditor(root, tab.id, button.id) },
    {
      label: t("duplicate"), icon: "copy",
      run: () => commit(() => {
        const copy = clone(button);
        copy.id = uid("btn");
        copy.name = `${button.name}${t("copySuffix")}`;
        copy.actions = copy.actions.map(action => ({ ...action, id: uid("act") }));
        tab.buttons.splice(index + 1, 0, copy);
      }),
    },
    {
      label: t("moveLeft"), icon: pickIcon(...ICON_LEFT), enabled: index > 0,
      run: () => commit(() => { const list = tab.buttons; [list[index - 1], list[index]] = [list[index], list[index - 1]]; }),
    },
    {
      label: t("moveRight"), icon: pickIcon(...ICON_RIGHT), enabled: index < tab.buttons.length - 1,
      run: () => commit(() => { const list = tab.buttons; [list[index + 1], list[index]] = [list[index], list[index + 1]]; }),
    },
    {
      label: t("moveToStart"), icon: pickIcon(...ICON_START), enabled: index > 0,
      run: () => commit(() => { const list = tab.buttons; list.unshift(list.splice(index, 1)[0]); }),
    },
    {
      label: t("moveToEnd"), icon: pickIcon(...ICON_END), enabled: index < tab.buttons.length - 1,
      run: () => commit(() => { const list = tab.buttons; list.push(list.splice(index, 1)[0]); }),
    },
    {
      label: t("moveToCategory"), icon: "folder", enabled: submenu.length > 0,
      run: () => openMenu(root, submenu.concat([{ label: t("back"), icon: pickIcon(...ICON_LEFT), run: () => openMenu(root, items, x, y) }]), x, y),
    },
    { label: t("delete"), icon: "trash", danger: true, run: () => void deleteButton(tab, button) },
  ];
  openMenu(root, items, x, y);
}

export async function deleteTab(tab) {
  if (state.prefs.confirmDelete) {
    const ok = await state.ctx.ui.confirm({
      title: t("deleteCategoryTitle"),
      message: t("deleteConfirmMessage"),
      confirmLabel: t("delete"),
      danger: true,
    });
    if (!ok) return;
  }
  commit(() => {
    state.panels.tabs = state.panels.tabs.filter(item => item.id !== tab.id);
    if (!state.panels.tabs.some(item => item.id === state.panels.activeTabId)) {
      state.panels.activeTabId = state.panels.tabs[0] ? state.panels.tabs[0].id : "";
    }
  });
}

export async function deleteButton(tab, button) {
  if (state.prefs.confirmDelete) {
    const ok = await state.ctx.ui.confirm({
      title: t("deleteButtonTitle"),
      message: t("deleteConfirmMessage"),
      confirmLabel: t("delete"),
      danger: true,
    });
    if (!ok) return;
  }
  commit(() => {
    const current = state.panels.tabs.find(item => item.id === tab.id);
    if (current) current.buttons = current.buttons.filter(item => item.id !== button.id);
  });
}
