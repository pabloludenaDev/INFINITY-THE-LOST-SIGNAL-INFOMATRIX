import Phaser from "phaser";
import { MISSION_IDS } from "../core/save/saveSchema.js";
import { applyMissionAction, createMissionState, isMissionComplete, recordDiscovery } from "./MissionMechanics.js";

const WIDTH = 1280;
const HEIGHT = 720;
const PLAYER_SPEED = 245;
const INTERACTION_RADIUS = 138;

const THEME = Object.freeze({
  laboratory: { accent: 0x72d9e8, wall: 0x14283b, floor: 0x14202a },
  hangar: { accent: 0xe9b567, wall: 0x252d38, floor: 0x242a30 },
  emergency: { accent: 0xff6859, wall: 0x241d28, floor: 0x25232a },
  "mission-control": { accent: 0x73c7ed, wall: 0x152635, floor: 0x1d2831 },
  mars: { accent: 0xf2a36d, wall: 0x693b35, floor: 0x874737 }
});

export class MissionScene extends Phaser.Scene {
  constructor(app, mission) {
    super(mission.scene);
    this.app = app;
    this.mission = mission;
    this.state = createMissionState();
    this.hintsUsed = 0;
    this.selectedPart = null;
    this.hotspotTweens = [];
    this.activePuzzle = null;
    this.nearbyId = null;
    this.completed = false;
  }

  create() {
    this.app.audioManager.enterScene(this);
    this.app.audioManager.playMusic("main-theme", { volume: 0.48 });
    this.app.audioManager.play("ambience", "space-ambience", { loop: true, volume: 0.12 });
    this.app.audioManager.play("ambience", "sci-fi-ambience", { loop: true, volume: 0.035 });
    this.state = createMissionState();
    this.hintsUsed = 0;
    this.selectedPart = null;
    this.hotspotTweens = [];
    this.activePuzzle = null;
    this.completed = false;
    this.drawEnvironment();
    this.createWorld();
    this.app.saveManager.setCheckpoint(this.mission.id);
    this.app.ui.showGameplay({
      sceneKey: this.mission.scene,
      missionId: this.mission.id,
      title: this.app.localization.missionText(this.mission.id, "title"),
      location: this.app.localization.missionText(this.mission.id, "location"),
      objective: this.app.localization.missionText(this.mission.id, "objective"),
      guide: this.app.localization.t("gameplay.ui.moveGuide"),
      progress: this.progressText()
    });
    this.app.ui.onInputAction = (action, isDown) => {
      if (isDown && action === "interact") this.interact();
    };
    this.app.ui.onGameAction = (action, payload) => this.handleGameAction(action, payload);
    this.app.ui.onPuzzleAction = (action) => this.handlePuzzleAction(action);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.app.ui.onInputAction = null;
      this.app.ui.onGameAction = null;
      this.app.ui.onPuzzleAction = null;
    });
    this.app.ui.showDialogue(
      this.app.localization.missionText(this.mission.id, "title"),
      this.app.localization.missionText(this.mission.id, "intro"),
      this.app.localization.t("gameplay.ui.begin"),
      "begin-mission"
    );
  }

  createWorld() {
    this.physics.world.setBounds(42, 105, WIDTH - 84, HEIGHT - 145);
    this.player = this.add.container(110, 555);
    this.drawAstronaut(this.player, false);
    this.player.setDepth(3);
    this.physics.add.existing(this.player);
    this.player.body.setSize(34, 54);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setAllowGravity(false);
    this.player.body.setMaxVelocity(PLAYER_SPEED, PLAYER_SPEED);

    this.obstacles = this.physics.add.staticGroup();
    for (const [x, y, width, height] of [[420, 470, 120, 26], [865, 485, 132, 26]]) {
      const obstacle = this.add.rectangle(x, y, width, height, 0x677d8a, 0.28);
      this.physics.add.existing(obstacle, true);
      this.obstacles.add(obstacle);
    }
    this.physics.add.collider(this.player, this.obstacles);

    this.hotspots = this.mission.hotspots.map((entry) => this.createHotspot(entry));
    if (this.mission.id === MISSION_IDS[0]) this.drawJohnAt(860, 555);
    this.createAmbientScenery();
    if (this.mission.id === MISSION_IDS[2]) this.createAccidentSmoke();
    this.cameras.main.setBounds(0, 0, WIDTH, HEIGHT);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
  }

  createHotspot(entry) {
    const group = this.add.container(entry.x, entry.y);
    group.setDepth(2);
    const halo = this.add.circle(0, 0, 47, 0x0b1724, 0.88)
      .setStrokeStyle(2, THEME[this.mission.theme].accent, 0.72);
    const core = this.add.circle(0, 0, 25, THEME[this.mission.theme].accent, 0.18)
      .setStrokeStyle(1, THEME[this.mission.theme].accent, 0.9);
    const glyph = this.add.text(0, 0, entry.icon, {
      fontFamily: "Segoe UI Symbol, Segoe UI, sans-serif",
      fontSize: "24px",
      color: "#f4e3bf"
    }).setOrigin(0.5);
    const label = this.add.text(0, -63, this.hotspotText(entry.id, "title"), {
      fontFamily: "Segoe UI, sans-serif",
      fontSize: "14px",
      color: "#edf3fa",
      backgroundColor: "#07111e",
      padding: { x: 8, y: 5 }
    }).setOrigin(0.5);
    group.add([halo, core, glyph, label]);
    if (!this.app.saveManager.current?.settings.reducedMotion) {
      this.hotspotTweens.push(this.tweens.add({
        targets: core,
        scale: 1.16,
        alpha: 0.62,
        yoyo: true,
        repeat: -1,
        duration: 1350 + entry.x % 360
      }));
    }
    return { ...entry, x: entry.x, y: entry.y, group, core, label };
  }

  drawEnvironment() {
    const theme = THEME[this.mission.theme];
    const graphics = this.add.graphics();
    graphics.fillGradientStyle(0x07121f, theme.wall, 0x0c1722, theme.floor, 1);
    graphics.fillRect(0, 0, WIDTH, HEIGHT);

    if (this.mission.theme === "mars") {
      graphics.fillStyle(0x171d2a, 0.95);
      graphics.fillTriangle(0, 370, 220, 280, 410, 410);
      graphics.fillTriangle(270, 405, 610, 245, 850, 412);
      graphics.fillTriangle(720, 410, 1000, 300, 1280, 395);
      graphics.fillGradientStyle(0x7d4238, 0xb76041, 0x3e2729, 0x5d352f, 1);
      graphics.fillRect(0, 405, WIDTH, 315);
      graphics.fillStyle(0xe08756, 0.62);
      graphics.fillEllipse(375, 610, 600, 150);
      graphics.fillEllipse(1060, 600, 690, 130);
      graphics.fillStyle(0x321f25, 0.42);
      for (let index = 0; index < 24; index += 1) {
        graphics.fillEllipse((index * 79 + 37) % WIDTH, 610 + (index % 4) * 21, 28 + index % 31, 4);
      }
    } else {
      graphics.fillStyle(0x0a1622, 0.86);
      graphics.fillRect(0, 0, WIDTH, 96);
      graphics.lineStyle(1, 0x8db2c5, 0.16);
      for (let x = 50; x < WIDTH; x += 160) {
        graphics.strokeRect(x, 120, 128, 178);
      }
      graphics.fillStyle(this.mission.theme === "emergency" ? 0x7a282b : 0x0d1d2b, 0.92);
      graphics.fillRect(0, 410, WIDTH, 310);
      graphics.fillStyle(theme.accent, 0.17);
      graphics.fillRect(0, 408, WIDTH, 3);
      graphics.lineStyle(1, 0x8db2c5, 0.13);
      for (let x = 0; x < WIDTH; x += 80) {
        graphics.lineBetween(x, 430, x - 80, HEIGHT);
      }
      graphics.lineBetween(0, 575, WIDTH, 575);
      this.drawRoomPanels(graphics, theme);
    }

    graphics.fillStyle(theme.accent, 0.14);
    graphics.fillCircle(640, 360, 370);
    graphics.fillStyle(0xffffff, 0.16);
    for (let index = 0; index < 82; index += 1) {
      const x = (index * 173 + 41) % WIDTH;
      const y = (index * 101 + 29) % 405;
      graphics.fillCircle(x, y, index % 19 === 0 ? 2 : 1);
    }
    if (this.mission.theme !== "mars") {
      const floorKey = this.mission.id === MISSION_IDS[1] ? "factory-floor-mark"
        : this.mission.id === MISSION_IDS[2] ? "factory-floor-alt"
          : "factory-floor";
      this.add.tileSprite(640, 563, WIDTH, 314, floorKey)
        .setTileScale(4)
        .setAlpha(0.82);
      this.add.rectangle(640, 409, WIDTH, 4, theme.accent, 0.65);
    } else {
      this.add.tileSprite(640, 563, WIDTH, 314, "mars-ground-tile")
        .setTileScale(4)
        .setAlpha(0.56);
    }
    this.add.rectangle(640, 706, WIDTH, 28, 0x050b12, 0.94);
    const label = this.app.localization.missionText(this.mission.id, "location").toUpperCase();
    this.add.text(40, 35, `INFINITY / ${label}`, {
      fontFamily: "Segoe UI, sans-serif",
      fontSize: "13px",
      color: "#a9c5d3",
      letterSpacing: 2
    });
  }

  createAmbientScenery() {
    if (this.mission.theme === "mars") {
      this.add.image(375, 418, "mars-terrain-rock-01").setDisplaySize(116, 116).setDepth(1).setAlpha(0.85);
      this.add.image(840, 410, "mars-terrain-rock-05").setDisplaySize(145, 145).setDepth(1).setAlpha(0.76);
      this.add.image(220, 378, "ambient-robot-blue").setDisplaySize(56, 56).setDepth(1).setAlpha(0.72);
      this.add.image(1054, 385, "ambient-robot-green").setDisplaySize(56, 56).setDepth(1).setAlpha(0.72);
    } else {
      this.add.image(356, 347, "ambient-robot-blue").setDisplaySize(67, 67).setDepth(1).setAlpha(0.84);
      this.add.image(905, 354, "ambient-robot-green").setDisplaySize(67, 67).setDepth(1).setAlpha(0.84);
    }
  }

  createAccidentSmoke() {
    const frames = Array.from({ length: 25 }, (_, index) => ({
      key: `accident-smoke-${String(index).padStart(2, "0")}`
    }));
    if (!this.anims.exists("accident-smoke-loop")) {
      this.anims.create({ key: "accident-smoke-loop", frames, frameRate: 14, repeat: -1 });
    }
    for (const [x, y, scale] of [[748, 490, 1.65], [955, 535, 1.2], [1114, 466, 1.5]]) {
      this.add.sprite(x, y, frames[0].key)
        .setScale(scale)
        .setAlpha(0.58)
        .setDepth(2)
        .play("accident-smoke-loop");
    }
  }

  drawRoomPanels(graphics, theme) {
    const panelXs = [178, 548, 918, 1128];
    panelXs.forEach((x, index) => {
      graphics.fillStyle(0x07131f, 0.9);
      graphics.fillRoundedRect(x - 76, 158, 152, 108, 8);
      graphics.lineStyle(1, theme.accent, 0.26);
      graphics.strokeRoundedRect(x - 76, 158, 152, 108, 8);
      graphics.fillStyle(theme.accent, index === 1 ? 0.28 : 0.13);
      graphics.fillRect(x - 57, 178, 114, 3);
      graphics.fillStyle(index === 2 ? 0xd98055 : 0x72d9e8, 0.48);
      for (let row = 0; row < 4; row += 1) {
        graphics.fillRect(x - 55, 195 + row * 13, 30 + ((row + index) % 3) * 22, 2);
      }
    });
  }

  drawAstronaut(container, isJohn) {
    const art = this.add.graphics();
    const suit = isJohn ? 0xd8d4c6 : 0xc9d2d3;
    const accent = isJohn ? 0xc99565 : 0x68c9da;
    art.fillStyle(0x101923, 0.42);
    art.fillEllipse(0, 29, 48, 10);
    art.fillStyle(suit, 1);
    art.fillRoundedRect(-17, -18, 34, 40, 10);
    art.fillStyle(0xf1dfbc, 1);
    art.fillCircle(0, -31, 19);
    art.fillStyle(0x162c3b, 1);
    art.fillEllipse(0, -31, 27, 21);
    art.fillStyle(0x80d4de, 0.46);
    art.fillEllipse(-5, -35, 10, 4);
    art.fillStyle(accent, 1);
    art.fillRoundedRect(-9, -11, 18, 13, 3);
    art.fillStyle(0xe4b65f, 1);
    art.fillRect(-18, 2, 6, 8);
    art.fillRect(12, 2, 6, 8);
    art.fillStyle(suit, 1);
    art.fillRoundedRect(-21, -12, 7, 22, 4);
    art.fillRoundedRect(14, -12, 7, 22, 4);
    art.fillStyle(0x151d27, 1);
    art.fillRoundedRect(-15, 20, 11, 10, 3);
    art.fillRoundedRect(4, 20, 11, 10, 3);
    container.add(art);
  }

  hotspotText(id, field) {
    return this.app.localization.t(`gameplay.hotspots.${this.mission.id}.${id}.${field}`);
  }

  update(_time, delta) {
    if (!this.player?.body) return;
    const active = !this.app.ui.panel && !this.completed;
    const body = this.player.body;
    body.setVelocity(0, 0);
    if (active) {
      let x = Number(this.app.input.isDown("moveRight")) - Number(this.app.input.isDown("moveLeft"));
      let y = Number(this.app.input.isDown("moveDown")) - Number(this.app.input.isDown("moveUp"));
      const magnitude = Math.hypot(x, y) || 1;
      x = x / magnitude * PLAYER_SPEED;
      y = y / magnitude * PLAYER_SPEED;
      body.setVelocity(x, y);
      if (x !== 0) this.player.setScale(x < 0 ? -1 : 1, 1);
    }
    const nearest = this.closestHotspot();
    const nextNearbyId = nearest?.id ?? null;
    if (nextNearbyId !== this.nearbyId) {
      this.nearbyId = nextNearbyId;
      this.app.ui.updateGameplay({
        nearby: nearest ? this.hotspotText(nearest.id, "title") : null,
        guide: nearest
          ? `${this.app.localization.t("gameplay.ui.interactPrompt")} · ${this.hotspotText(nearest.id, "title")}`
          : this.app.localization.t("gameplay.ui.noNearby"),
        delta
      });
    }
  }

  closestHotspot() {
    let nearest = null;
    let nearestDistance = INTERACTION_RADIUS;
    for (const hotspot of this.hotspots) {
      const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, hotspot.x, hotspot.y);
      if (distance < nearestDistance) {
        nearest = hotspot;
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  interact() {
    if (this.app.ui.panel || this.completed) return;
    const hotspot = this.closestHotspot();
    if (!hotspot) {
      this.app.ui.announce(this.app.localization.t("gameplay.ui.noNearby"));
      return;
    }
    if (hotspot.evidence) {
      this.inspectEvidence(hotspot);
      return;
    }
    if (hotspot.puzzle) this.openPuzzle(hotspot.puzzle);
  }

  inspectEvidence(hotspot) {
    const evidenceId = `${this.mission.id}:${hotspot.id}`;
    if (!this.app.saveManager.current.progress.evidenceIds.includes(evidenceId)) {
      this.app.saveManager.recordEvidence(evidenceId);
      if (this.mission.id === MISSION_IDS[6]) this.state = recordDiscovery(this.state, hotspot.id);
      if (["notebook", "notes"].includes(hotspot.id)
        && !this.app.saveManager.current.progress.achievementIds.includes("curious")) {
        this.app.saveManager.addAchievement("curious");
      }
    }
    this.app.ui.showDialogue(
      this.hotspotText(hotspot.id, "title"),
      this.hotspotText(hotspot.id, "detail"),
      this.app.localization.t("gameplay.ui.close"),
      "close-dialog"
    );
  }

  openPuzzle(puzzleId, status = "") {
    this.activePuzzle = puzzleId;
    this.app.ui.updateGameplay({ progress: this.progressText() });
    this.app.ui.showPuzzle({
      puzzleId,
      title: this.app.localization.t(`gameplay.puzzles.${puzzleId}.title`),
      description: this.app.localization.t(`gameplay.puzzles.${puzzleId}.description`),
      content: this.app.localization.t(`gameplay.puzzles.${puzzleId}`),
      sequence: this.state.sequences[puzzleId] ?? [],
      tuning: this.state.tuning,
      placements: this.state.placements[puzzleId] ?? {},
      selectedPart: this.selectedPart,
      selectedCell: this.state.targetCell,
      completed: this.state.completedPuzzles.includes(puzzleId),
      status,
      steps: this.app.localization.t("gameplay.ui.step"),
      of: this.app.localization.t("gameplay.ui.of")
    });
  }

  handlePuzzleAction(action) {
    if (!this.activePuzzle) return;
    if (action.type === "close") {
      this.activePuzzle = null;
      this.app.ui.closePanel();
      this.checkCompletion();
      return;
    }
    if (action.type === "reset-sequence") {
      this.state = {
        ...this.state,
        sequences: { ...this.state.sequences, [this.activePuzzle]: [] },
        placements: { ...this.state.placements, [this.activePuzzle]: {} }
      };
      this.selectedPart = null;
      this.openPuzzle(this.activePuzzle);
      return;
    }
    if (action.type === "select-component") {
      this.selectedPart = action.actionId;
      this.openPuzzle(this.activePuzzle, this.app.localization.t("gameplay.ui.componentSelected"));
      return;
    }
    if (action.type === "place-component") {
      if (!this.selectedPart) {
        this.openPuzzle(this.activePuzzle, this.app.localization.t("gameplay.ui.selectComponent"));
        return;
      }
      action.componentId = this.selectedPart;
    }
    const result = applyMissionAction(this.mission.id, this.state, {
      ...action,
      puzzleId: this.activePuzzle
    });
    this.state = result.state;
    if (result.result === "correct" || result.result === "complete") this.selectedPart = null;
    const status = result.result === "incorrect" || result.result === "unstable"
      ? this.app.localization.t("gameplay.ui.incorrect")
      : result.result === "complete"
        ? this.puzzleSuccess(this.activePuzzle)
        : this.app.localization.t("gameplay.ui.correct");
    this.openPuzzle(this.activePuzzle, status);
    if (result.result === "complete" && this.mission.id === MISSION_IDS[6] && this.activePuzzle === "hatch") {
      this.drawJohnAt(1100, 545);
    }
    if (result.result === "complete") this.checkCompletion();
  }

  puzzleSuccess(puzzleId) {
    const successText = this.app.localization.t(`gameplay.puzzles.${puzzleId}.success`);
    return successText;
  }

  handleGameAction(action) {
    if (action === "begin-mission") {
      this.app.ui.closePanel();
      return;
    }
    if (action === "hint") {
      const hints = this.app.localization.missionText(this.mission.id, "hints");
      const hint = hints[Math.min(this.hintsUsed, hints.length - 1)];
      this.hintsUsed += 1;
      this.app.ui.showDialogue(
        this.app.localization.t("gameplay.ui.hint"),
        hint,
        this.app.localization.t("gameplay.ui.close"),
        "close-dialog"
      );
    }
  }

  refreshLanguage() {
    for (const hotspot of this.hotspots) {
      hotspot.label.setText(this.hotspotText(hotspot.id, "title"));
    }
    this.app.ui.updateGameplay({
      title: this.app.localization.missionText(this.mission.id, "title"),
      location: this.app.localization.missionText(this.mission.id, "location"),
      objective: this.app.localization.missionText(this.mission.id, "objective"),
      guide: this.app.localization.t("gameplay.ui.moveGuide")
    });
  }

  refreshSettings() {
    if (this.app.saveManager.current.settings.reducedMotion) {
      for (const tween of this.hotspotTweens) tween.stop();
      this.hotspotTweens = [];
      for (const hotspot of this.hotspots) hotspot.core.setAlpha(1).setScale(1);
      return;
    }
    for (const hotspot of this.hotspots) {
      if (this.hotspotTweens.some((tween) => tween.targets.includes(hotspot.core))) continue;
      this.hotspotTweens.push(this.tweens.add({
        targets: hotspot.core,
        scale: 1.16,
        alpha: 0.62,
        yoyo: true,
        repeat: -1,
        duration: 1350 + hotspot.x % 360
      }));
    }
  }

  checkCompletion() {
    if (this.completed || !isMissionComplete(this.mission.id, this.state)) return;
    this.completed = true;
    this.app.audioManager.play("uiEffect", "mission-complete", { volume: 0.72 });
    const rating = this.state.mistakes === 0 && this.hintsUsed === 0 ? 3 : this.state.mistakes < 3 ? 2 : 1;
    const save = this.app.saveManager.completeMission(this.mission.id, rating);
    const award = (id) => {
      if (!save.progress.achievementIds.includes(id)) this.app.saveManager.addAchievement(id);
    };
    award("first");
    if (this.mission.id === MISSION_IDS[1]) award("engineer");
    if (this.mission.id === MISSION_IDS[2]) award("safety");
    if (this.mission.id === MISSION_IDS[6]) {
      award("explorer");
      award("story");
    }
    if (this.state.mistakes === 0 && this.hintsUsed === 0) award("perfect");
    const nextScene = this.mission.id === MISSION_IDS[6]
      ? "Epilogue"
      : `Mission${MISSION_IDS.indexOf(this.mission.id) + 2}`;
    this.app.ui.showMissionComplete({
      title: this.app.localization.t("gameplay.ui.missionComplete"),
      body: this.app.localization.missionText(this.mission.id, "outro"),
      label: this.app.localization.t("gameplay.ui.next"),
      nextScene
    });
  }

  progressText() {
    const done = this.state.completedPuzzles.length;
    return `${done} / ${this.requiredPuzzleCount()} ${this.app.localization.t("gameplay.ui.objectivesComplete")}`;
  }

  requiredPuzzleCount() {
    return this.mission.id === MISSION_IDS[0] || this.mission.id === MISSION_IDS[5] ? 2 : 1;
  }

  drawJohnAt(x, y) {
    const john = this.add.container(x, y);
    this.drawAstronaut(john, true);
    john.setDepth(3);
    return john;
  }
}

export function createMissionScene(app, mission) {
  return class extends MissionScene {
    constructor() {
      super(app, mission);
    }
  };
}
