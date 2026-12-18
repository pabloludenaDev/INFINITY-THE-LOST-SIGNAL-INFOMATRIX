import { createDefaultSave, MISSION_IDS } from "../core/save/saveSchema.js";
import { assetUrl } from "../game/assetManifest.js";

const SCENE_LABELS = Object.freeze({
  Prologue: "prologue",
  Epilogue: "epilogue"
});

export class DOMUI {
  constructor({ root, localization, saveManager, router, audioManager, onInputAction }) {
    if (!root) throw new Error("DOM UI root element was not found.");
    this.root = root;
    this.localization = localization;
    this.saveManager = saveManager;
    this.router = router;
    this.audioManager = audioManager;
    this.save = saveManager.current ?? createDefaultSave();
    this.loadError = null;
    this.migrationNotice = false;
    this.sceneKey = "MainMenu";
    this.panel = null;
    this.gameplay = null;
    this.arcade = null;
    this.onInputAction = onInputAction;
    this.onGameAction = null;
    this.onPuzzleAction = null;
    this.root.addEventListener("click", (event) => this.#handleClick(event));
    this.root.addEventListener("change", (event) => this.#handleChange(event));
  }

  setLoadResult(result) {
    this.save = result.save;
    this.migrationNotice = result.migrated;
  }

  setLoadError(error) {
    this.loadError = error;
    this.save = this.saveManager.current ?? this.save ?? createDefaultSave();
  }

  showScene(sceneKey) {
    this.sceneKey = sceneKey;
    this.panel = null;
    this.gameplay = null;
    this.arcade = null;
    this.render();
  }

  showGameplay(gameplay) {
    this.sceneKey = gameplay.sceneKey;
    this.gameplay = gameplay;
    this.arcade = null;
    this.panel = null;
    this.render();
  }

  showArcade(arcade) {
    this.sceneKey = arcade.sceneKey;
    this.arcade = arcade;
    this.gameplay = null;
    this.panel = null;
    this.render();
  }

  updateArcade(patch) {
    if (!this.arcade) return;
    this.arcade = { ...this.arcade, ...patch };
    this.render();
  }

  showArcadeComplete({ victory, score }) {
    this.panel = { type: "arcade-complete", victory, score };
    this.render();
  }

  updateGameplay(patch) {
    if (!this.gameplay) return;
    this.gameplay = { ...this.gameplay, ...patch };
    this.render();
  }

  showDialogue(title, body, label, action = "close-dialog") {
    this.panel = { type: "dialogue", title, body, label, action };
    this.render();
  }

  showStoryPage({ title, body, label, final }) {
    this.panel = { type: "story", title, body, label, final };
    this.render();
  }

  showPuzzle(puzzle) {
    this.panel = { type: "puzzle", puzzle };
    this.render();
  }

  showMissionComplete({ title, body, label, nextScene }) {
    this.panel = { type: "mission-complete", title, body, label, nextScene };
    this.render();
  }

  closePanel() {
    this.panel = null;
    this.render();
  }

  announce(message) {
    this.root.setAttribute("aria-live", "assertive");
    this.root.dataset.announcement = String(message);
    this.render();
    window.setTimeout(() => {
      this.root.removeAttribute("aria-live");
      delete this.root.dataset.announcement;
    }, 1400);
  }

  showLoadError(error) {
    this.root.innerHTML = `<section class="error-card" role="alert">
      <p class="eyebrow">${this.#t("loadErrorTitle")}</p>
      <p>${this.#t("loadErrorHelp")}</p>
      <button class="primary-button" type="button" data-action="new-game">${this.#t("freshStart")}</button>
    </section>`;
    this.loadError = error;
  }

  showFatalError(error) {
    console.error("Game initialization failed:", error);
    this.root.innerHTML = `<section class="error-card" role="alert">
      <p class="eyebrow">${this.#t("initializationError")}</p>
      <p>${this.#t("loadError")}</p>
    </section>`;
  }

  showAssetError(error) {
    console.error("Approved asset loading failed:", error);
    this.panel = { type: "error", text: this.localization.t("loadingError") };
    this.render();
  }

  setLoadingProgress(progress) {
    const meter = this.root.querySelector("progress");
    if (meter) meter.value = Math.max(0, Math.min(1, progress));
  }

  handleSemanticAction(action, isDown) {
    if (!isDown) {
      this.onInputAction?.(action, false);
      return;
    }
    if (action === "pause") {
      if (this.panel?.type === "pause") this.panel = null;
      else if (!this.panel && (this.gameplay || this.arcade)) this.panel = { type: "pause" };
      this.render();
    } else if (action === "cancel") {
      if (this.panel && !["story", "mission-complete"].includes(this.panel.type)) this.panel = null;
      else if (!this.panel && (this.gameplay || this.arcade)) this.panel = { type: "pause" };
      this.render();
    } else if (action === "journal") {
      this.panel = { type: "journal" };
      this.render();
    } else if (action === "confirm") {
      const focused = document.activeElement;
      if (focused instanceof HTMLElement && this.root.contains(focused)
        && focused.matches("button, a, input, select, textarea")
        && !focused.matches("[data-input]")) {
        focused.click();
      } else if (this.gameplay && !this.panel) {
        this.onInputAction?.("interact", true);
      } else if (this.arcade && !this.panel) {
        this.onInputAction?.("confirm", true);
      } else {
        const target = this.panel
          ? this.root.querySelector(".modal-scrim button:not(:disabled)")
          : this.root.querySelector(".screen-content button:not(:disabled)");
        target?.click();
      }
      return;
    }
    this.onInputAction?.(action, isDown);
  }

  render() {
    const t = (key) => this.#t(key);
    const language = this.localization.language;
    document.documentElement.lang = language;
    document.documentElement.style.setProperty(
      "--dialog-art",
      `url("${assetUrl("game-assets/ui-panel-glass.png")}")`
    );
    this.root.setAttribute("aria-label", t("title"));
    this.root.classList.toggle("is-gameplay", Boolean(this.gameplay) || Boolean(this.arcade));
    const gameWorld = document.getElementById("game-world");
    gameWorld?.classList.toggle(
      "is-visible",
      Boolean(this.gameplay) || Boolean(this.arcade)
        || this.sceneKey === "Prologue" || this.sceneKey === "Epilogue"
    );
    const languageNames = this.localization.t("languageNames");
    const titles = this.localization.t("missionTitles");
    const canContinue = !this.loadError && this.saveManager.current !== null
      && this.saveManager.hasSavedData();
    const notice = this.migrationNotice
      ? `<p class="notice" role="status">${t("saveMigrated")}</p>`
      : "";
    const touchControls = this.#renderTouchControls();

    if (this.arcade) {
      const arcade = this.arcade;
      const overlay = this.#renderPanel();
      this.root.innerHTML = `<main class="gameplay-layout arcade-layout">
        <header class="game-topbar">
          <a class="brand" href="#" data-action="main-menu" aria-label="${t("title")}">
            <span><strong>${t("brand")}</strong><small>${t("brandSubtitle")}</small></span>
          </a>
          <p class="game-chapter">${this.#t("dreamEaters.title")}</p>
          <div class="game-top-actions">
            <button type="button" class="quiet-button" data-action="pause">${this.#t("dreamEaters.pause")}</button>
            <button type="button" class="quiet-button" data-action="settings">${t("openSettings")}</button>
          </div>
        </header>
        <section class="arcade-scoreboard" aria-live="polite">
          <span>${this.#t("dreamEaters.playerTeam")}</span>
          <strong>${this.#t("dreamEaters.score")}: ${arcade.score ?? 0}</strong>
          <strong>${this.#t("dreamEaters.lives")}: ${"♥".repeat(Math.max(0, arcade.lives ?? 3))}</strong>
          <span>${this.#t("dreamEaters.cpuTeam")}</span>
          <strong>${this.#t("dreamEaters.wave")}: ${arcade.wave ?? 1} / ${arcade.waves ?? 3}</strong>
        </section>
        <footer class="game-footer arcade-footer">
          <span>${this.#t("dreamEaters.instructions")}</span>
          <section class="touch-controls" aria-label="${this.#t("touchControls")}">
            <button type="button" data-input="moveLeft" aria-label="${this.#t("moveLeft")}">←</button>
            <button type="button" data-input="moveUp" aria-label="${this.#t("moveUp")}">↑</button>
            <button type="button" data-input="moveDown" aria-label="${this.#t("moveDown")}">↓</button>
            <button type="button" data-input="moveRight" aria-label="${this.#t("moveRight")}">→</button>
            <button type="button" data-input="confirm" aria-label="${this.#t("dreamEaters.shoot")}">${this.#t("dreamEaters.shoot")}</button>
          </section>
        </footer>
      </main>${overlay}`;
      return;
    }

    if (this.gameplay) {
      const game = this.gameplay;
      const overlay = this.#renderPanel();
      this.root.innerHTML = `<main class="gameplay-layout">
        <header class="game-topbar">
          <a class="brand" href="#" data-action="main-menu" aria-label="${t("title")}">
            <span><strong>${t("brand")}</strong><small>${t("brandSubtitle")}</small></span>
          </a>
          <p class="game-chapter">${t("mission")} ${MISSION_IDS.indexOf(game.missionId) + 1} / 7 · ${this.#escape(game.title)}</p>
          <div class="game-top-actions">
            <button type="button" class="quiet-button" data-action="journal">${this.#t("gameplay.ui.journal")}</button>
            <button type="button" class="quiet-button" data-action="pause">${this.#t("gameplay.ui.pause")}</button>
          </div>
        </header>
        <aside class="game-objective" aria-live="polite">
          <p class="eyebrow">${this.#t("gameplay.ui.scientificNote")}</p>
          <h1>${this.#escape(game.title)}</h1>
          <p class="game-objective-text">${this.#escape(game.objective)}</p>
          <p class="game-progress">${this.#escape(game.progress)}</p>
          <div class="game-actions">
            <button type="button" class="primary-button" data-action="hint">${this.#t("gameplay.ui.hint")}</button>
            <button type="button" class="secondary-button" data-action="journal">${this.#t("gameplay.ui.evidenceTitle")}</button>
          </div>
        </aside>
        <footer class="game-footer">
          <span>${this.#t("gameplay.ui.moveGuide")}</span>
          ${touchControls}
        </footer>
        <p class="sr-only" aria-live="assertive">${this.#escape(this.root.dataset.announcement ?? "")}</p>
      </main>${overlay}`;
      return;
    }

    let content = "";
    if (this.panel) {
      content = this.#renderPanel();
    } else if (this.sceneKey === "Preload") {
      content = `<section class="placeholder-card">
        <p class="eyebrow">${t("placeholderLabel")}</p>
        <h1>${t("loading")}</h1>
        <progress max="1" value="0" aria-label="${t("loading")}"></progress>
      </section>`;
    } else if (this.sceneKey === "MainMenu") {
      content = `<section class="menu-card">
        <p class="eyebrow">${t("projectLabel")}</p>
        <h1>${t("title")}</h1>
        <p class="subtitle">${t("subtitle")}</p>
        <p class="tagline">${t("tagline")}</p>
        ${notice}
        ${this.loadError ? `<p class="notice error-notice" role="alert">${t("loadError")}</p>` : ""}
        <div class="button-stack">
          <button class="primary-button" data-action="new-game">${t("newGame")}</button>
          <button class="secondary-button" data-action="continue" ${canContinue ? "" : "disabled"}
            aria-describedby="continue-note">${t("continue")}</button>
          <p id="continue-note" class="quiet-note">${canContinue ? "" : t("continueUnavailable")}</p>
          <button class="secondary-button" data-action="mission-select">${t("missionSelect")}</button>
          <button class="secondary-button" data-action="dream-eaters">${this.#t("dreamEaters.title")}</button>
          <button class="secondary-button" data-action="settings">${t("settings")}</button>
        </div>
      </section>`;
    } else if (this.sceneKey === "Settings") {
      content = this.#renderSettings(language, languageNames, "back");
    } else if (this.sceneKey === "MissionSelect") {
      const completed = this.saveManager.current?.progress.completedMissionIds ?? [];
      content = `<section class="mission-card">
        <p class="eyebrow">${t("projectLabel")}</p>
        <h1>${this.#t("gameplay.ui.chooseMission")}</h1>
        <ol class="mission-list">${MISSION_IDS.map((id, index) => `<li>
          <button class="secondary-button" data-mission-id="${id}"
            ${index > 0 && !completed.includes(MISSION_IDS[index - 1]) ? "disabled" : ""}>
            <span class="mission-number">${String(index + 1).padStart(2, "0")}</span>
            <span>${titles[index]}${completed.includes(id) ? ` · ${"★".repeat(this.saveManager.current?.progress.bestRatingsByMissionId[id] ?? 1)}` : ""}</span>
          </button>
          ${index > 0 && !completed.includes(MISSION_IDS[index - 1])
            ? `<small class="quiet-note">${this.#t("gameplay.ui.locked")}</small>` : ""}
        </li>`).join("")}</ol>
        <button class="secondary-button" data-action="back">${t("back")}</button>
      </section>`;
    } else {
      const labelKey = SCENE_LABELS[this.sceneKey];
      const missionIndex = /^Mission[1-7]$/.test(this.sceneKey) ? Number(this.sceneKey.slice(7)) - 1 : -1;
      const heading = labelKey ? t(labelKey) : missionIndex >= 0 ? `${t("mission")} ${missionIndex + 1} — ${titles[missionIndex]}` : t("title");
      content = `<section class="placeholder-card">
        <p class="eyebrow">${t("placeholderLabel")}</p>
        <h1>${heading}</h1>
        <p>${t("notImplemented")}</p>
        <p class="placeholder-art">${t("assetPlaceholder")}</p>
        <button class="secondary-button" data-action="back">${t("back")}</button>
      </section>`;
    }

    this.root.innerHTML = `<header class="topbar">
        <a class="brand" href="#" data-action="main-menu" aria-label="${t("title")}">
          <span><strong>${t("brand")}</strong><small>${t("brandSubtitle")}</small></span>
        </a>
        <button class="quiet-button" type="button" data-action="settings">${t("openSettings")}</button>
      </header>
      <section class="screen-content" aria-live="polite">${content}</section>
      <footer class="footer"><span>${t("projectLabel")}</span>${touchControls}</footer>`;
  }

  #renderTouchControls() {
    const t = (key) => this.#t(key);
    return `<section class="touch-controls" aria-label="${t("touchControls")}">
      <button type="button" data-input="moveLeft" aria-label="${t("moveLeft")}">←</button>
      <button type="button" data-input="moveUp" aria-label="${t("moveUp")}">↑</button>
      <button type="button" data-input="moveDown" aria-label="${t("moveDown")}">↓</button>
      <button type="button" data-input="moveRight" aria-label="${t("moveRight")}">→</button>
      <button type="button" data-input="interact" aria-label="${t("interact")}">◎</button>
      <button type="button" data-input="confirm" aria-label="${t("confirmAction")}">✓</button>
      <button type="button" data-input="cancel" aria-label="${t("cancelAction")}">↩</button>
      <button type="button" data-input="journal" aria-label="${t("journal")}">▤</button>
      <button type="button" data-input="pause" aria-label="${t("pause")}">Ⅱ</button>
    </section>`;
  }

  #renderSettings(language, languageNames, backAction) {
    const t = (key) => this.#t(key);
    return `<section class="settings-card" ${this.gameplay || this.arcade ? 'role="dialog" aria-modal="true"' : ""}>
      <p class="eyebrow">${t("projectLabel")}</p>
      <h1>${t("settingsTitle")}</h1>
      <label class="setting-row"><span>${t("language")}</span>
        <select name="language" aria-label="${t("selectLanguage")}">
          ${["es", "en", "pt"].map((code) => `<option value="${code}" ${code === language ? "selected" : ""}>${languageNames[code]}</option>`).join("")}
        </select>
      </label>
      <label class="setting-row"><span>${t("volume")}</span>
        <input name="volume" type="range" min="0" max="1" step="0.05" value="${this.save.settings.volume}" aria-valuetext="${Math.round(this.save.settings.volume * 100)}%">
      </label>
      <label class="setting-row"><span>${t("muted")}</span>
        <input name="muted" type="checkbox" ${this.save.settings.muted ? "checked" : ""}>
      </label>
      <label class="setting-row"><span>${t("reducedMotion")}</span>
        <input name="reducedMotion" type="checkbox" ${this.save.settings.reducedMotion ? "checked" : ""}>
      </label>
      <button class="secondary-button" data-action="${backAction}">${this.gameplay ? this.#t("gameplay.ui.close") : t("back")}</button>
    </section>`;
  }

  #renderPanel() {
    const panel = this.panel;
    if (!panel) return "";
    if (panel.type === "puzzle") return this.#renderPuzzle(panel.puzzle);
    if (panel.type === "journal") return this.#renderArchive();
    if (panel.type === "settings") {
      return `<div class="modal-scrim">${this.#renderSettings(
        this.localization.language,
        this.localization.t("languageNames"),
        "close-panel"
      )}</div>`;
    }
    if (panel.type === "pause") {
      return `<div class="modal-scrim"><section class="dialog-card" role="dialog" aria-modal="true">
        <p class="eyebrow">${this.#t("gameplay.ui.pause")}</p>
        <h1>${this.#t("gameplay.ui.pause")}</h1>
        <div class="button-stack">
          <button class="primary-button" data-action="resume">${this.#t("gameplay.ui.resume")}</button>
          <button class="secondary-button" data-action="journal">${this.#t("gameplay.ui.journal")}</button>
          <button class="secondary-button" data-action="settings">${this.#t("gameplay.ui.settings")}</button>
          <button class="secondary-button" data-action="main-menu">${this.#t("gameplay.ui.mainMenu")}</button>
        </div>
      </section></div>`;
    }
    if (panel.type === "arcade-complete") {
      const titleKey = panel.victory ? "dreamEaters.victory" : "dreamEaters.defeat";
      const bodyKey = panel.victory ? "dreamEaters.victoryText" : "dreamEaters.defeatText";
      return `<div class="modal-scrim"><section class="dialog-card story-card" role="dialog" aria-modal="true">
        <p class="eyebrow">${this.#t(titleKey)}</p>
        <h1>${this.#t(titleKey)}</h1>
        <p class="dialog-copy">${this.#t(bodyKey)}<br><br>${this.#t("dreamEaters.score")}: ${panel.score}</p>
        <div class="button-stack">
          <button type="button" class="primary-button" data-action="arcade-restart">${this.#t("dreamEaters.replay")}</button>
          <button type="button" class="secondary-button" data-action="main-menu">${this.#t("dreamEaters.menu")}</button>
        </div>
      </section></div>`;
    }
    if (panel.type === "error") {
      return `<div class="modal-scrim"><section class="error-card" role="alert">
        <p class="eyebrow">${this.#t("loadingError")}</p>
        <p>${this.#escape(panel.text)}</p>
        <button class="secondary-button" data-action="main-menu">${this.#t("back")}</button>
      </section></div>`;
    }
    const action = panel.type === "story" ? "story-next"
      : panel.type === "mission-complete" ? "advance"
        : panel.action ?? "close-dialog";
    return `<div class="modal-scrim"><section class="dialog-card story-card" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <p class="eyebrow">${panel.type === "mission-complete" ? this.#t("gameplay.ui.missionComplete") : this.#t("projectLabel")}</p>
      <h1 id="dialog-title">${this.#escape(panel.title)}</h1>
      <p class="dialog-copy">${this.#escape(panel.body)}</p>
      <button class="primary-button" data-action="${action}">${this.#escape(panel.label ?? this.#t("gameplay.ui.close"))}</button>
    </section></div>`;
  }

  #renderPuzzle(puzzle) {
    const content = puzzle.content;
    const status = puzzle.status
      ? `<p class="puzzle-status" role="status">${this.#escape(puzzle.status)}</p>` : "";
    let controls = "";
    if (puzzle.puzzleId === "assembly") {
      const parts = Object.entries(content.items);
      controls = `<div class="engine-flow" aria-label="${this.#escape(content.title)}">
        ${content.slots.map((slot, index) => {
          const partId = puzzle.placements[index];
          const partLabel = partId ? content.items[partId] : slot;
          return `<button type="button" class="engine-slot ${partId ? "is-filled" : ""}"
            data-puzzle-action="place-component" data-slot-index="${index}"
            aria-label="${this.#escape(slot)}${partId ? `: ${this.#escape(partLabel)}` : ""}"
            ${partId || puzzle.completed ? "disabled" : ""}>
            <span>${String(index + 1).padStart(2, "0")}</span><strong>${this.#escape(partLabel)}</strong>
          </button>${index < content.slots.length - 1 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : ""}`;
        }).join("")}
      </div>
      <p class="component-bank-label">${this.#escape(content.bank)}</p>
      <div class="component-bank">${parts.map(([id, label]) => `<button type="button"
        class="secondary-button ${puzzle.selectedPart === id ? "is-selected" : ""}"
        data-puzzle-action="select-component" data-action-id="${id}"
        aria-pressed="${puzzle.selectedPart === id}" ${puzzle.completed ? "disabled" : ""}>${this.#escape(label)}</button>`).join("")}</div>`;
    } else if (puzzle.puzzleId === "reactor") {
      controls = `<div class="tuning-list">${Object.entries(content.parameters).map(([parameter, label]) => {
        const value = puzzle.tuning[parameter];
        return `<div class="tuning-control">
          <span>${this.#escape(label)}</span>
          <button type="button" data-puzzle-action="adjust" data-parameter="${parameter}" data-delta="-1" aria-label="${this.#escape(label)} −">−</button>
          <strong>${this.#escape(content.values[value])}</strong>
          <button type="button" data-puzzle-action="adjust" data-parameter="${parameter}" data-delta="1" aria-label="${this.#escape(label)} +">+</button>
        </div>`;
      }).join("")}</div>
        <button type="button" class="primary-button" data-puzzle-action="verify">${this.#escape(content.verify)}</button>`;
    } else if (puzzle.puzzleId === "triangulation") {
      controls = `<div class="triangulation-map" role="group" aria-label="${this.#escape(content.title)}">
        <svg viewBox="0 0 500 320" aria-hidden="true">
          <circle cx="350" cy="120" r="105" class="uncertainty-zone"></circle>
          <line x1="0" y1="210" x2="350" y2="120" class="bearing-line"></line>
          <line x1="300" y1="0" x2="350" y2="120" class="bearing-line"></line>
          <line x1="500" y1="165" x2="350" y2="120" class="bearing-line"></line>
          <circle cx="0" cy="210" r="8" class="station-marker"></circle>
          <circle cx="300" cy="0" r="8" class="station-marker"></circle>
          <circle cx="500" cy="165" r="8" class="station-marker"></circle>
        </svg>
        <div class="triangulation-grid">
        ${Array.from({ length: 20 }, (_, index) => {
          const x = index % 5;
          const y = Math.floor(index / 5);
          const label = `${content.cells[x]}${y + 1}`;
          const selected = puzzle.selectedCell?.x === x && puzzle.selectedCell?.y === y;
          return `<button type="button" data-puzzle-action="select-cell" data-x="${x}" data-y="${y}"
            aria-label="${this.#escape(label)}" aria-pressed="${selected}">${this.#escape(label)}</button>`;
        }).join("")}
        </div>
      </div>`;
    } else {
      const entries = Object.entries(content.items);
      const actionType = puzzle.puzzleId === "research" ? "decision" : "sequence";
      controls = `<ol class="puzzle-sequence">${entries.map(([id, label], index) => {
        const active = puzzle.sequence[index] === id;
        return `<li class="${active ? "is-done" : ""}"><span>${String(index + 1).padStart(2, "0")}</span>${this.#escape(label)}</li>`;
      }).join("")}</ol>
        <div class="puzzle-actions">${entries.map(([id, label]) => `<button type="button"
          class="secondary-button" data-puzzle-action="${actionType}" data-action-id="${id}"
          ${puzzle.completed || puzzle.sequence.includes(id) ? "disabled" : ""}>${this.#escape(label)}</button>`).join("")}</div>
        ${puzzle.completed ? "" : `<button type="button" class="quiet-button" data-puzzle-action="reset-sequence">${this.#t("gameplay.ui.reset")}</button>`}`;
    }
    return `<div class="modal-scrim"><section class="puzzle-card" role="dialog" aria-modal="true" aria-labelledby="puzzle-title">
      <p class="eyebrow">${this.#t("gameplay.ui.scientificNote")}</p>
      <h1 id="puzzle-title">${this.#escape(puzzle.title)}</h1>
      <p class="dialog-copy">${this.#escape(puzzle.description)}</p>
      ${controls}
      ${status}
      <button type="button" class="secondary-button" data-puzzle-action="close">${this.#t("gameplay.ui.close")}</button>
    </section></div>`;
  }

  #renderArchive() {
    const progress = this.saveManager.current?.progress;
    const evidence = progress?.evidenceIds ?? [];
    const achievements = progress?.achievementIds ?? [];
    const evidenceItems = evidence.map((id) => {
      if (id.startsWith("legacy-evidence:")) {
        return `<article class="archive-entry"><strong>${this.#t("gameplay.ui.legacyEvidence")}</strong>
          <p>${this.#escape(id)}</p></article>`;
      }
      const [missionId, hotspotId] = id.split(":");
      const key = `gameplay.hotspots.${missionId}.${hotspotId}`;
      return `<article class="archive-entry"><strong>${this.#escape(this.localization.t(`${key}.title`))}</strong>
        <p>${this.#escape(this.localization.t(`${key}.detail`))}</p></article>`;
    }).join("");
    const achievementItems = achievements.map((id) => {
      const key = `gameplay.achievements.${id}`;
      return `<article class="archive-entry"><strong>${this.#escape(this.localization.t(`${key}.title`))}</strong>
        <p>${this.#escape(this.localization.t(`${key}.description`))}</p></article>`;
    }).join("");
    return `<div class="modal-scrim"><section class="archive-card" role="dialog" aria-modal="true" aria-labelledby="archive-title">
      <p class="eyebrow">${this.#t("gameplay.ui.evidenceTitle")}</p>
      <h1 id="archive-title">${this.#t("gameplay.ui.journal")}</h1>
      <h2>${this.#t("gameplay.ui.evidenceTitle")}</h2>
      ${evidenceItems || `<p>${this.#t("gameplay.ui.noEvidence")}</p>`}
      <h2>${this.#t("gameplay.ui.achievements")}</h2>
      ${achievementItems || `<p>${this.#t("gameplay.ui.noAchievements")}</p>`}
      <button type="button" class="secondary-button" data-action="close-panel">${this.#t("gameplay.ui.close")}</button>
    </section></div>`;
  }

  async #handleClick(event) {
    const puzzleButton = event.target.closest("[data-puzzle-action]");
    if (puzzleButton) {
      const type = puzzleButton.dataset.puzzleAction;
      const action = { type };
      if (puzzleButton.dataset.actionId) action.actionId = puzzleButton.dataset.actionId;
      if (puzzleButton.dataset.parameter) action.parameter = puzzleButton.dataset.parameter;
      if (puzzleButton.dataset.delta) action.delta = Number(puzzleButton.dataset.delta);
      if (puzzleButton.dataset.slotIndex !== undefined) action.slotIndex = Number(puzzleButton.dataset.slotIndex);
      if (puzzleButton.dataset.x !== undefined) {
        action.cell = { x: Number(puzzleButton.dataset.x), y: Number(puzzleButton.dataset.y) };
      }
      this.onPuzzleAction?.(action);
      return;
    }
    const missionButton = event.target.closest("[data-mission-id]");
    if (missionButton) {
      const index = MISSION_IDS.indexOf(missionButton.dataset.missionId);
      const completed = this.saveManager.current?.progress.completedMissionIds ?? [];
      if (index > 0 && !completed.includes(MISSION_IDS[index - 1])) {
        this.announce(this.localization.t("gameplay.ui.locked"));
        return;
      }
      if (index >= 0) this.router.go(`Mission${index + 1}`);
      return;
    }
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    try {
      this.audioManager.play("uiEffect", "ui-click", { volume: 0.32 });
      if (action === "new-game") {
        if (!window.confirm(this.#t("confirmNewGame"))) return;
        this.save = this.saveManager.startNewGame({ confirmed: true });
        this.loadError = null;
        this.router.go("Prologue");
      } else if (action === "continue") {
        const save = this.saveManager.load().save;
        const nodeId = save.progress.checkpoint.nodeId;
        const route = nodeId === "prologue" ? "Prologue"
          : nodeId === "epilogue" ? "Epilogue"
            : `Mission${MISSION_IDS.indexOf(nodeId) + 1}`;
        this.router.go(route);
      } else if (action === "mission-select") {
        this.router.go("MissionSelect");
      } else if (action === "dream-eaters") {
        this.router.go("DreamEaters");
      } else if (action === "settings") {
        if (this.gameplay || this.arcade) {
          this.panel = { type: "settings" };
          this.render();
        } else {
          this.router.go("Settings");
        }
      } else if (action === "back" || action === "main-menu") {
        this.panel = null;
        this.router.go("MainMenu");
      } else if (action === "resume" || action === "close-panel") {
        this.panel = null;
        this.render();
      } else if (action === "journal") {
        this.panel = { type: "journal" };
        this.render();
      } else if (action === "pause") {
        this.panel = { type: "pause" };
        this.render();
      } else if (action === "arcade-restart") {
        this.router.go("DreamEaters");
      } else if (action === "story-next") {
        this.onGameAction?.("story-next");
      } else if (action === "begin-mission" || action === "close-dialog") {
        this.panel = null;
        this.render();
        this.onGameAction?.(action);
      } else if (action === "hint") {
        this.onGameAction?.("hint");
      } else if (action === "advance") {
        const nextScene = this.panel?.nextScene;
        if (!nextScene) throw new Error("Mission completion is missing its next scene.");
        this.router.go(nextScene);
      }
    } catch (error) {
      this.#showError(error);
    }
  }

  #handleChange(event) {
    const control = event.target;
    if (!control.matches("[name]")) return;
    const patch = {};
    if (control.name === "language") patch.language = control.value;
    else if (control.name === "volume") patch.volume = Number(control.value);
    else if (control.name === "muted" || control.name === "reducedMotion") patch[control.name] = control.checked;
    else return;
    try {
      this.save = this.saveManager.updateSettings(patch);
      this.localization.setLanguage(this.save.settings.language);
      this.audioManager.setSettings(this.save.settings);
      this.render();
      if (this.gameplay && control.name === "language") {
        this.router.game.scene.getScene(this.sceneKey).refreshLanguage();
      }
      if (this.gameplay && control.name === "reducedMotion") {
        this.router.game.scene.getScene(this.sceneKey).refreshSettings();
      }
      this.root.querySelector(`[name="${control.name}"]`)?.focus();
    } catch (error) {
      this.#showError(error);
    }
  }

  #showError(error) {
    console.error("Interface action failed:", error);
    this.panel = { type: "error", text: this.localization.t("saveError") };
    this.render();
  }

  #t(key) {
    return this.#escape(this.localization.t(key));
  }

  #escape(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }
}
