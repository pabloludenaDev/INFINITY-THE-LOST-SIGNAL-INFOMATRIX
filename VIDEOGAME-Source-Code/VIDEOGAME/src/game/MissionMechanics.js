import { MISSION_IDS } from "../core/save/saveSchema.js";

const SEQUENCES = Object.freeze({
  [MISSION_IDS[0]]: {
    trajectory: ["earth", "orbit", "transfer", "mars"],
    capsule: ["power", "life-support", "radio", "navigation"]
  },
  [MISSION_IDS[1]]: {
    assembly: ["fuel", "oxidizer", "chamber", "nozzle"]
  },
  [MISSION_IDS[2]]: {
    protocol: ["life-support", "isolate", "separate", "beacon"]
  },
  [MISSION_IDS[3]]: {
    research: ["reject-unsafe", "review-evidence", "select-fusion"]
  },
  [MISSION_IDS[5]]: {
    "flight-plan": ["verify-coordinates", "check-communications", "check-life-support"]
  },
  [MISSION_IDS[6]]: {
    "suit-check": ["pressure-suit", "radio", "rover-power"],
    hatch: ["call-john", "check-pressure", "open-hatch"]
  }
});

export function createMissionState() {
  return {
    sequences: {},
    placements: {},
    tuning: { confinement: 0, cooling: 0, shielding: 0, propellant: 0 },
    targetCell: null,
    discoveries: [],
    completedPuzzles: [],
    mistakes: 0
  };
}

function isPuzzleComplete(state, puzzleId) {
  return state.completedPuzzles.includes(puzzleId);
}

function withPuzzleComplete(state, puzzleId) {
  return {
    ...state,
    completedPuzzles: [...new Set([...state.completedPuzzles, puzzleId])]
  };
}

function applySequence(state, puzzleId, actionId, sequence) {
  if (isPuzzleComplete(state, puzzleId)) return { state, result: "already-complete" };
  const current = state.sequences[puzzleId] ?? [];
  const expected = sequence[current.length];
  if (actionId !== expected) {
    return {
      state: { ...state, mistakes: state.mistakes + 1 },
      result: "incorrect"
    };
  }
  const next = [...current, actionId];
  const updated = { ...state, sequences: { ...state.sequences, [puzzleId]: next } };
  if (next.length === sequence.length) {
    return { state: withPuzzleComplete(updated, puzzleId), result: "complete" };
  }
  return { state: updated, result: "correct" };
}

export function applyMissionAction(missionId, state, action) {
  const sequence = SEQUENCES[missionId]?.[action.puzzleId];
  if (action.type === "sequence" && sequence) {
    return applySequence(state, action.puzzleId, action.actionId, sequence);
  }

  if (missionId === MISSION_IDS[1] && action.type === "place-component" && action.puzzleId === "assembly") {
    const expected = SEQUENCES[missionId].assembly[action.slotIndex];
    if (!expected || Object.hasOwn(state.placements.assembly ?? {}, action.slotIndex)
      || action.componentId !== expected) {
      return { state: { ...state, mistakes: state.mistakes + 1 }, result: "incorrect" };
    }
    const placements = { ...state.placements.assembly, [action.slotIndex]: action.componentId };
    const updated = { ...state, placements: { ...state.placements, assembly: placements } };
    if (Object.keys(placements).length === SEQUENCES[missionId].assembly.length) {
      return { state: withPuzzleComplete(updated, "assembly"), result: "complete" };
    }
    return { state: updated, result: "correct" };
  }

  if (missionId === MISSION_IDS[3] && action.type === "decision" && action.puzzleId === "research") {
    const expected = ["reject-unsafe", "review-evidence", "select-fusion"];
    const current = state.sequences.research ?? [];
    if (action.actionId !== expected[current.length]) {
      return { state: { ...state, mistakes: state.mistakes + 1 }, result: "incorrect" };
    }
    const next = [...current, action.actionId];
    const updated = { ...state, sequences: { ...state.sequences, research: next } };
    if (next.length === expected.length) {
      return { state: withPuzzleComplete(updated, "research"), result: "complete" };
    }
    return { state: updated, result: "correct" };
  }

  if (missionId === MISSION_IDS[4] && action.type === "adjust"
    && Object.hasOwn(state.tuning, action.parameter)
    && [-1, 1].includes(action.delta)) {
    const current = state.tuning[action.parameter];
    const next = Math.max(0, Math.min(4, current + Math.sign(action.delta)));
    return {
      state: { ...state, tuning: { ...state.tuning, [action.parameter]: next } },
      result: "adjusted"
    };
  }

  if (missionId === MISSION_IDS[4] && action.type === "verify" && action.puzzleId === "reactor") {
    const balanced = state.tuning.confinement === 2
      && state.tuning.cooling === 3
      && state.tuning.shielding === 3
      && state.tuning.propellant === 2;
    if (!balanced) {
      return { state: { ...state, mistakes: state.mistakes + 1 }, result: "unstable" };
    }
    return { state: withPuzzleComplete(state, "reactor"), result: "complete" };
  }

  if (missionId === MISSION_IDS[5] && action.type === "select-cell" && action.puzzleId === "triangulation") {
    if (!action.cell || typeof action.cell !== "object") return { state, result: "invalid" };
    const { x, y } = action.cell;
    const valid = Number.isInteger(x) && x >= 0 && x < 5
      && Number.isInteger(y) && y >= 0 && y < 4;
    if (!valid) return { state, result: "invalid" };
    const next = { ...state, targetCell: { x, y } };
    const insideUncertaintyRegion = Math.abs(x - 3) + Math.abs(y - 1) <= 1;
    if (!insideUncertaintyRegion) {
      return { state: { ...next, mistakes: state.mistakes + 1 }, result: "outside-region" };
    }
    return {
      state: withPuzzleComplete(next, "triangulation"),
      result: "complete"
    };
  }

  return { state, result: "unsupported" };
}

export function isMissionComplete(missionId, state) {
  const required = {
    [MISSION_IDS[0]]: ["trajectory", "capsule"],
    [MISSION_IDS[1]]: ["assembly"],
    [MISSION_IDS[2]]: ["protocol"],
    [MISSION_IDS[3]]: ["research"],
    [MISSION_IDS[4]]: ["reactor"],
    [MISSION_IDS[5]]: ["triangulation", "flight-plan"],
    [MISSION_IDS[6]]: ["suit-check", "hatch"]
  }[missionId];
  if (!required) return false;
  if (!required.every((id) => isPuzzleComplete(state, id))) return false;
  if (missionId === MISSION_IDS[6]) {
    return state.discoveries.includes("tracks") && state.discoveries.includes("beacon");
  }
  return true;
}

export function recordDiscovery(state, id) {
  return { ...state, discoveries: [...new Set([...state.discoveries, id])] };
}
