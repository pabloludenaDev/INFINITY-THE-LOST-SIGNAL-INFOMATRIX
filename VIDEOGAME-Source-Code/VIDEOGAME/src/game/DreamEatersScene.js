import Phaser from "phaser";

const WIDTH = 1280;
const HEIGHT = 720;
const WAVES = 3;
const ENEMIES_PER_WAVE = 5;

export class DreamEatersScene extends Phaser.Scene {
  constructor(app) {
    super("DreamEaters");
    this.app = app;
    this.started = false;
    this.finished = false;
    this.score = 0;
    this.lives = 4;
    this.wave = 0;
    this.lastShotAt = 0;
    this.invulnerableUntil = 0;
    this.heldFire = false;
  }

  create() {
    this.app.audioManager.enterScene(this);
    this.app.audioManager.playMusic("main-theme", { volume: 0.48 });
    this.app.audioManager.play("ambience", "space-ambience", { loop: true, volume: 0.16 });
    this.started = false;
    this.finished = false;
    this.score = 0;
    this.lives = 4;
    this.wave = 0;
    this.lastShotAt = 0;
    this.invulnerableUntil = 0;
    this.drawBackdrop();
    this.createBattlefield();
    this.app.ui.onInputAction = (action, isDown) => {
      if (action !== "confirm") return;
      this.heldFire = isDown;
      if (isDown && this.started && !this.app.ui.panel) this.firePlayerShot(this.time.now);
    };
    this.app.ui.onGameAction = (action) => {
      if (action === "begin-mission") this.startRun();
    };
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.heldFire = false;
      this.app.ui.onInputAction = null;
      this.app.ui.onGameAction = null;
    });
    this.app.ui.showArcade({
      sceneKey: "DreamEaters",
      title: this.app.localization.t("dreamEaters.title"),
      instructions: this.app.localization.t("dreamEaters.instructions"),
      shootLabel: this.app.localization.t("dreamEaters.shoot")
    });
    this.updateHud();
    this.app.ui.showDialogue(
      this.app.localization.t("dreamEaters.title"),
      this.app.localization.t("dreamEaters.briefing"),
      this.app.localization.t("dreamEaters.start"),
      "begin-mission"
    );
  }

  drawBackdrop() {
    this.add.image(WIDTH / 2, HEIGHT / 2, "shooter-background").setDisplaySize(WIDTH, HEIGHT);
    const stars = this.add.graphics();
    for (let index = 0; index < 130; index += 1) {
      stars.fillStyle(index % 9 === 0 ? 0x7de4ff : 0xffffff, index % 4 === 0 ? 0.78 : 0.38);
      stars.fillCircle((index * 173 + 61) % WIDTH, (index * 97 + 31) % HEIGHT, index % 17 === 0 ? 2 : 1);
    }
    this.add.rectangle(WIDTH / 2, 78, WIDTH, 118, 0x050a16, 0.72);
    this.add.rectangle(WIDTH / 2, 136, WIDTH, 2, 0x77d7e5, 0.34);
    this.add.text(44, 37, "DREAM EATERS / ARCADE", {
      fontFamily: "Segoe UI, sans-serif",
      fontSize: "16px",
      color: "#b9e8ef",
      letterSpacing: 3
    });
  }

  createBattlefield() {
    this.physics.world.setBounds(30, 94, WIDTH - 60, HEIGHT - 122);
    this.player = this.physics.add.image(WIDTH / 2, HEIGHT - 91, "shooter-player-blue")
      .setScale(0.78)
      .setCollideWorldBounds(true)
      .setDepth(5);
    this.player.body.setAllowGravity(false);
    this.player.body.setSize(this.player.width * 0.64, this.player.height * 0.66);
    this.player.setData("team", "blue");

    this.enemies = this.physics.add.group({ allowGravity: false });
    this.playerBullets = this.physics.add.group({ allowGravity: false });
    this.enemyBullets = this.physics.add.group({ allowGravity: false });
    this.physics.add.overlap(this.playerBullets, this.enemies, this.hitEnemy, undefined, this);
    this.physics.add.overlap(this.enemyBullets, this.player, this.hitPlayer, undefined, this);
    this.physics.add.overlap(this.player, this.enemies, this.hitPlayer, undefined, this);

    if (!this.anims.exists("dream-eaters-explosion")) {
      this.anims.create({
        key: "dream-eaters-explosion",
        frames: Array.from({ length: 5 }, (_, index) => ({
          key: `shooter-explosion-${String(index).padStart(2, "0")}`
        })),
        frameRate: 16,
        repeat: 0
      });
    }
    this.enemyFireTimer = this.time.addEvent({
      delay: 1250,
      loop: true,
      callback: () => this.enemyFire()
    });
    this.playerFireTimer = this.time.addEvent({
      delay: 230,
      loop: true,
      callback: () => {
        const firing = this.heldFire || this.app.input.isDown("confirm");
        if (this.started && !this.finished && !this.app.ui.panel && firing
          && this.time.now - this.lastShotAt >= 230) {
          this.firePlayerShot(this.time.now);
        }
      }
    });
  }

  startRun() {
    if (this.started) return;
    this.started = true;
    this.app.ui.closePanel();
    this.spawnWave();
  }

  spawnWave() {
    this.wave += 1;
    const count = this.wave === WAVES ? ENEMIES_PER_WAVE + 1 : ENEMIES_PER_WAVE;
    const spacing = 104;
    const firstX = (WIDTH - (count - 1) * spacing) / 2;
    for (let index = 0; index < count; index += 1) {
      const enemyTexture = (index + this.wave) % 2 === 0 ? "shooter-enemy-green" : "shooter-enemy-red";
      const enemy = this.physics.add.image(firstX + index * spacing, 194 + (index % 2) * 54, enemyTexture)
        .setScale(0.67)
        .setDepth(4);
      enemy.body.setAllowGravity(false);
      enemy.body.setSize(enemy.width * 0.62, enemy.height * 0.65);
      enemy.setData("team", "red");
      enemy.setData("baseX", enemy.x);
      enemy.setData("baseY", enemy.y);
      enemy.setData("phase", index * 1.7 + this.wave);
      this.enemies.add(enemy);
    }
    this.updateHud();
  }

  update(time) {
    if (!this.player?.active || !this.started || this.finished) {
      this.player?.setVelocity(0, 0);
      return;
    }
    if (this.app.ui.panel) {
      this.physics.world.pause();
      this.player.setVelocity(0, 0);
      return;
    }
    this.physics.world.resume();
    const directionX = Number(this.app.input.isDown("moveRight")) - Number(this.app.input.isDown("moveLeft"));
    const directionY = Number(this.app.input.isDown("moveDown")) - Number(this.app.input.isDown("moveUp"));
    const length = Math.hypot(directionX, directionY) || 1;
    this.player.setVelocity(directionX / length * 390, directionY / length * 335);
    const now = this.time.now;
    if ((this.heldFire || this.app.input.isDown("confirm"))
      && now - this.lastShotAt >= 230) this.firePlayerShot(now);

    for (const enemy of this.enemies.getChildren()) {
      if (!enemy.active) continue;
      const phase = enemy.getData("phase");
      enemy.setPosition(
        enemy.getData("baseX") + Math.sin(time / 650 + phase) * 52,
        enemy.getData("baseY") + Math.sin(time / 880 + phase) * 15
      );
    }
    this.removeExpiredBullets(this.playerBullets);
    this.removeExpiredBullets(this.enemyBullets);
  }

  firePlayerShot(time) {
    this.lastShotAt = time;
    const bullet = this.physics.add.image(this.player.x, this.player.y - 27, "shooter-laser-blue")
      .setScale(0.82)
      .setDepth(3);
    bullet.body.setAllowGravity(false);
    this.playerBullets.add(bullet);
    bullet.setVelocityY(-650);
    this.app.audioManager.play("uiEffect", "ui-confirm", { volume: 0.18 });
  }

  enemyFire() {
    if (!this.started || this.finished || this.app.ui.panel) return;
    const activeEnemies = this.enemies.getChildren().filter((enemy) => enemy.active);
    if (!activeEnemies.length) return;
    const enemy = Phaser.Utils.Array.GetRandom(activeEnemies);
    const bullet = this.physics.add.image(enemy.x, enemy.y + 24, "shooter-laser-red")
      .setScale(0.8)
      .setAngle(180)
      .setDepth(3);
    bullet.body.setAllowGravity(false);
    this.enemyBullets.add(bullet);
    const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, this.player.x, this.player.y);
    this.physics.velocityFromRotation(angle, 280, bullet.body.velocity);
  }

  hitEnemy(bullet, enemy) {
    if (!bullet.active || !enemy.active) return;
    bullet.destroy();
    const explosion = this.add.sprite(enemy.x, enemy.y, "shooter-explosion-00")
      .setScale(1.05)
      .setDepth(6)
      .play("dream-eaters-explosion");
    explosion.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => explosion.destroy());
    enemy.destroy();
    this.score += 100;
    this.app.audioManager.play("worldEffect", "metal-impact", { volume: 0.38 });
    this.updateHud();
    if (this.enemies.countActive(true) === 0) {
      if (this.wave >= WAVES) this.finishBattle(true);
      else {
        this.app.audioManager.play("uiEffect", "ui-confirm", { volume: 0.28 });
        this.time.delayedCall(500, () => this.spawnWave());
      }
    }
  }

  hitPlayer(source) {
    if (!this.started || this.finished || this.time.now < this.invulnerableUntil) return;
    if (this.enemyBullets.contains(source) || this.enemies.contains(source)) source.destroy();
    this.invulnerableUntil = this.time.now + 1100;
    this.lives -= 1;
    this.app.audioManager.play("worldEffect", "metal-impact", { volume: 0.58 });
    this.cameras.main.shake(120, 0.007);
    this.player.setAlpha(0.45);
    this.time.delayedCall(240, () => this.player?.setAlpha(1));
    if (this.lives <= 0) this.finishBattle(false);
    else this.updateHud();
  }

  removeExpiredBullets(group) {
    for (const bullet of group.getChildren()) {
      if (bullet.active && (bullet.y < 76 || bullet.y > HEIGHT + 40 || bullet.x < 0 || bullet.x > WIDTH)) {
        bullet.destroy();
      }
    }
  }

  updateHud() {
    if (!this.app.ui.arcade) return;
    this.app.ui.updateArcade({
      score: this.score,
      lives: this.lives,
      wave: Math.min(this.wave || 1, WAVES),
      waves: WAVES,
      enemies: this.enemies?.countActive(true) ?? 0
    });
  }

  finishBattle(victory) {
    if (this.finished) return;
    this.finished = true;
    this.enemyFireTimer?.remove(false);
    this.player.setVelocity(0, 0);
    this.app.audioManager.play(
      victory ? "music" : "worldEffect",
      victory ? "mission-complete" : "metal-impact",
      { volume: 0.72 }
    );
    this.app.ui.showArcadeComplete({ victory, score: this.score });
  }
}

export function createDreamEatersScene(app) {
  return class extends DreamEatersScene {
    constructor() {
      super(app);
    }
  };
}
