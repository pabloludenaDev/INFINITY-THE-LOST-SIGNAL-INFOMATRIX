# Save Migration Plan

**Status:** Approved and implemented with fixture-based tests. No browser user's save was inspected or modified.  
**Existing key:** `infinity-lost-signal-v1`
**New key:** `infinity-lost-signal-v2`
**Reset marker:** `infinity-lost-signal-v2-reset-marker`

## Existing save schema

The current implementation stores one JSON object in browser `localStorage`. It has no explicit schema-version field, save timestamp, or migration marker.

| Field | Current shape / meaning |
|---|---|
| `language` | `"es"` or `"en"`; defaults to Spanish |
| `muted` | Boolean |
| `volume` | Number, clamped to 0–1 on load |
| `reducedMotion` | Boolean |
| `completed` | Array of zero-based mission indices (0–6) |
| `best` | Object keyed by zero-based mission index; highest star rating |
| `diary` | Array of mission indices, serialized as strings, for diary entries found |
| `achievements` | Array of achievement IDs (`first`, `engineer`, `safety`, `curious`, `explorer`, `perfect`, `story`) |
| `investigated` | Array of `"missionIndex:objectIndex"` strings |
| `checkpoint` | `null` or `{ mission: number, stage: number }`, both zero-based |

Mission indices currently correspond to:

| Index | Stable mission ID |
|---:|---|
| 0 | `the-dream` |
| 1 | `infinity-i-gen` |
| 2 | `the-accident` |
| 3 | `a-new-hope` |
| 4 | `eureka` |
| 5 | `unexpected-signal` |
| 6 | `beyond-the-planets` |

Puzzle stage index is local to the mission. Exploration object identity is based on array order, not a durable content ID. Temporary route points, reactor settings, error count, and dialogue state are not persisted.

## Version 2 schema

Use a new key: `infinity-lost-signal-v2`. Keep the old v1 key intact as a rollback source.

```json
{
  "schemaVersion": 2,
  "savedAt": "ISO-8601 timestamp",
  "settings": {
    "language": "es",
    "muted": false,
    "volume": 0.3,
    "reducedMotion": false
  },
  "progress": {
    "completedMissionIds": [],
    "bestRatingsByMissionId": {},
    "checkpoint": {
      "nodeId": "the-dream",
      "stageId": null
    },
    "journalEntryIds": [],
    "evidenceIds": [],
    "achievementIds": []
  }
}
```

All mission, stage, journal, evidence, and achievement IDs use stable strings. The implementation validates required fields, types, allow-listed identifiers, rating bounds, settings, and timestamps before use. It does not persist transient input, audio handles, or Phaser objects.

## Implemented migration and recovery behavior

1. On startup, validate v2 if present. If it is valid, use it; do not consult v1 to overwrite newer progress.
2. If v2 is absent, check the reset marker. If present, start fresh rather than reimporting retained v1. Otherwise, parse and validate v1 without mutating its stored string.
3. Map `completed` and numeric `best` keys through the mission-index table above. Map diary mission indices to stable mission journal-entry IDs.
4. Preserve known achievement IDs after validating against the current achievement catalogue; ignore unknown achievement IDs.
5. Convert each investigated `"missionIndex:objectIndex"` into a legacy evidence ID such as `legacy:<mission-id>:object-<index>`. Keep a migration lookup so the archive can still render the original bilingual discovery even if content is reorganized. Do not let legacy IDs satisfy new mission puzzle gates.
6. Preserve language, mute, volume, and reduced-motion preferences after validation.
7. Preserve the current incomplete mission as the v2 checkpoint. Because puzzle mechanics and stage structure are expected to change, restart that mission at its beginning rather than pretending an old stage number identifies a compatible new puzzle. Completed missions and their best ratings remain intact.
8. Write v2 only after the migrated object validates. Keep the v1 key untouched. If v2 write fails, report the failure and continue offering the existing v1 save; do not report migration success.
9. Invalid/corrupt v1 data remains untouched. The UI reports the error and offers a fresh start that requires explicit confirmation.
10. Migration is idempotent. Tests use in-memory fixtures for empty, partial, complete, invalid-type, out-of-range, and corrupted v1 records; no real browser save is used by the tests.

## Reset and rollback

- “New Game” requires explicit confirmation before replacing progress.
- A confirmed reset removes only the v2 key, writes a fresh v2 record, and never deletes or changes v1. The reset-marker key records that the user chose a fresh start; if v2 is later absent, the old v1 progress is not silently reimported.
- `SaveManager.restoreLegacySave({ confirmed: true })` provides an explicit, confirmed support path to restore from the retained v1 record. It removes v2 and the reset marker only; the v1 value remains unchanged.
- Never run migration against a real save during development tests; use browser profiles or injected test storage.

## Verification completed

Node tests verify that migration does not mutate v1, valid progress/settings are preserved, corrupt saves fail visibly to the caller, v2 wins over v1, invalid v2 does not fall back, incomplete missions restart at their beginning, confirmed resets remove only v2 while preserving v1, and restoration from v1 requires confirmation. Continue is wired to the stable checkpoint scene; mission progression itself remains a placeholder and is not implemented in this stage.
