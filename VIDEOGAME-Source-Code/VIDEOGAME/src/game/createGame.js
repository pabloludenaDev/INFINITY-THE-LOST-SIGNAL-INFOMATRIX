import Phaser from "phaser";
import { createScenes } from "./scenes.js";

export function createGame(app, router) {
  app.router = router;
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: "game-world",
    width: 1280,
    height: 720,
    backgroundColor: "#07111e",
    scene: createScenes(app),
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: 1280,
      height: 720
    },
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false
    },
    physics: {
      default: "arcade",
      arcade: { debug: false }
    }
  });
  router.attach(game);
  return game;
}
