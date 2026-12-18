export const LEGACY_SAVE_KEY = "infinity-lost-signal-v1";
export const SAVE_KEY = "infinity-lost-signal-v2";
export const RESET_MARKER_KEY = "infinity-lost-signal-v2-reset-marker";

export const MISSION_IDS = Object.freeze([
  "the-dream",
  "infinity-i-gen",
  "the-accident",
  "a-new-hope",
  "eureka",
  "unexpected-signal",
  "beyond-the-planets"
]);

export const LEGACY_STAGE_COUNTS = Object.freeze([2, 2, 2, 2, 3, 2, 3]);
export const ACHIEVEMENT_IDS = Object.freeze([
  "first", "engineer", "safety", "curious", "explorer", "perfect", "story"
]);
export const SCENE_NODE_IDS = Object.freeze([
  "prologue", ...MISSION_IDS, "epilogue"
]);

export class SaveValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "SaveValidationError";
  }
}

export class SaveConfirmationRequiredError extends Error {
  constructor() {
    super("A confirmed fresh start is required.");
    this.name = "SaveConfirmationRequiredError";
  }
}

export function createDefaultSave(savedAt = new Date().toISOString(), settings = {}) {
  return {
    schemaVersion: 2,
    savedAt,
    settings: {
      language: settings.language ?? "es",
      muted: settings.muted ?? false,
      volume: settings.volume ?? 0.3,
      reducedMotion: settings.reducedMotion ?? false
    },
    progress: {
      completedMissionIds: [],
      bestRatingsByMissionId: {},
      checkpoint: { nodeId: "prologue", stageId: null },
      journalEntryIds: [],
      evidenceIds: [],
      achievementIds: []
    }
  };
}

function assert(condition, message) {
  if (!condition) throw new SaveValidationError(message);
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function uniqueStrings(value, field, validateItem) {
  assert(Array.isArray(value), `${field} must be an array.`);
  assert(value.every((item) => typeof item === "string" && validateItem(item)), `${field} contains an invalid identifier.`);
  return [...new Set(value)];
}

function validateSettings(settings) {
  assert(isRecord(settings), "settings must be an object.");
  assert(["es", "en", "pt"].includes(settings.language), "settings.language is not supported.");
  assert(typeof settings.muted === "boolean", "settings.muted must be boolean.");
  assert(typeof settings.reducedMotion === "boolean", "settings.reducedMotion must be boolean.");
  assert(Number.isFinite(settings.volume) && settings.volume >= 0 && settings.volume <= 1, "settings.volume must be between 0 and 1.");
}

export function validateV2Save(value) {
  assert(isRecord(value), "Save must be an object.");
  assert(value.schemaVersion === 2, "Unsupported save schema version.");
  assert(typeof value.savedAt === "string" && Number.isFinite(Date.parse(value.savedAt)), "savedAt must be a valid timestamp.");
  assert(isRecord(value.settings), "settings must be an object.");
  validateSettings(value.settings);
  assert(isRecord(value.progress), "progress must be an object.");

  const progress = value.progress;
  const completedMissionIds = uniqueStrings(
    progress.completedMissionIds,
    "progress.completedMissionIds",
    (id) => MISSION_IDS.includes(id)
  );
  assert(isRecord(progress.bestRatingsByMissionId), "progress.bestRatingsByMissionId must be an object.");
  const bestRatingsByMissionId = {};
  for (const [missionId, rating] of Object.entries(progress.bestRatingsByMissionId)) {
    assert(MISSION_IDS.includes(missionId), `Unknown mission rating: ${missionId}.`);
    assert(Number.isInteger(rating) && rating >= 1 && rating <= 3, `Invalid rating for ${missionId}.`);
    bestRatingsByMissionId[missionId] = rating;
  }

  const checkpoint = progress.checkpoint;
  assert(isRecord(checkpoint), "progress.checkpoint must be an object.");
  assert(SCENE_NODE_IDS.includes(checkpoint.nodeId), "progress.checkpoint.nodeId is not recognized.");
  assert(checkpoint.stageId === null || (
    typeof checkpoint.stageId === "string" && /^[a-z0-9][a-z0-9-]{0,63}$/.test(checkpoint.stageId)
  ), "progress.checkpoint.stageId is invalid.");

  const journalEntryIds = uniqueStrings(
    progress.journalEntryIds,
    "progress.journalEntryIds",
    (id) => /^legacy-journal:[a-z0-9-]+$/.test(id) || /^[a-z0-9][a-z0-9-]{0,95}$/.test(id)
  );
  const evidenceIds = uniqueStrings(
    progress.evidenceIds,
    "progress.evidenceIds",
    (id) => /^legacy-evidence:[a-z0-9-]+:object-\d+$/.test(id) || /^[a-z0-9][a-z0-9:-]{0,95}$/.test(id)
  );
  const achievementIds = uniqueStrings(
    progress.achievementIds,
    "progress.achievementIds",
    (id) => ACHIEVEMENT_IDS.includes(id)
  );

  return {
    schemaVersion: 2,
    savedAt: new Date(value.savedAt).toISOString(),
    settings: { ...value.settings },
    progress: {
      completedMissionIds,
      bestRatingsByMissionId,
      checkpoint: { ...checkpoint },
      journalEntryIds,
      evidenceIds,
      achievementIds
    }
  };
}

function validateLegacySettings(legacy) {
  const settings = { language: "es", muted: false, volume: 0.3, reducedMotion: false };
  if ("language" in legacy) {
    assert(["es", "en"].includes(legacy.language), "v1 language is invalid.");
    settings.language = legacy.language;
  }
  for (const key of ["muted", "reducedMotion"]) {
    if (key in legacy) {
      assert(typeof legacy[key] === "boolean", `v1 ${key} must be boolean.`);
      settings[key] = legacy[key];
    }
  }
  if ("volume" in legacy) {
    assert(Number.isFinite(legacy.volume) && legacy.volume >= 0 && legacy.volume <= 1, "v1 volume must be between 0 and 1.");
    settings.volume = legacy.volume;
  }
  return settings;
}

function validateLegacyMissionArray(value, field) {
  assert(Array.isArray(value), `v1 ${field} must be an array.`);
  assert(value.every((index) => Number.isInteger(index) && index >= 0 && index < MISSION_IDS.length), `v1 ${field} contains an out-of-range mission.`);
  return [...new Set(value)];
}

export function migrateV1Save(value, savedAt = new Date().toISOString()) {
  assert(isRecord(value), "v1 save must be an object.");
  const settings = validateLegacySettings(value);
  const completed = "completed" in value ? validateLegacyMissionArray(value.completed, "completed") : [];

  const ratings = {};
  if ("best" in value) {
    assert(isRecord(value.best), "v1 best must be an object.");
    for (const [indexText, rating] of Object.entries(value.best)) {
      const index = Number(indexText);
      assert(/^(0|[1-6])$/.test(indexText), `v1 best contains an invalid mission index: ${indexText}.`);
      assert(Number.isInteger(rating) && rating >= 1 && rating <= 3, `v1 best rating for ${indexText} is invalid.`);
      ratings[MISSION_IDS[index]] = rating;
    }
  }

  const journalEntryIds = [];
  if ("diary" in value) {
    assert(Array.isArray(value.diary), "v1 diary must be an array.");
    for (const entry of value.diary) {
      assert(typeof entry === "string" && /^(0|[1-6])$/.test(entry), "v1 diary contains an invalid mission index.");
      journalEntryIds.push(`legacy-journal:${MISSION_IDS[Number(entry)]}`);
    }
  }

  const evidenceIds = [];
  if ("investigated" in value) {
    assert(Array.isArray(value.investigated), "v1 investigated must be an array.");
    for (const entry of value.investigated) {
      assert(typeof entry === "string" && /^(0|[1-6]):\d+$/.test(entry), "v1 investigated contains an invalid evidence key.");
      const [missionIndex, objectIndex] = entry.split(":").map(Number);
      evidenceIds.push(`legacy-evidence:${MISSION_IDS[missionIndex]}:object-${objectIndex}`);
    }
  }

  let achievementIds = [];
  if ("achievements" in value) {
    assert(Array.isArray(value.achievements), "v1 achievements must be an array.");
    achievementIds = [...new Set(value.achievements.filter((id) => ACHIEVEMENT_IDS.includes(id)))];
  }

  let checkpointNode = "prologue";
  if ("checkpoint" in value && value.checkpoint !== null) {
    const checkpoint = value.checkpoint;
    assert(isRecord(checkpoint), "v1 checkpoint must be an object or null.");
    assert(Number.isInteger(checkpoint.mission) && checkpoint.mission >= 0 && checkpoint.mission < MISSION_IDS.length, "v1 checkpoint mission is out of range.");
    assert(Number.isInteger(checkpoint.stage) && checkpoint.stage >= 0 && checkpoint.stage < LEGACY_STAGE_COUNTS[checkpoint.mission], "v1 checkpoint stage is out of range.");
    if (!completed.includes(checkpoint.mission)) checkpointNode = MISSION_IDS[checkpoint.mission];
  }

  if (checkpointNode === "prologue") {
    const nextMission = MISSION_IDS.findIndex((_, index) => !completed.includes(index));
    if (nextMission !== -1 && completed.length > 0) checkpointNode = MISSION_IDS[nextMission];
    else if (completed.length === MISSION_IDS.length) checkpointNode = "epilogue";
  }

  const migrated = createDefaultSave(savedAt, settings);
  migrated.progress = {
    completedMissionIds: completed.map((index) => MISSION_IDS[index]),
    bestRatingsByMissionId: ratings,
    checkpoint: { nodeId: checkpointNode, stageId: null },
    journalEntryIds: [...new Set(journalEntryIds)],
    evidenceIds: [...new Set(evidenceIds)],
    achievementIds
  };
  return validateV2Save(migrated);
}
