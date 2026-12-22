import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { parseCommand } from '../core/format.js';

function commandApi() {
  const ctx = state.ctx;
  return ctx && ctx.commands ? ctx.commands : null;
}

function normalizeCommand(item) {
  if (typeof item === "string") {
    const value = item.trim();
    return value ? { value, label: value, detail: "" } : null;
  }
  if (!item) return null;
  const id = String(item.id || item.command || item.name || "").trim();
  if (!id) return null;
  const name = String(item.name || item.title || item.label || id);
  const hotkey = String(item.hotkey || item.shortcut || item.key || "");
  const hidden = item.hidden === true || item.visible === false;
  const disabled = item.disabled === true || item.enabled === false;
  const flags = [];
  if (hidden) flags.push("hidden");
  if (disabled) flags.push("disabled");
  const label = hotkey ? `${name} (${hotkey})` : name;
  const detail = [id].concat(flags).join(" · ");
  return { value: id, label, detail };
}

function commandList(result) {
  if (Array.isArray(result)) return result;
  if (result && Array.isArray(result.commands)) return result.commands;
  if (result && Array.isArray(result.items)) return result.items;
  return [];
}

export async function refreshCommandOptions() {
  const api = commandApi();
  if (api && typeof api.list === "function") {
    try {
      const listed = await api.list({ includeHidden: true, includeDisabled: true });
      state.commandOptions = commandList(listed).map(normalizeCommand).filter(Boolean);
      return state.commandOptions;
    } catch (err) {
      state.ctx.ui.notice(err && err.message ? err.message : String(err), { kind: "error" });
    }
  }
  state.commandOptions = [];
  return state.commandOptions;
}

export function getCommandOptions() {
  return state.commandOptions || [];
}

export function subscribeCommandChanges(onChange) {
  const api = commandApi();
  if (!api || typeof api.onChange !== "function") return () => {};
  return api.onChange(() => {
    void refreshCommandOptions().then(() => onChange());
  });
}

export async function runCommandValue(raw) {
  const value = String(raw || "").trim();
  if (!value) throw new Error(t("required"));

  const api = commandApi();
  if (api && typeof api.run === "function") {
    const result = await api.run(value);
    if (result === false) throw new Error(t("commandRejected"));
    return;
  }

  const ctx = state.ctx;
  if (!ctx.editor || typeof ctx.editor.runCommand !== "function") throw new Error(t("unsupported"));
  const parsed = parseCommand(value);
  if (!parsed.name) throw new Error(t("required"));
  const result = ctx.editor.runCommand.apply(ctx.editor, [parsed.name].concat(parsed.args));
  if (result === false) throw new Error(t("commandRejected"));
}
