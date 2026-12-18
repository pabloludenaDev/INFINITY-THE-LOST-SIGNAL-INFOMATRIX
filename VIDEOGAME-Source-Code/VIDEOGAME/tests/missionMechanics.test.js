import test from "node:test";
import assert from "node:assert/strict";
import { MISSION_IDS } from "../src/core/save/saveSchema.js";
import {
  applyMissionAction,
  createMissionState,
  isMissionComplete,
  recordDiscovery
} from "../src/game/MissionMechanics.js";

function sequence(missionId, puzzleId, ids, state = createMissionState(), type = "sequence") {
  let current = state;
  for (const actionId of ids) {
    const result = applyMissionAction(missionId, current, { type, puzzleId, actionId });
    current = result.state;
  }
  return current;
}

test("trajectory planning requires ordered correction points", () => {
  const missionId = MISSION_IDS[0];
  const initial = createMissionState();
  const wrong = applyMissionAction(missionId, initial, {
    type: "sequence",
    puzzleId: "trajectory",
    actionId: "mars"
  });
  assert.equal(wrong.result, "incorrect");
  assert.equal(wrong.state.mistakes, 1);
  const solved = sequence(missionId, "trajectory", ["earth", "orbit", "transfer", "mars"], wrong.state);
  assert.equal(solved.completedPuzzles.includes("trajectory"), true);
});

test("engine assembly places each component in its matching flow slot", () => {
  const missionId = MISSION_IDS[1];
  let state = createMissionState();
  const misplaced = applyMissionAction(missionId, state, {
    type: "place-component",
    puzzleId: "assembly",
    componentId: "nozzle",
    slotIndex: 0
  });
  assert.equal(misplaced.result, "incorrect");
  state = misplaced.state;
  for (const [slotIndex, componentId] of ["fuel", "oxidizer", "chamber", "nozzle"].entries()) {
    state = applyMissionAction(missionId, state, {
      type: "place-component",
      puzzleId: "assembly",
      componentId,
      slotIndex
    }).state;
  }
  assert.equal(isMissionComplete(missionId, state), true);
});

test("reactor model needs a stable balance and clamps controls", () => {
  const missionId = MISSION_IDS[4];
  let state = createMissionState();
  state = applyMissionAction(missionId, state, {
    type: "adjust", puzzleId: "reactor", parameter: "confinement", delta: -1
  }).state;
  assert.equal(state.tuning.confinement, 0);
  for (const [parameter, target] of Object.entries({
    confinement: 2,
    cooling: 3,
    shielding: 3,
    propellant: 2
  })) {
    for (let index = 0; index < target; index += 1) {
      state = applyMissionAction(missionId, state, {
        type: "adjust", puzzleId: "reactor", parameter, delta: 1
      }).state;
    }
  }
  const result = applyMissionAction(missionId, state, { type: "verify", puzzleId: "reactor" });
  assert.equal(result.result, "complete");
  assert.equal(isMissionComplete(missionId, result.state), true);
});

test("triangulation accepts the uncertainty region rather than a single exact point", () => {
  const missionId = MISSION_IDS[5];
  const initial = createMissionState();
  const outside = applyMissionAction(missionId, initial, {
    type: "select-cell", puzzleId: "triangulation", cell: { x: 0, y: 0 }
  });
  assert.equal(outside.result, "outside-region");
  const inside = applyMissionAction(missionId, outside.state, {
    type: "select-cell", puzzleId: "triangulation", cell: { x: 3, y: 1 }
  });
  assert.equal(inside.result, "complete");
  const ready = sequence(missionId, "flight-plan", [
    "verify-coordinates", "check-communications", "check-life-support"
  ], inside.state);
  assert.equal(isMissionComplete(missionId, ready), true);
});

test("Mars rescue requires gear, both physical clues, and the careful hatch protocol", () => {
  const missionId = MISSION_IDS[6];
  let state = sequence(missionId, "suit-check", ["pressure-suit", "radio", "rover-power"]);
  state = recordDiscovery(state, "tracks");
  state = recordDiscovery(state, "beacon");
  assert.equal(isMissionComplete(missionId, state), false);
  state = sequence(missionId, "hatch", ["call-john", "check-pressure", "open-hatch"], state);
  assert.equal(isMissionComplete(missionId, state), true);
});
