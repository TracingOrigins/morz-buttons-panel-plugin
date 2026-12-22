import { state, DEFAULTS } from './state.js';
import { t } from './i18n.js';

export function defineSettingsSchema() {
  state.ctx.settings.defineSchema([
    { key: "confirmDelete", label: t("settingConfirmDelete"), type: "boolean" },
    { key: "longPressMs", label: t("settingLongPress"), type: "number", min: 200, max: 1500, advanced: true },
  ]);
}

export function readPrefs(saved) {
  const data = saved && typeof saved === "object" ? saved : {};
  const ms = Number(data.longPressMs);
  return {
    confirmDelete: data.confirmDelete !== false,
    longPressMs: Number.isFinite(ms) ? Math.min(1500, Math.max(200, ms)) : DEFAULTS.longPressMs,
  };
}
