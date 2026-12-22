export const DEFAULTS = { confirmDelete: true, longPressMs: 500 };

export const state = {
  ctx: null,
  panels: null,
  prefs: { ...DEFAULTS },
  roots: new Set(),
  saveChain: Promise.resolve(),
  openCombo: null,
  fileOptions: null,
  iconOptions: null,
  commandOptions: null,
  repaint: () => {},
};
