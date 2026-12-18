# Art Asset Review

**Review date:** 2026-12-17  
**Scope:** Expanded files under `assets/ART/` and the existing `assets/infinity-mark.svg`  
**Production status:** No art-pack files or the legacy mark are approved or integrated into the Phaser build.

## What was inspected

The current workspace contains expanded asset folders, not the original ZIP archives. A recursive search found **zero ZIP archives**, **zero `.crdownload` files**, and **zero retained per-pack `License.txt` files**. Therefore the original archives and their archive-level contents could not be enumerated or re-extracted. The current expanded directory contents are listed individually in `ART_PACK_CONTENTS.csv`; the visual-asset register is `ART_ASSET_REGISTER.csv`.

The expanded art tree contains 2,871 files:

| Format | Count |
|---|---:|
| PNG | 2,433 |
| SVG | 382 |
| TTF | 4 |
| DB, XML, SWF, URL, TMX, TXT, TSX, HTML | 52 |

The visual register has 2,820 rows: all PNG/SVG/font candidates plus the legacy `assets/infinity-mark.svg`. The other files are included in the complete pack-contents list but are metadata, previews, legacy formats, or data rather than independently usable visual assets.

For PNGs, the register records dimensions, bit depth, color type, whether an alpha channel or transparency chunk is indicated, and APNG frame count. Alpha-channel presence is not a pixel-by-pixel opacity measurement. Sprite-sheet/atlas hints use filenames and dimensions only; frame boundaries and animation order have not been inferred. SVG dimensions/viewBoxes are recorded when present.

## Visual review and disposition

The candidate previews are mostly bright, flat, isometric, or low-resolution pixel-art assets. They do not match the requested cinematic, illustrated game direction. Specific findings:

- The generic platformer character pack depicts rounded cartoon figures and is **rejected for Carlos and John**. No generic sprite has been assigned to either character.
- The sketch-desert preview depicts an isometric settlement with green vegetation; it is **rejected as Mars environment art**.
- The industrial, roguelike, RTS, and tiny-factory tile collections have a flat/pixel-art style mismatch and are **rejected for final scenes**.
- The space-shooter sprites are **rejected as INFINITY spacecraft art**; they cannot establish the consistent ship designs required by the story.
- Simple-space symbols and planet sprites remain **pending approval for small schematic/map use only**.
- Robot sprites remain **pending optional prop review only**; they are not character substitutes.
- The colorful smoke atlas remains **pending technical/effects review**, including transparency, frame layout, and age-appropriate use.
- The UI pack remains **pending visual approval** and cannot replace semantic, accessible DOM controls.
- Alien/UFO assets are **rejected for narrative fit**.
- Pack preview images are review references, not runtime artwork.

Asset-level decisions are recorded in the CSV; the register currently has 1,416 rejected rows and 1,404 pending rows. There are no approved art assets. The legacy `assets/infinity-mark.svg` has no creator/license metadata; it is pending provenance verification and is excluded from the new production build. It remains in the preserved prototype source.

## Provenance and license evidence

The pack directory names identify the Kenney packs, and the available preview imagery includes CC0 markings. Kenney's official support page states that assets on its asset pages are public-domain **CC0 1.0**, attribution is not required, and the Kenney logo must not be used separately:

- https://kenney.nl/support
- https://creativecommons.org/publicdomain/zero/1.0/

The only retained `Overview.html` is for the Sketch Desert pack and names Kenney and CC0 1.0. Generic Kenney links are present in `.url` files, but exact original product-page URLs and the original per-pack license files are missing. The CSV records the official source index and this evidence gap for each pack asset; it does not invent exact product URLs.

## Temporary contact sheet

Twenty-four representative preview/spritesheet candidates were copied to a temporary review folder and placed in an HTML contact sheet. They are review-only and are not in the project or `dist/`:

`C:\Users\USUARI~1\AppData\Local\Temp\VIDEOGAME-asset-review-stage2\ART_CONTACT_SHEET.html`

Copied candidates are under that directory's `visual-candidates/` subfolder. No candidate was approved through the contact sheet.

## Next asset gate

Before any art integration, obtain/restore original pack archives or product-page evidence, approve the selected pack and composition, define an original and consistent Carlos/John design, inspect atlas metadata and alpha behavior, and select only the exact approved files for the production manifest.
