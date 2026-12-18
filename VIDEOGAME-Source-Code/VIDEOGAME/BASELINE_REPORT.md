# Stage 2 Baseline Report

**Captured:** 2026-12-17  
**Project root:** `C:\Users\Usuario iTC\Desktop\VIDEOGAME`  
**Status:** Baseline captured before Stage 2 implementation changes.

## Repository and deployment state

- The project root is not a Git repository. `git rev-parse`, `git remote -v`, and `git status` report that no `.git` directory exists.
- No remote URL, GitHub repository slug, branch, Pages configuration, or deployment workflow can be established from the workspace. Do not invent a Pages URL or set a repository-specific base path.
- The project currently has no npm manifest, lockfile, build configuration, test framework configuration, or deployment workflow.
- The existing prototype is served as native HTML, CSS, and JavaScript ES modules using relative paths.

## Pre-change project structure

```text
index.html
styles.css
game.js
data/
  exploration.js
assets/
  infinity-mark.svg
  ART/
    animations/
    characters/
    effects/
    enviroments/
    objects/
    ui/
  AUDIO/
    ambience/
    kenney_impact-sounds/
    kenney_interface-sounds/
    kenney_music-jingles/
    kenney_sci-fi-sounds/
    music/
    sound-effects/
    ui/
  LICENCES/
    art/
    audio/
README.md
PROJECT_AUDIT.md
PHASER_ARCHITECTURE_DECISION.md
SAVE_MIGRATION_PLAN.md
MIGRATION_PLAN.md
```

The four review documents listed at the end were created during the prior review stages and are included in the backup. The empty asset-license folders were present at capture time.

## Asset baseline

At capture time, the currently expanded asset folders contained:

- `assets/ART`: 2,871 files, approximately 26,490,091 bytes; 2,433 PNG, 382 SVG, 4 DB, 11 XML, 5 SWF, 17 URL, 3 TMX, 3 TXT, 1 TSX, 1 HTML, 4 TTF, and 7 OGG files.
- `assets/AUDIO`: 405 files, approximately 63,362,158 bytes; 389 OGG, 4 WAV, 3 MP3, 8 URL, and 1 INI file.
- No `.zip` archives were present in the current asset tree when the baseline was captured.
- No `.crdownload` file was present at capture time. The previously observed partial desert-wind download is not part of this baseline and has not been used.
- Current asset folders contain extracted Kenney packs and loose audio. The current extracted tree does not retain the embedded per-pack `License.txt` files. Prior asset inspection observed license-file entries inside the source archives, but those archives and exact license text were not present in the workspace at this capture. This remains a provenance/evidence gap; see `LICENSING_RISK_REPORT.md`.

No asset file was moved, deleted, or integrated by the Stage 2 implementation.

## Existing source files to preserve

- `game.js` — complete vanilla Canvas prototype and current player-facing narrative.
- `index.html` — original prototype entry page; preserve an accessible copy before switching the root entry point to Phaser.
- `styles.css` — original prototype interface styles.
- `data/exploration.js` — original bilingual exploration data.
- `assets/infinity-mark.svg` — current brand mark.
- All extracted art/audio files and any license/source evidence found with them.

The existing browser save key is `infinity-lost-signal-v1`. Browser-localStorage contents are not part of a filesystem backup and must never be cleared or overwritten during migration.

## Recoverable backup

A complete pre-implementation ZIP backup was created outside the project:

`C:\Users\Usuario iTC\AppData\Local\Temp\VIDEOGAME-baseline-stage2.zip`

The ZIP opens successfully and contains 3,324 entries (3,315 asset-tree entries); its size is 90,471,526 bytes. The original `game.js`, `index.html`, and `styles.css` entries were verified. This is a recovery copy only, not a deployment artifact. This baseline report was written after the snapshot and is not itself inside the ZIP.

The lack of Git metadata is unchanged; no repository was initialized or published.
