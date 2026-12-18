export const SCENE_KEYS = Object.freeze([
  "Boot", "Preload", "MainMenu", "Settings", "MissionSelect",
  "DreamEaters",
  "Prologue", "Mission1", "Mission2", "Mission3", "Mission4",
  "Mission5", "Mission6", "Mission7", "Epilogue"
]);

export class SceneRouter {
  constructor() {
    this.game = null;
  }

  attach(game) {
    this.game = game;
  }

  go(key, data) {
    if (!SCENE_KEYS.includes(key)) throw new RangeError(`Unknown scene "${key}".`);
    if (!this.game) throw new Error("SceneRouter is not attached to a Phaser game.");
    for (const activeScene of this.game.scene.getScenes(true)) {
      this.game.scene.stop(activeScene.sys.settings.key);
    }
    this.game.scene.start(key, data);
  }
}
