import "./ui/styles.css";
import { AudioManager } from "./core/audio/AudioManager.js";
import { ActionInput } from "./core/input/ActionInput.js";
import { Localization } from "./core/localization/Localization.js";
import { SaveManager } from "./core/save/SaveManager.js";
import { createDefaultSave } from "./core/save/saveSchema.js";
import { createGame } from "./game/createGame.js";
import { SceneRouter } from "./game/SceneRouter.js";
import { DOMUI } from "./ui/DOMUI.js";

const root = document.getElementById("screen");
const localization = new Localization();
let storage;

try {
  storage = window.localStorage;
} catch (error) {
  console.error("Browser local storage is unavailable:", error);
  root.innerHTML = `<section class="error-card" role="alert">
    <p class="eyebrow">${localization.t("storageErrorTitle")}</p>
    <p>${localization.t("saveError")}</p>
  </section>`;
}

if (storage) {
  const saveManager = new SaveManager(storage);
  let loadResult;
  let loadError = null;
  try {
    loadResult = saveManager.load();
  } catch (error) {
    loadError = error;
    loadResult = { save: createDefaultSave(), migrated: false };
  }

  localization.setLanguage(loadResult.save.settings.language);
  const audioManager = new AudioManager(loadResult.save.settings);
  const router = new SceneRouter();
  const ui = new DOMUI({
    root,
    localization,
    saveManager,
    router,
    audioManager
  });
  ui.setLoadResult(loadResult);
  if (loadError) ui.setLoadError(loadError);

  const input = new ActionInput(
    document,
    (action, isDown) => ui.handleSemanticAction(action, isDown),
    () => audioManager.activateFromGesture()
  );
  document.addEventListener("pointerdown", () => audioManager.activateFromGesture());

  try {
    createGame({ localization, saveManager, audioManager, ui, input }, router);
  } catch (error) {
    ui.showFatalError(error);
  }
}

