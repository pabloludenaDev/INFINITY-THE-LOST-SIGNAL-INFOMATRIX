# File-by-File Migration Plan

**Status:** Updated for Stage 2; foundation implemented, reusable gameplay and Missions 1–7 not started  
**Constraints:** Preserve seven playable missions and the reunion in which John survives. Do not delete existing files or replace the engine until the relevant stage is approved.

## Current files

| Existing file/location | Current role | Migration disposition |
|---|---|---|
| `index.html` | Root app shell and Vite entry | **Refactored.** Loads the Phaser/Vite foundation. The original shell was retained as `prototype.html`; that legacy page is excluded from production output. |
| `styles.css` | Original prototype interface styles | **Preserved unchanged.** Used by the local legacy prototype only. |
| `src/ui/styles.css` | New accessible DOM overlay styles | **Added.** Responsive foundation styles; no external font or asset dependency. |
| `game.js` | Original Canvas gameplay, story, UI, input, save, and synthesized audio | **Preserved unchanged** and served by the legacy prototype page. Not yet decomposed or replaced; neither it nor `prototype.html` is in the production build. |
| `data/exploration.js` | Original bilingual exploration data | **Preserved unchanged** for the legacy prototype; stable-ID refactor is deferred. |
| `assets/infinity-mark.svg` | Legacy prototype favicon and brand mark | **Retained in legacy source; not integrated** into the Phaser build because creator/license evidence is missing. |
| `assets/ART/**` | Expanded candidate visual packs | **Inventoried and reviewed.** No source ZIPs are present; candidates remain outside `dist/` until licensing and visual approval. |
| `assets/AUDIO/**` | Expanded audio packs and loose tracks | **Inventoried and reviewed.** No source ZIPs are present; no sound is integrated. The incomplete `.crdownload` is absent and rejected. |
| Loose files under `assets/AUDIO/` | Ambience, music, and sound effects | **Review before reuse.** Verify source/license/format and listen before assigning to a mission. Exclude the incomplete `.crdownload` from production. |
| `assets/LICENCES/` | Empty `art` and `audio` folders at baseline | **Preserved.** Asset evidence is documented in separate review/register files; no license was inferred from folder names. |
| `README.md` | Original prototype instructions and feature claims | **Updated.** Describes the current foundation, actual commands, test scope, Pages base configuration, and legacy prototype status. |
| Root `package.json`, `package-lock.json`, `vite.config.js` | No package/build files at baseline | **Added.** Exact Phaser 3.90.0 and Vite 8.4.4 dependency versions; Vite emits static `dist/`. |
| `.github/workflows/pages.yml` | No deployment workflow at baseline | **Added.** Builds with `npm ci`; uploads only `dist/`. Repository slug and default branch still require confirmation/configuration. |
| `src/`, `tests/` | Not present at baseline | **Added.** Separate scene bootstrap, DOM UI, save, input, localization, audio, asset-loader foundation, and Node tests. |

## Functionality disposition

The table below distinguishes migration intent from what Stage 2 actually ships. No reusable mission gameplay or story scene was implemented.

| Existing functionality | Disposition | Migration notes |
|---|---|---|
| Seven canonical mission names, order, and central search for John | **Reuse/refine** | Keep the seven playable missions in the specified order. Add the separate non-playable Prologue and Epilogue. Do not alter John's survival or the Mars reunion. |
| Spanish/English paired mission strings | **Refactor** | Move every player-facing string to locale data keyed by stable IDs; Spanish remains default. |
| Mission selection, completion state, stars, achievements | **Refactor** | Preserve stable achievement meaning and completion data; store progression by stable mission IDs, not array offsets. |
| LocalStorage settings/progress and checkpoints | **Replace implementation, preserve user data** | Implement the versioned schema and non-destructive migration described in `SAVE_MIGRATION_PLAN.md`. |
| Canvas route plotting | **Refactor** | Preserve trajectory-planning learning intent, but reimplement as a Phaser interaction with visual consequences and accessible controls. |
| Multiple-choice chemical/accident/research/signal/Mars questions | **Replace gameplay mechanic** | Retain approved science/story information; redesign into assembly, diagnosis, evidence comparison, signal analysis, and repair interactions. |
| Fusion slider and switches | **Replace/refine** | Retain the concept of interacting system constraints only if the simulation clearly marks its variables as fictional. Remove unsupported reactor performance thresholds. |
| Fixed-screen horizontal movement, tap-to-teleport object list | **Replace** | Implement actual movement, world collision, proximity interaction, scene bounds/camera, and shared keyboard/touch actions. |
| Procedural Canvas illustrations | **Retire after parity approval** | They can serve as temporary internal references only, not as the final replacement artwork. Do not use generic character sprites as Carlos or John without explicit visual approval. |
| Synthesized Web Audio tones | **Replace/refactor** | Keep a useful input-feedback sound only if desired; implement scene-aware music, ambience, world/UI effects, mute/volume, and browser gesture handling using approved assets. |
| In-game glossary and current briefings | **Reuse/refine** | Preserve accurate concepts after scientific review; add source-backed explanations and concise dialogue/evidence presentation. |
| Credits/about/AI disclosure | **Refactor** | Distinguish the book's author, game contributors, AI assistance, and third-party asset creators/licenses. Correct statements once assets are integrated. |
| Static GitHub Pages deployment | **Reuse, build changes** | Continue static hosting; Vite emits a tested `dist/` folder and resolves the repository base path at build time. |

## No-delete safeguard

No existing game file, save key, source archive, or loose asset should be deleted as part of migration. Remove or retire a file only in a separately approved cleanup after the replacement has been tested and the original is recoverable from version control/backup.
