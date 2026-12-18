import { MISSION_IDS } from "../core/save/saveSchema.js";

export const MISSION_SCENES = Object.freeze([
  {
    id: MISSION_IDS[0],
    scene: "Mission1",
    theme: "laboratory",
    hotspots: [
      { id: "notebook", x: 235, y: 380, icon: "▤", evidence: "notebook" },
      { id: "trajectory", x: 610, y: 340, icon: "⌁", puzzle: "trajectory" },
      { id: "capsule", x: 1000, y: 390, icon: "◉", puzzle: "capsule" }
    ]
  },
  {
    id: MISSION_IDS[1],
    scene: "Mission2",
    theme: "hangar",
    hotspots: [
      { id: "fuel", x: 225, y: 390, icon: "H₂", evidence: "fuel" },
      { id: "oxidizer", x: 465, y: 360, icon: "O₂", evidence: "oxidizer" },
      { id: "assembly", x: 740, y: 340, icon: "△", puzzle: "assembly" },
      { id: "nozzle", x: 1020, y: 385, icon: "⇢", evidence: "nozzle" }
    ]
  },
  {
    id: MISSION_IDS[2],
    scene: "Mission3",
    theme: "emergency",
    hotspots: [
      { id: "telemetry", x: 250, y: 360, icon: "⌁", evidence: "telemetry" },
      { id: "protocol", x: 650, y: 330, icon: "⚠", puzzle: "protocol" },
      { id: "radio", x: 1020, y: 390, icon: "◉", evidence: "radio" }
    ]
  },
  {
    id: MISSION_IDS[3],
    scene: "Mission4",
    theme: "laboratory",
    hotspots: [
      { id: "notes", x: 240, y: 385, icon: "▤", evidence: "notes" },
      { id: "research", x: 650, y: 335, icon: "◇", puzzle: "research" },
      { id: "simulation", x: 1030, y: 385, icon: "⌕", evidence: "simulation" }
    ]
  },
  {
    id: MISSION_IDS[4],
    scene: "Mission5",
    theme: "hangar",
    hotspots: [
      { id: "coils", x: 235, y: 380, icon: "◎", evidence: "coils" },
      { id: "reactor", x: 640, y: 330, icon: "✳", puzzle: "reactor" },
      { id: "cooling", x: 1010, y: 380, icon: "❄", evidence: "cooling" }
    ]
  },
  {
    id: MISSION_IDS[5],
    scene: "Mission6",
    theme: "mission-control",
    hotspots: [
      { id: "antenna", x: 235, y: 380, icon: "⌁", evidence: "antenna" },
      { id: "observatory", x: 650, y: 330, icon: "✳", puzzle: "triangulation" },
      { id: "flight-plan", x: 1030, y: 380, icon: "⌖", puzzle: "flight-plan" }
    ]
  },
  {
    id: MISSION_IDS[6],
    scene: "Mission7",
    theme: "mars",
    hotspots: [
      { id: "suit-check", x: 235, y: 370, icon: "◇", puzzle: "suit-check" },
      { id: "tracks", x: 520, y: 330, icon: "⌁", evidence: "tracks" },
      { id: "beacon", x: 790, y: 390, icon: "◉", evidence: "beacon" },
      { id: "capsule-hatch", x: 1080, y: 350, icon: "▣", puzzle: "hatch" }
    ]
  }
]);

export const MISSION_BY_ID = Object.freeze(
  Object.fromEntries(MISSION_SCENES.map((mission) => [mission.id, mission]))
);

export const STORY_SCENES = Object.freeze({
  Prologue: "prologue",
  Epilogue: "epilogue"
});

export function getHotspotText(localization, missionId, hotspotId, field) {
  return localization.t(`gameplay.hotspots.${missionId}.${hotspotId}.${field}`);
}
