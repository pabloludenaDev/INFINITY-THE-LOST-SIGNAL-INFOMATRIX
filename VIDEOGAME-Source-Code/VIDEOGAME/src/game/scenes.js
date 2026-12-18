import Phaser from "phaser";
import { ASSET_MANIFEST, loadAssetManifest } from "./assetManifest.js";
import { SCENE_KEYS } from "./SceneRouter.js";
import { createMissionScene } from "./MissionScene.js";
import { MISSION_SCENES } from "./missionCatalog.js";
import { createStoryScene } from "./StoryScene.js";
import { createDreamEatersScene } from "./DreamEatersScene.js";

export function createScenes(app) {
  class BootScene extends Phaser.Scene {
    constructor() {
      super("Boot");
    }

    create() {
      this.scene.start("Preload");
    }
  }

  class PreloadScene extends Phaser.Scene {
    constructor() {
      super("Preload");
    }

    async create() {
      app.localization.setLanguage(app.saveManager.current?.settings.language ?? "es");
      app.ui.showScene("Preload");
      try {
        await loadAssetManifest(this, ASSET_MANIFEST, (progress) => app.ui.setLoadingProgress(progress));
        this.scene.start("MainMenu");
      } catch (error) {
        app.ui.showAssetError(error);
      }
    }
  }

  const createOverlayScene = (key) => class extends Phaser.Scene {
    constructor() {
      super(key);
    }

    create() {
      app.audioManager.enterScene(this);
      app.audioManager.playMusic("main-theme", { volume: 0.48 });
      app.ui.showScene(key);
    }
  };

  return SCENE_KEYS.map((key) => {
    if (key === "Boot") return BootScene;
    if (key === "Preload") return PreloadScene;
    if (key === "DreamEaters") return createDreamEatersScene(app);
    if (key === "Prologue" || key === "Epilogue") return createStoryScene(app, key);
    const mission = MISSION_SCENES.find((entry) => entry.scene === key);
    if (mission) return createMissionScene(app, mission);
    return createOverlayScene(key);
  });
}
