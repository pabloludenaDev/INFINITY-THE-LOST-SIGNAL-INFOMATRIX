import test from "node:test";
import assert from "node:assert/strict";
import { SceneRouter } from "../src/game/SceneRouter.js";

function fakeGame(activeKeys) {
  const activeScenes = activeKeys.map((key) => ({ sys: { settings: { key } } }));
  const stopped = [];
  const started = [];
  return {
    stopped,
    started,
    scene: {
      getScenes(activeOnly) {
        assert.equal(activeOnly, true);
        return [...activeScenes];
      },
      stop(key) {
        stopped.push(key);
        const index = activeScenes.findIndex((scene) => scene.sys.settings.key === key);
        if (index >= 0) activeScenes.splice(index, 1);
      },
      start(key, data) {
        started.push({ key, data });
      }
    }
  };
}

test("scene transitions stop every active scene before starting the destination", () => {
  const router = new SceneRouter();
  const game = fakeGame(["Mission1", "DreamEaters"]);
  router.attach(game);
  router.go("MainMenu", { source: "arcade" });
  assert.deepEqual(game.stopped, ["Mission1", "DreamEaters"]);
  assert.deepEqual(game.started, [{ key: "MainMenu", data: { source: "arcade" } }]);
});

test("scene routing rejects unknown keys before interacting with the game", () => {
  const router = new SceneRouter();
  const game = fakeGame(["MainMenu"]);
  router.attach(game);
  assert.throws(() => router.go("NotAScene"), /Unknown scene/);
  assert.deepEqual(game.stopped, []);
  assert.deepEqual(game.started, []);
});
