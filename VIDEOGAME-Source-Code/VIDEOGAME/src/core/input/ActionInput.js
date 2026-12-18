export const ACTIONS = Object.freeze([
  "moveLeft", "moveRight", "moveUp", "moveDown",
  "interact", "confirm", "cancel", "journal", "pause"
]);

const KEY_ACTIONS = Object.freeze({
  ArrowLeft: ["moveLeft"],
  KeyA: ["moveLeft"],
  ArrowRight: ["moveRight"],
  KeyD: ["moveRight"],
  ArrowUp: ["moveUp"],
  KeyW: ["moveUp"],
  ArrowDown: ["moveDown"],
  KeyS: ["moveDown"],
  KeyE: ["interact"],
  Enter: ["confirm"],
  Space: ["confirm"],
  Escape: ["cancel"],
  KeyP: ["pause"],
  KeyJ: ["journal"]
});

export function actionsForKey(code) {
  return KEY_ACTIONS[code] ?? [];
}

export class ActionInput {
  constructor(target = window, onAction = () => {}, onGesture = () => {}) {
    this.target = target;
    this.onAction = onAction;
    this.onGesture = onGesture;
    this.sources = new Map(ACTIONS.map((action) => [action, new Set()]));
    this.pointerActions = new Map();
    this.keydown = (event) => {
      const element = event.target;
      if (element instanceof HTMLElement && /^(INPUT|SELECT|TEXTAREA)$/.test(element.tagName)) return;
      if (["Enter", "Space"].includes(event.code)
        && element instanceof HTMLElement
        && element.matches("button, a, input, select, textarea")) return;
      const actions = actionsForKey(event.code);
      if (!actions.length) return;
      event.preventDefault();
      this.onGesture();
      for (const action of actions) this.press(action, `key:${event.code}`);
    };
    this.keyup = (event) => {
      for (const action of actionsForKey(event.code)) this.release(action, `key:${event.code}`);
    };
    this.pointerdown = (event) => {
      const button = event.target.closest?.("[data-input]");
      if (!button) return;
      const action = button.dataset.input;
      if (!ACTIONS.includes(action)) throw new TypeError(`Unknown input action: ${action}`);
      event.preventDefault();
      this.onGesture();
      this.pointerActions.set(event.pointerId, action);
      button.setPointerCapture?.(event.pointerId);
      this.press(action, `pointer:${event.pointerId}`);
    };
    this.pointerup = (event) => {
      const action = this.pointerActions.get(event.pointerId);
      if (action) this.release(action, `pointer:${event.pointerId}`);
      this.pointerActions.delete(event.pointerId);
    };
    this.click = (event) => {
      const button = event.target.closest?.("[data-input]");
      if (!button || event.detail !== 0) return;
      const action = button.dataset.input;
      if (!ACTIONS.includes(action)) throw new TypeError(`Unknown input action: ${action}`);
      this.onGesture();
      this.press(action, "assistive-click");
      this.release(action, "assistive-click");
    };
    target.addEventListener("keydown", this.keydown);
    target.addEventListener("keyup", this.keyup);
    target.addEventListener("pointerdown", this.pointerdown);
    target.addEventListener("pointerup", this.pointerup);
    target.addEventListener("pointercancel", this.pointerup);
    target.addEventListener("click", this.click);
  }

  press(action, source) {
    if (!this.sources.has(action)) throw new TypeError(`Unknown input action: ${action}`);
    const sources = this.sources.get(action);
    const wasDown = sources.size > 0;
    sources.add(source);
    if (!wasDown) this.onAction(action, true);
  }

  release(action, source) {
    if (!this.sources.has(action)) throw new TypeError(`Unknown input action: ${action}`);
    const sources = this.sources.get(action);
    sources.delete(source);
    if (sources.size === 0) this.onAction(action, false);
  }

  isDown(action) {
    if (!this.sources.has(action)) throw new TypeError(`Unknown input action: ${action}`);
    return this.sources.get(action).size > 0;
  }

  destroy() {
    this.target.removeEventListener("keydown", this.keydown);
    this.target.removeEventListener("keyup", this.keyup);
    this.target.removeEventListener("pointerdown", this.pointerdown);
    this.target.removeEventListener("pointerup", this.pointerup);
    this.target.removeEventListener("pointercancel", this.pointerup);
    this.target.removeEventListener("click", this.click);
    for (const action of ACTIONS) {
      for (const source of this.sources.get(action)) this.release(action, source);
    }
  }
}
