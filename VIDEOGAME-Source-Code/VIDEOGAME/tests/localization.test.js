import test from "node:test";
import assert from "node:assert/strict";
import { Localization } from "../src/core/localization/Localization.js";
import { MISSION_SCENES } from "../src/game/missionCatalog.js";

test("all supported locales contain mission, hotspot, puzzle, and story text", () => {
  for (const language of ["es", "en", "pt"]) {
    const localization = new Localization(language);
    for (const key of [
      "title", "instructions", "shoot", "briefing", "start", "playerTeam", "cpuTeam",
      "score", "lives", "wave", "pause", "victory", "victoryText", "defeat",
      "defeatText", "replay", "menu"
    ]) {
      assert.ok(localization.t(`dreamEaters.${key}`));
    }
    for (const story of ["prologue", "epilogue"]) {
      const pages = localization.t(`gameplay.${story}.pages`);
      assert.ok(pages.length >= 2);
      assert.ok(pages.every((page) => page.title && page.body));
    }
    for (const mission of MISSION_SCENES) {
      for (const field of ["title", "location", "intro", "objective", "hints", "outro"]) {
        assert.ok(localization.missionText(mission.id, field));
      }
      for (const hotspot of mission.hotspots) {
        for (const field of ["title", "detail"]) {
          assert.ok(localization.t(`gameplay.hotspots.${mission.id}.${hotspot.id}.${field}`));
        }
        if (hotspot.puzzle) {
          const puzzle = localization.t(`gameplay.puzzles.${hotspot.puzzle}`);
          assert.ok(puzzle.title && puzzle.description && puzzle.success);
        }
      }
    }
  }
});
