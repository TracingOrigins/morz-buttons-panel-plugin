import { el } from './dom.js';
import { makeIcon } from './icons.js';

export function mkButton(label, cls, onClick, iconName) {
  const button = el("button", `bp-button${cls ? ` ${cls}` : ""}`);
  button.type = "button";
  if (iconName) button.append(makeIcon(iconName));
  if (label) button.append(el("span", "", label));
  button.addEventListener("click", onClick);
  return button;
}
