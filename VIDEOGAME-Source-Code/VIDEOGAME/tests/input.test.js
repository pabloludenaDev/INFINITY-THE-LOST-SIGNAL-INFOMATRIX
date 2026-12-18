import test from "node:test";
import assert from "node:assert/strict";
import { ACTIONS, actionsForKey, ActionInput } from "../src/core/input/ActionInput.js";

test("keyboard controls map to the shared semantic actions", () => {
  assert.deepEqual(actionsForKey("ArrowLeft"), ["moveLeft"]);
  assert.deepEqual(actionsForKey("KeyE"), ["interact"]);
  assert.deepEqual(actionsForKey("Escape"), ["cancel"]);
  assert.deepEqual(actionsForKey("KeyP"), ["pause"]);
  assert.deepEqual(actionsForKey("KeyJ"), ["journal"]);
  assert.equal(ACTIONS.includes("moveDown"), true);
});

test("simultaneous sources keep an action held until every source releases", () => {
  const events = [];
  const input = Object.create(ActionInput.prototype);
  input.sources = new Map(ACTIONS.map((action) => [action, new Set()]));
  input.onAction = (action, down) => events.push([action, down]);
  input.press("moveLeft", "keyboard");
  input.press("moveLeft", "touch");
  input.release("moveLeft", "keyboard");
  assert.equal(input.isDown("moveLeft"), true);
  input.release("moveLeft", "touch");
  assert.deepEqual(events, [["moveLeft", true], ["moveLeft", false]]);
});

test("touch pointer buttons emit the same semantic action as keyboard input", () => {
  const listeners = new Map();
  const target = {
    addEventListener(type, callback) {
      listeners.set(type, callback);
    },
    removeEventListener(type) {
      listeners.delete(type);
    },
    emit(type, event) {
      listeners.get(type)?.(event);
    }
  };
  const events = [];
  const button = {
    dataset: { input: "moveRight" },
    closest: () => button,
    setPointerCapture: () => {}
  };
  const input = new ActionInput(target, (action, down) => events.push([action, down]));
  target.emit("pointerdown", {
    target: button,
    pointerId: 7,
    preventDefault() {}
  });
  assert.equal(input.isDown("moveRight"), true);
  target.emit("pointerup", { pointerId: 7 });
  assert.equal(input.isDown("moveRight"), false);
  assert.deepEqual(events, [["moveRight", true], ["moveRight", false]]);
  input.destroy();
});
