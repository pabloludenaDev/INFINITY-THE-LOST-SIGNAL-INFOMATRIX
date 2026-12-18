import test from "node:test";
import assert from "node:assert/strict";
import { SaveManager } from "../src/core/save/SaveManager.js";
import {
  ACHIEVEMENT_IDS,
  LEGACY_SAVE_KEY,
  MISSION_IDS,
  RESET_MARKER_KEY,
  SAVE_KEY,
  SaveConfirmationRequiredError,
  SaveValidationError,
  createDefaultSave,
  migrateV1Save
} from "../src/core/save/saveSchema.js";

class MemoryStorage {
  constructor(entries = {}) {
    this.values = new Map(Object.entries(entries));
    this.removedKeys = [];
  }

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.values.set(key, String(value));
  }

  removeItem(key) {
    this.removedKeys.push(key);
    this.values.delete(key);
  }
}

const fixedClock = () => new Date("2026-01-02T03:04:05.000Z");
const manager = (storage) => new SaveManager(storage, fixedClock);

test("empty v1 storage starts from defaults without writing a save", () => {
  const storage = new MemoryStorage();
  const result = manager(storage).load();
  assert.equal(result.migrated, false);
  assert.equal(result.save.schemaVersion, 2);
  assert.equal(result.save.settings.language, "es");
  assert.equal(storage.getItem(SAVE_KEY), null);
});

test("partial legacy records preserve supported settings and default absent progress", () => {
  const original = JSON.stringify({ language: "en", volume: 0.7, muted: true });
  const storage = new MemoryStorage({ [LEGACY_SAVE_KEY]: original });
  const result = manager(storage).load();
  assert.equal(result.migrated, true);
  assert.equal(result.save.settings.language, "en");
  assert.equal(result.save.settings.volume, 0.7);
  assert.equal(result.save.settings.muted, true);
  assert.deepEqual(result.save.progress.completedMissionIds, []);
  assert.equal(result.save.progress.checkpoint.nodeId, "prologue");
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), original);
});

test("complete migration maps missions, ratings, achievements and read-only legacy evidence", () => {
  const original = JSON.stringify({
    language: "es",
    muted: false,
    volume: 0.4,
    reducedMotion: true,
    completed: [0, 1, 2, 3, 4, 5, 6],
    best: { 0: 3, 4: 2, 6: 3 },
    diary: ["0", "6"],
    achievements: [...ACHIEVEMENT_IDS, "unknown-achievement"],
    investigated: ["0:2", "6:4"],
    checkpoint: null
  });
  const storage = new MemoryStorage({ [LEGACY_SAVE_KEY]: original });
  const saves = manager(storage);
  const first = saves.load();
  const second = saves.load();
  assert.deepEqual(first.save.progress.completedMissionIds, MISSION_IDS);
  assert.deepEqual(first.save.progress.bestRatingsByMissionId, {
    "the-dream": 3,
    eureka: 2,
    "beyond-the-planets": 3
  });
  assert.equal(first.save.progress.checkpoint.nodeId, "epilogue");
  assert.deepEqual(first.save.progress.journalEntryIds, [
    "legacy-journal:the-dream", "legacy-journal:beyond-the-planets"
  ]);
  assert.deepEqual(first.save.progress.evidenceIds, [
    "legacy-evidence:the-dream:object-2",
    "legacy-evidence:beyond-the-planets:object-4"
  ]);
  assert.deepEqual(first.save.progress.achievementIds, ACHIEVEMENT_IDS);
  assert.deepEqual(second.save, first.save);
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), original);
});

test("incomplete legacy mission restarts at its beginning with stable identifiers", () => {
  const migrated = migrateV1Save({
    completed: [0],
    checkpoint: { mission: 1, stage: 1 }
  }, fixedClock().toISOString());
  assert.equal(migrated.progress.checkpoint.nodeId, "infinity-i-gen");
  assert.equal(migrated.progress.checkpoint.stageId, null);
});

test("invalid types, out-of-range values and corrupted JSON are reported", () => {
  assert.throws(() => migrateV1Save({ completed: "0" }), SaveValidationError);
  assert.throws(() => migrateV1Save({ completed: [7] }), SaveValidationError);
  assert.throws(() => migrateV1Save({ volume: 1.1 }), SaveValidationError);
  assert.throws(() => migrateV1Save({ checkpoint: { mission: 0, stage: 2 } }), SaveValidationError);

  const storage = new MemoryStorage({ [LEGACY_SAVE_KEY]: "{broken json" });
  assert.throws(() => manager(storage).load(), /corrupted JSON/);
  assert.equal(storage.getItem(SAVE_KEY), null);
});

test("valid v2 wins over v1 and an invalid v2 does not silently fall back", () => {
  const v2 = createDefaultSave(fixedClock().toISOString());
  v2.settings.language = "pt";
  const storage = new MemoryStorage({
    [SAVE_KEY]: JSON.stringify(v2),
    [LEGACY_SAVE_KEY]: JSON.stringify({ language: "en" })
  });
  assert.equal(manager(storage).load().save.settings.language, "pt");

  storage.setItem(SAVE_KEY, JSON.stringify({ schemaVersion: 999 }));
  assert.throws(() => manager(storage).load(), SaveValidationError);
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), JSON.stringify({ language: "en" }));
});

test("fresh start requires confirmation, clears only v2, and keeps v1 available", () => {
  const legacy = JSON.stringify({ language: "en", completed: [0] });
  const storage = new MemoryStorage({ [LEGACY_SAVE_KEY]: legacy });
  const saves = manager(storage);
  saves.load();
  assert.throws(() => saves.startNewGame(), SaveConfirmationRequiredError);
  const fresh = saves.startNewGame({ confirmed: true });
  assert.deepEqual(fresh.progress.completedMissionIds, []);
  assert.equal(fresh.settings.language, "en");
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), legacy);
  assert.equal(storage.getItem(RESET_MARKER_KEY), "v2-reset");
  assert.deepEqual(storage.removedKeys, [SAVE_KEY]);
});

test("a confirmed reset marker prevents an absent v2 save from reimporting v1", () => {
  const legacy = JSON.stringify({ completed: [0] });
  const storage = new MemoryStorage({
    [LEGACY_SAVE_KEY]: legacy,
    [RESET_MARKER_KEY]: "v2-reset"
  });
  const result = manager(storage).load();
  assert.equal(result.migrated, false);
  assert.deepEqual(result.save.progress.completedMissionIds, []);
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), legacy);
});

test("restoring v1 requires confirmation and leaves the retained legacy value unchanged", () => {
  const legacy = JSON.stringify({ completed: [0] });
  const storage = new MemoryStorage({
    [LEGACY_SAVE_KEY]: legacy,
    [SAVE_KEY]: JSON.stringify(createDefaultSave(fixedClock().toISOString())),
    [RESET_MARKER_KEY]: "v2-reset"
  });
  const saves = manager(storage);
  assert.throws(() => saves.restoreLegacySave(), SaveConfirmationRequiredError);
  const restored = saves.restoreLegacySave({ confirmed: true });
  assert.equal(restored.migrated, true);
  assert.deepEqual(restored.save.progress.completedMissionIds, ["the-dream"]);
  assert.equal(storage.getItem(LEGACY_SAVE_KEY), legacy);
  assert.equal(storage.getItem(RESET_MARKER_KEY), null);
});

test("mission progress saves completion, best rating, and the next stable checkpoint", () => {
  const saves = manager(new MemoryStorage());
  saves.load();
  saves.completeMission(MISSION_IDS[0], 2);
  saves.completeMission(MISSION_IDS[0], 3);
  assert.deepEqual(saves.current.progress.completedMissionIds, [MISSION_IDS[0]]);
  assert.equal(saves.current.progress.bestRatingsByMissionId[MISSION_IDS[0]], 3);
  assert.deepEqual(saves.current.progress.checkpoint, {
    nodeId: MISSION_IDS[1],
    stageId: null
  });
});
