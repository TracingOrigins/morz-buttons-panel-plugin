import { state } from './core/state.js';
import { t } from './core/i18n.js';
import { defineSettingsSchema, readPrefs } from './core/settings.js';
import { load } from './services/panel-store.js';
import { refreshCommandOptions, subscribeCommandChanges } from './services/commands.js';
import { refreshIconOptions } from './ui/icons.js';
import { createPanelController } from './ui/panel.js';
import { closeModal } from './ui/modal.js';
import { cleanupPopups } from './ui/controls.js';

export async function activate(context) {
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
    render: controller.createRoot,
  });
  context.ui.statusBar({
    id: "buttons-panel",
    text: t("statusOpen"),
    title: t("panelName"),
    onClick: () => context.ui.openPanel("buttons-panel"),
  });

  context.settings.onChange(async () => {
    const updated = await context.settings.get();
    state.prefs = readPrefs(updated);
    controller.repaintAll();
  });

  if (context.vault && typeof context.vault.on === "function") {
    for (const event of ["create", "delete", "rename"]) {
      const off = context.vault.on(event, () => { state.fileOptions = null; });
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

export function deactivate() {
  closeModal();
  cleanupPopups();
  state.roots.clear();
  state.panels = null;
  state.fileOptions = null;
  state.iconOptions = null;
  state.commandOptions = null;
  state.openCombo = null;
  state.ctx = null;
  state.repaint = () => {};
}
