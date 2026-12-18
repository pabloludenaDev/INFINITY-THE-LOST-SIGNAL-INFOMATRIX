# Phaser Architecture Decision

**Status:** Approved by the user and implemented as a technical foundation  
**Scope:** Phaser/Vite application shell only; reusable gameplay systems and the seven missions remain unimplemented.

## Approved technology

| Purpose | Selection |
|---|---|
| Game engine | Phaser **3.90.0**, imported from npm and bundled locally |
| Build/dev server | Vite **8.4.4** |
| Package manager | npm with committed `package-lock.json` |
| Pure logic tests | Node.js built-in `node:test` |
| Browser automation dependency | Not added; the project has no Playwright package |
| Runtime CDN dependencies | None |

Development environment observed during implementation: Node.js 24.20.0 and npm 11.19.0. `npm ci` is the reproducible install command.

## Build and deployment

- `vite.config.js` reads `VITE_BASE_PATH`, normalizes it to a leading/trailing slash, and defaults to `/`.
- For a GitHub Pages repository path, set the repository Actions variable `PAGES_BASE_PATH` to `/<actual-repository-name>/`.
- For a root/custom-domain deployment, set `PAGES_BASE_PATH` to `/` or leave it unset.
- The repository name, remote, branch, and Pages configuration are not present in the workspace. The workflow currently listens to `main`; change that branch filter if the actual default branch differs.
- The workflow runs `npm ci`, builds the Vite site, and uploads only `dist/`. It does not publish the expanded art/audio trees, the legacy prototype page, contact sheets, tests, or review records.
- `prototype.html`, `game.js`, `styles.css`, and `data/exploration.js` are retained as source, but the prototype is intentionally excluded from the production build pending its asset-provenance review.
- The Phaser runtime and app code are locally bundled. No CDN is needed.

Commands:

```powershell
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The build produces a static site in `dist/`. A real GitHub Pages deployment has not been run.

## Runtime architecture

**Phaser owns:** scene lifecycle, world rendering, future player/world entities, camera/traversal, collision, world interactions, transitions, and scene-level audio.

**Accessible DOM owns:** menu, settings, mission selection, dialogue/journal/pause surfaces, and accessible text/control elements. The current DOM screens are explicitly marked as temporary placeholders.

Gameplay/domain logic is separated from rendering. Save validation/migration, semantic input, localization, and audio management are independent modules.

The Phaser logical size is 1280×720 with `Phaser.Scale.FIT` and `CENTER_BOTH`; responsive DOM layout handles smaller viewports. Browser compatibility targets modern evergreen desktop and mobile browsers with JavaScript modules and Canvas/WebGL support. Actual cross-browser/device coverage remains outstanding; no legacy Internet Explorer support is claimed.

## Scene framework

Implemented scene keys:

`Boot`, `Preload`, `MainMenu`, `Settings`, `MissionSelect`, `Prologue`, `Mission1`–`Mission7`, and `Epilogue`.

The menu/settings/mission-select and story scenes currently render foundation UI or clearly labeled placeholders. No mission puzzle, exploration sequence, or new story material was implemented.

`SceneRouter` allow-lists scene transitions. `PreloadScene` consumes an asset manifest, reports progress, and surfaces loader failures. The manifest is intentionally empty until individual art/audio assets receive provenance and visual approval.

## Source structure

```text
src/
  main.js
  core/
    audio/AudioManager.js
    input/ActionInput.js
    localization/Localization.js
    localization/locales/{es,en,pt}.js
    save/SaveManager.js
    save/saveSchema.js
  game/
    SceneRouter.js
    assetManifest.js
    createGame.js
    scenes.js
  ui/
    DOMUI.js
    styles.css
tests/
  assetManifest.test.js
  audioManager.test.js
  input.test.js
  saveMigration.test.js
```

## Localization and input

Spanish is the default language; Spanish, English, and Portuguese strings live in separate locale files with stable keys. The language selector updates the DOM language and persists the selection.

`ActionInput` exposes `moveLeft`, `moveRight`, `moveUp`, `moveDown`, `interact`, `confirm`, `cancel`, `journal`, and `pause`. Keyboard and accessible pointer/touch controls emit the same semantic actions. `Escape` maps to cancel/pause-panel behavior and `P` maps to pause. No tap-to-teleport interaction exists.

## Audio

`AudioManager` is scene-aware and provides music, ambience, dialogue, world-effect, and UI-effect categories; loop ownership; master mute/volume; and user-gesture activation. It rejects keys not present in the loaded audio cache. No asset is in the manifest, so no sound is currently played by the foundation.

## Save architecture

The original key `infinity-lost-signal-v1` remains untouched. `SaveManager` validates v2 first, migrates valid v1 data to `infinity-lost-signal-v2`, maps progress to stable IDs, and leaves v1 intact. Corrupt records are surfaced; starting fresh requires confirmation. Details and tests are in `SAVE_MIGRATION_PLAN.md`.

## Verification and limitations

- Node built-in tests cover migration/validation, semantic input, audio activation/mute behavior, and asset-load errors.
- The integrated browser was used for a smoke check of menu/settings navigation, Portuguese switching, mission-list/placeholder navigation, and the fresh-start confirmation. This is not a committed Playwright suite.
- No npm Playwright dependency, browser matrix, or physical-device touch test was added.
- A production bundle build currently emits a Vite large-chunk warning for the bundled Phaser/application JS; output is about 1.23 MB minified (about 328 KB gzip). Build succeeds.
- Browser audio could not be verified with a production asset because none is approved.
- GitHub Pages is not live or configured in the missing repository metadata.

## References

- Phaser 3.90.0 release: https://github.com/phaserjs/phaser/releases/tag/v3.90.0
- Phaser installation: https://phaser.io/oss/docs/phaser/getting-started/installation
- Vite static deployment: https://vite.dev/guide/static-deploy.html#github-pages
