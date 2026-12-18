import test from "node:test";
import assert from "node:assert/strict";
import { AudioManager } from "../src/core/audio/AudioManager.js";

function fakeScene() {
  const played = [];
  const sound = {
    locked: true,
    unlockCount: 0,
    unlock() {
      this.locked = false;
      this.unlockCount++;
    },
    add(key, options) {
      const instance = {
        key,
        options,
        muted: false,
        volume: options.volume,
        setMute(value) { this.muted = value; },
        setVolume(value) { this.volume = value; },
        once() {},
        play() { played.push(this); },
        stop() {},
        destroy() {}
      };
      return instance;
    }
  };
  return {
    scene: { sound, cache: { audio: { exists: (key) => key === "verified-ui" } } },
    sound,
    played
  };
}

test("audio waits for an input gesture and honors mute and master volume", () => {
  const fake = fakeScene();
  const audio = new AudioManager({ volume: 0.5, muted: false });
  audio.enterScene(fake.scene);
  assert.equal(audio.play("uiEffect", "verified-ui"), null);
  assert.equal(fake.played.length, 0);

  audio.activateFromGesture();
  assert.equal(fake.sound.unlockCount, 1);
  const sound = audio.play("uiEffect", "verified-ui", { categoryVolume: 0.4 });
  assert.equal(sound.volume, 0.2);
  audio.setSettings({ muted: true, volume: 0.5 });
  assert.equal(sound.muted, true);
  assert.equal(sound.volume, 0);
});

test("audio rejects unregistered asset keys and unsupported categories", () => {
  const fake = fakeScene();
  const audio = new AudioManager();
  audio.enterScene(fake.scene);
  audio.activateFromGesture();
  assert.throws(() => audio.play("music", "unverified-track"), /not loaded/);
  assert.throws(() => audio.play("unknown", "verified-ui"), /Unknown audio category/);
});

test("scene transitions keep the main soundtrack running and stop one-shot ambience", () => {
  const stopped = [];
  const destroyed = [];
  const makeSound = (key) => ({
    key,
    stop: () => stopped.push(key),
    destroy: () => destroyed.push(key),
    setMute() {},
    setVolume() {},
    once() {},
    play() {}
  });
  const theme = makeSound("theme");
  const ambience = makeSound("ambience");
  const sounds = new Map([
    [theme, { volume: 1 }],
    [ambience, { volume: 1 }]
  ]);
  const manager = new AudioManager();
  manager.scene = { sound: {}, cache: { audio: { exists: () => true } } };
  manager.unlocked = true;
  manager.sceneMusicKey = "theme";
  manager.musicSound = theme;
  manager.sounds = sounds;
  manager.enterScene({ sound: {}, cache: { audio: { exists: () => true } } });
  assert.equal(manager.musicSound, theme);
  assert.deepEqual(stopped, ["ambience"]);
  assert.deepEqual(destroyed, ["ambience"]);
  assert.equal(manager.playMusic("theme"), theme);
});
