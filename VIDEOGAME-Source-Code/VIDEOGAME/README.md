# INFINITY: THE LOST SIGNAL

An interactive 2D science-adventure built with Phaser 3.90.0, Vite, and accessible HTML overlays. The game has a non-playable prologue, seven playable missions, and a non-playable epilogue. Carlos ultimately finds John alive on Mars.

## Run locally

Requires Node.js 20.19+ (or 22.12+) and npm.

```powershell
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Vite serves the game at `http://127.0.0.1:5173/`; the production site is written to `dist/`.

## Play

- Move: WASD or arrow keys.
- Interact: E. Walk into the highlighted object's range first; tapping objects never teleports Carlos.
- Confirm: Enter or Space.
- Journal: J. Pause: P or Escape.
- Touch screens: use the on-screen directional and action buttons.

The missions use different exploration and science mechanics: trajectory planning and capsule systems; chemical-engine assembly; an emergency sequence; critical review of AI-assisted research; balancing an experimental fusion model; signal triangulation with uncertainty; and a physical Mars search and rescue. The fusion and propulsion interfaces are conceptual models, not real engineering simulators. AGI is described as hypothetical.

Spanish is the default language; English and Portuguese are available in settings. The accessible DOM interface contains dialogue, objectives, hints, evidence, achievements, settings, and mission selection. Phaser renders the world, movement, collision, and proximity interactions.

## Project layout

```text
src/core/save/             Versioned v2 saves and non-destructive v1 migration
src/core/input/            Shared semantic keyboard and touch actions
src/core/localization/     UI, story, and mission strings
src/game/                  Phaser bootstrap, scenes, mechanics, and world rendering
src/ui/                    Accessible DOM overlays and responsive styling
tests/                     Node built-in tests for save, input, localization, and mechanics
prototype.html, game.js     Preserved original Canvas prototype and source
assets/                    Unverified source assets; excluded from the build
dist/                      Generated static deployment output
```

Progress is stored locally under `infinity-lost-signal-v2`. The original `infinity-lost-signal-v1` value is retained during migration and is never deleted by a normal new-game reset. Mission progress and best ratings are saved; an interrupted mission restarts at its beginning.

## Assets and audio

Unverified downloaded art and audio are not integrated. The current playable world uses original Phaser-drawn vector scenery and character illustrations; final commissioned character artwork and licensed audio remain outstanding. The AudioManager respects activation, mute, and volume settings, but no music or sound effects are shipped yet.

## GitHub Pages

The `.github/workflows/pages.yml` workflow builds and publishes only `dist/`. Phaser is bundled locally; the game has no runtime CDN dependency. Configure the repository Actions variable `PAGES_BASE_PATH` to `/<actual-repository-name>/` for a project page, or `/` for a user page/custom domain. This workspace has no Git remote or repository slug, so the correct value and deployment status are not known here. The workflow currently listens for pushes to `main`.
