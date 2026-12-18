export const AUDIO_CATEGORIES = Object.freeze([
  "music", "ambience", "dialogue", "worldEffect", "uiEffect"
]);

export class AudioManager {
  constructor(settings = {}) {
    this.settings = {
      muted: settings.muted ?? false,
      volume: settings.volume ?? 0.3
    };
    this.scene = null;
    this.unlocked = false;
    this.sceneMusicKey = null;
    this.musicSound = null;
    this.pendingMusic = null;
    this.sounds = new Map();
  }

  enterScene(scene) {
    for (const [sound] of this.sounds) {
      if (sound === this.musicSound) continue;
      sound.stop();
      sound.destroy();
      this.sounds.delete(sound);
    }
    this.scene = scene;
  }

  setSettings(settings) {
    if (typeof settings.muted !== "boolean") throw new TypeError("muted must be boolean.");
    if (!Number.isFinite(settings.volume) || settings.volume < 0 || settings.volume > 1) {
      throw new RangeError("volume must be between 0 and 1.");
    }
    this.settings = { muted: settings.muted, volume: settings.volume };
    for (const [sound, metadata] of this.sounds) {
      sound.setMute(this.settings.muted);
      sound.setVolume(this.settings.muted ? 0 : this.settings.volume * metadata.volume);
    }
    if (!this.settings.muted) this.#startPendingMusic();
  }

  activateFromGesture() {
    this.unlocked = true;
    const sound = this.scene?.sound;
    if (sound?.locked && typeof sound.unlock === "function") sound.unlock();
    this.#startPendingMusic();
  }

  play(category, key, config = {}) {
    if (!AUDIO_CATEGORIES.includes(category)) throw new RangeError(`Unknown audio category: ${category}`);
    if (!this.scene) throw new Error("AudioManager has no active scene.");
    if (!this.scene.cache.audio.exists(key)) throw new Error(`Audio asset "${key}" is not loaded.`);
    const categoryVolume = config.categoryVolume ?? 1;
    if (!Number.isFinite(categoryVolume) || categoryVolume < 0 || categoryVolume > 1) {
      throw new RangeError("categoryVolume must be between 0 and 1.");
    }
    if (!this.unlocked || this.settings.muted || this.settings.volume === 0) return null;
    const relativeVolume = categoryVolume * (config.volume ?? 1);
    const options = {
      ...config,
      volume: this.settings.volume * relativeVolume,
      mute: this.settings.muted
    };
    delete options.categoryVolume;
    const sound = this.scene.sound.add(key, options);
    const metadata = { volume: relativeVolume };
    this.sounds.set(sound, metadata);
    sound.once("complete", () => {
      this.sounds.delete(sound);
      if (this.musicSound === sound) this.musicSound = null;
      sound.destroy();
    });
    sound.play();
    return sound;
  }

  playMusic(key, config = {}) {
    if (!this.scene) throw new Error("AudioManager has no active scene.");
    if (this.sceneMusicKey === key) return this.musicSound;
    if (this.musicSound) {
      this.musicSound.stop();
      this.musicSound.destroy();
      this.sounds.delete(this.musicSound);
      this.musicSound = null;
    }
    this.sceneMusicKey = key;
    this.pendingMusic = { key, config };
    return this.#startPendingMusic();
  }

  #startPendingMusic() {
    if (!this.pendingMusic || !this.scene || !this.unlocked || this.settings.muted || this.musicSound) return null;
    const { key, config } = this.pendingMusic;
    const sound = this.play("music", key, { loop: true, ...config });
    if (sound) {
      this.musicSound = sound;
      this.pendingMusic = null;
    }
    return sound;
  }
}
