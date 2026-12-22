import { state } from '../core/state.js';
import { t } from '../core/i18n.js';
import { normalizeUrl, isSafeUrl } from '../core/format.js';
import { openExternal } from './external.js';
import { runCommandValue } from './commands.js';

export const ACTION_DEFS = {
  openFile: {
    label: "actionOpenFile",
    fields: [
      { key: "path", label: "fieldPath", type: "text", control: "file", required: true, placeholder: "notes/today.md" },
      { key: "newTab", label: "fieldNewTab", type: "checkbox" },
    ],
  },
  insertText: {
    label: "actionInsertText",
    fields: [{ key: "text", label: "fieldText", type: "textarea", required: true }],
  },
  openUrl: {
    label: "actionOpenUrl",
    fields: [{ key: "url", label: "fieldUrl", type: "text", required: true, placeholder: "https://…" }],
  },
  runCommand: {
    label: "actionRunCommand",
    fields: [{ key: "command", label: "fieldCommand", type: "text", control: "command", required: true }],
  },
  newTab: {
    label: "actionNewTab",
    fields: [{ key: "text", label: "fieldText", type: "textarea" }],
  },
  openDaily: { label: "actionDaily", fields: [] },
  copyText: {
    label: "actionCopy",
    fields: [{ key: "text", label: "fieldText", type: "textarea", required: true }],
  },
  notice: {
    label: "actionNotice",
    fields: [
      { key: "message", label: "fieldMessage", type: "text", required: true },
      {
        key: "kind", label: "fieldKind", type: "select",
        options: [["info", "levelInfo"], ["success", "levelSuccess"], ["warning", "levelWarning"], ["error", "levelError"]],
      },
    ],
  },
};

async function runAction(action) {
  const ctx = state.ctx;
  switch (action.type) {
    case "openFile": {
      const path = String(action.path || "").trim();
      if (!path) throw new Error(t("required"));
      ctx.openFile(path, { newTab: Boolean(action.newTab) });
      break;
    }
    case "insertText": {
      if (!ctx.active || typeof ctx.active.insert !== "function") throw new Error(t("unsupported"));
      ctx.active.insert(String(action.text || ""));
      break;
    }
    case "openUrl": {
      const url = normalizeUrl(action.url);
      if (!isSafeUrl(url)) throw new Error(t("invalidUrl"));
      if (!openExternal(url)) throw new Error(t("openFailed"));
      break;
    }
    case "runCommand": {
      await runCommandValue(action.command);
      break;
    }
    case "newTab": {
      if (!ctx.tabs || typeof ctx.tabs.create !== "function") throw new Error(t("unsupported"));
      const text = String(action.text || "").trim();
      ctx.tabs.create(text || undefined);
      break;
    }
    case "openDaily": {
      if (!ctx.daily || typeof ctx.daily.open !== "function") throw new Error(t("unsupported"));
      await ctx.daily.open();
      break;
    }
    case "copyText": {
      if (typeof ctx.ui.copy !== "function") throw new Error(t("unsupported"));
      await ctx.ui.copy(String(action.text || ""));
      break;
    }
    case "notice": {
      const kind = ["info", "success", "warning", "error"].indexOf(action.kind) >= 0 ? action.kind : "info";
      ctx.ui.notice(String(action.message || ""), { kind });
      break;
    }
    default:
      break;
  }
}

export async function runActions(button) {
  const ctx = state.ctx;
  if (!button.actions || !button.actions.length) {
    ctx.ui.notice(t("noActions"), { kind: "warning" });
    return;
  }
  for (const action of button.actions) {
    try {
      await runAction(action);
    } catch (err) {
      ctx.ui.notice(`${t("actionFailed")}: ${err && err.message ? err.message : String(err)}`, { kind: "error" });
      break;
    }
  }
}
