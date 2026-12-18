import Phaser from "phaser";
import { STORY_SCENES } from "./missionCatalog.js";

export class StoryScene extends Phaser.Scene {
  constructor(app, sceneKey) {
    super(sceneKey);
    this.app = app;
    this.sceneKey = sceneKey;
  }

  create() {
    this.app.audioManager.enterScene(this);
    this.app.audioManager.playMusic("main-theme", { volume: 0.48 });
    const storyKey = STORY_SCENES[this.sceneKey];
    this.pages = this.app.localization.t(`gameplay.${storyKey}.pages`);
    this.pageIndex = 0;
    this.app.ui.showScene(this.sceneKey);
    this.drawBackdrop(storyKey === "epilogue");
    this.app.saveManager.setCheckpoint(storyKey);
    this.app.ui.onGameAction = (action) => {
      if (action === "story-next") this.advance();
    };
    this.showPage();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.app.ui.onGameAction) this.app.ui.onGameAction = null;
    });
  }

  drawBackdrop(epilogue) {
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x06121f, 0x06121f, epilogue ? 0x782f2d : 0x14334a, 0x101b2c, 1);
    graphics.fillRect(0, 0, 1280, 720);
    for (let index = 0; index < 130; index += 1) {
      const x = (index * 173 + 61) % 1280;
      const y = (index * 97 + 31) % 470;
      const radius = index % 17 === 0 ? 2 : 1;
      graphics.fillStyle(index % 7 === 0 ? 0x84d8e7 : 0xffffff, index % 4 === 0 ? 0.75 : 0.35);
      graphics.fillCircle(x, y, radius);
    }
    graphics.fillStyle(epilogue ? 0xc65337 : 0x356982, 0.95);
    graphics.fillCircle(1035, 455, 178);
    graphics.fillStyle(0x0b1622, 0.78);
    graphics.fillEllipse(1035, 574, 520, 134);
    graphics.fillStyle(0xdba95b, 0.24);
    graphics.fillEllipse(835, 585, 240, 16);
    this.add.rectangle(640, 690, 1280, 60, 0x050b12, 0.8);
  }

  showPage() {
    const page = this.pages[this.pageIndex];
    const isLast = this.pageIndex === this.pages.length - 1;
    const finalScene = this.sceneKey === "Epilogue";
    const label = this.app.localization.t(isLast
      ? (finalScene ? "gameplay.ui.back" : "gameplay.ui.begin")
      : "gameplay.ui.next");
    const body = `${page.body}\n\n${this.pageIndex + 1} / ${this.pages.length}`;
    this.app.ui.showStoryPage({
      title: page.title,
      body,
      label,
      final: isLast
    });
  }

  advance() {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex += 1;
      this.showPage();
      return;
    }
    this.app.ui.onGameAction = null;
    this.app.router.go(this.sceneKey === "Prologue" ? "Mission1" : "MainMenu");
  }
}

export function createStoryScene(app, sceneKey) {
  return class extends StoryScene {
    constructor() {
      super(app, sceneKey);
    }
  };
}
