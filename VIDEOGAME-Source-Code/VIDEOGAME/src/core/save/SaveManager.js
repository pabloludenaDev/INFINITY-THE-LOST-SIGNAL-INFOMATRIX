import {
  LEGACY_SAVE_KEY,
  MISSION_IDS,
  RESET_MARKER_KEY,
  SAVE_KEY,
  SaveConfirmationRequiredError,
  SaveValidationError,
  createDefaultSave,
  migrateV1Save,
  validateV2Save
} from "./saveSchema.js";

export class SaveManager {
  constructor(storage, clock = () => new Date()) {
    if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
      throw new TypeError("SaveManager requires a Storage-compatible object.");
    }
    this.storage = storage;
    this.clock = clock;
    this.current = null;
  }

  load() {
    const currentRaw = this.#read(SAVE_KEY);
    if (currentRaw !== null) {
      const save = validateV2Save(this.#parse(currentRaw, SAVE_KEY));
      this.current = save;
      return { save, migrated: false };
    }

    const resetMarker = this.#read(RESET_MARKER_KEY);
    if (resetMarker !== null) {
      if (resetMarker !== "v2-reset") throw new SaveValidationError("The save reset marker is invalid.");
      const save = createDefaultSave(this.clock().toISOString());
      this.current = save;
      return { save, migrated: false };
    }

    const legacyRaw = this.#read(LEGACY_SAVE_KEY);
    if (legacyRaw === null) {
      const save = createDefaultSave(this.clock().toISOString());
      this.current = save;
      return { save, migrated: false };
    }

    const migrated = migrateV1Save(this.#parse(legacyRaw, LEGACY_SAVE_KEY), this.clock().toISOString());
    this.#write(migrated);
    this.current = migrated;
    return { save: migrated, migrated: true };
  }

  hasSavedData() {
    return this.#read(SAVE_KEY) !== null || this.#read(LEGACY_SAVE_KEY) !== null;
  }

  updateSettings(patch) {
    const current = this.current ?? this.load().save;
    const save = validateV2Save({
      ...current,
      savedAt: this.clock().toISOString(),
      settings: { ...current.settings, ...patch }
    });
    this.#write(save);
    this.current = save;
    return save;
  }

  setCheckpoint(nodeId) {
    const current = this.current ?? this.load().save;
    const save = validateV2Save({
      ...current,
      savedAt: this.clock().toISOString(),
      progress: {
        ...current.progress,
        checkpoint: { nodeId, stageId: null }
      }
    });
    this.#write(save);
    this.current = save;
    return save;
  }

  recordEvidence(evidenceId) {
    const current = this.current ?? this.load().save;
    const save = validateV2Save({
      ...current,
      savedAt: this.clock().toISOString(),
      progress: {
        ...current.progress,
        evidenceIds: [...new Set([...current.progress.evidenceIds, evidenceId])]
      }
    });
    this.#write(save);
    this.current = save;
    return save;
  }

  addAchievement(achievementId) {
    const current = this.current ?? this.load().save;
    const save = validateV2Save({
      ...current,
      savedAt: this.clock().toISOString(),
      progress: {
        ...current.progress,
        achievementIds: [...new Set([...current.progress.achievementIds, achievementId])]
      }
    });
    this.#write(save);
    this.current = save;
    return save;
  }

  completeMission(missionId, rating) {
    const current = this.current ?? this.load().save;
    const missionIndex = MISSION_IDS.indexOf(missionId);
    if (missionIndex < 0) throw new RangeError(`Unknown mission "${missionId}".`);
    const completedMissionIds = [...new Set([...current.progress.completedMissionIds, missionId])];
    const previousRating = current.progress.bestRatingsByMissionId[missionId] ?? 0;
    const bestRatingsByMissionId = {
      ...current.progress.bestRatingsByMissionId,
      [missionId]: Math.max(previousRating, rating)
    };
    const nextNodeId = missionIndex === MISSION_IDS.length - 1
      ? "epilogue"
      : MISSION_IDS[missionIndex + 1];
    const save = validateV2Save({
      ...current,
      savedAt: this.clock().toISOString(),
      progress: {
        ...current.progress,
        completedMissionIds,
        bestRatingsByMissionId,
        checkpoint: { nodeId: nextNodeId, stageId: null }
      }
    });
    this.#write(save);
    this.current = save;
    return save;
  }

  startNewGame({ confirmed } = {}) {
    if (confirmed !== true) throw new SaveConfirmationRequiredError();
    const settings = this.current?.settings ?? { language: "es", muted: false, volume: 0.3, reducedMotion: false };
    const save = createDefaultSave(this.clock().toISOString(), settings);
    if (this.#read(LEGACY_SAVE_KEY) !== null) {
      try {
        this.storage.setItem(RESET_MARKER_KEY, "v2-reset");
      } catch (error) {
        throw new Error("Unable to record the confirmed reset.", { cause: error });
      }
    }
    try {
      this.storage.removeItem(SAVE_KEY);
    } catch (error) {
      throw new Error("Unable to reset the active v2 save.", { cause: error });
    }
    this.#write(save);
    this.current = save;
    return save;
  }

  restoreLegacySave({ confirmed } = {}) {
    if (confirmed !== true) throw new SaveConfirmationRequiredError();
    try {
      this.storage.removeItem(SAVE_KEY);
      this.storage.removeItem(RESET_MARKER_KEY);
    } catch (error) {
      throw new Error("Unable to prepare the retained v1 save for restoration.", { cause: error });
    }
    this.current = null;
    return this.load();
  }

  #read(key) {
    try {
      return this.storage.getItem(key);
    } catch (error) {
      throw new Error(`Unable to read ${key} from browser storage.`, { cause: error });
    }
  }

  #write(save) {
    const validated = validateV2Save(save);
    try {
      this.storage.setItem(SAVE_KEY, JSON.stringify(validated));
    } catch (error) {
      throw new Error("Unable to save progress to browser storage.", { cause: error });
    }
  }

  #parse(raw, key) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw new SaveValidationError(`${key} contains corrupted JSON.`);
    }
  }
}
