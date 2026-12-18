# Licensing and Provenance Risk Report

**Review date:** 2026-12-17  
**Release gate:** Do not publish unverified assets. No reviewed art-pack or audio asset is integrated into the Phaser build.

## High-priority unresolved risks

| Asset or group | Evidence found | Risk / required action |
|---|---|---|
| Expanded Kenney art and audio packs | Pack names and some preview/overview CC0 markings; Kenney support says assets on its asset pages are CC0 1.0 and attribution is not required. Generic Kenney URLs exist. | Original ZIPs, exact product URLs, and per-pack `License.txt` files are absent. Retain the support-page evidence and obtain exact pack provenance before release. Visual approval is also outstanding. Do not copy pack preview images or the Kenney logo into the game. |
| Legacy `assets/infinity-mark.svg` | Existing prototype references the SVG; it contains no creator, license, or source metadata. | **License/provenance unknown.** It is recorded as pending and excluded from the new production build. Keep only in legacy source until its creator/rights are confirmed. |
| SieuAmThanh Freesound WAV | Creator, title, URL, and technical metadata identified; current page access returned HTTP 403. | Exact license/attribution requirements are unknown. Do not publish until verified. |
| Zander Noriega MP3/WAV | Creator name appears in local filenames only. | Original source, license, attribution, and permission to redistribute are unknown. Do not publish. |
| `the_field_of_dreams.mp3` | No reliable creator/source/license evidence in the project. | High provenance risk. Do not publish. |
| Kaino “8-bit Explosion 2” MP3 | Creator name appears in the filename only. | Source and redistribution license are unknown; suitability is unaudited. Do not publish. |
| Benbojangles partial download | Previously observed `.crdownload`, absent from current workspace; Freesound item identified but license not established. | Incomplete, unusable file. Explicitly rejected and excluded regardless of any future license finding. |

## Evidence and archive limitations

- A recursive inventory found **no ZIP archives**, **no `.crdownload` files**, and **no retained per-pack `License.txt` files** in the project at baseline. The currently expanded files are enumerated in `ART_PACK_CONTENTS.csv` and `AUDIO_PACK_CONTENTS.csv`.
- Because original archives are absent, this review cannot verify their complete internal contents or restore archive-level license evidence. Do not infer the contents of missing archives.
- The two license folders under `assets/LICENCES/` were empty at baseline.
- Kenney's support statement is verifiable at https://kenney.nl/support. It establishes the general policy for assets on Kenney asset pages, but does not restore the missing exact source URL or original license file for each downloaded pack.
- Qvantor's item page was identified as CC0 1.0 in the prior review; the audio is still unauditioned and is not approved for integration.

## Production safeguards implemented

- The Phaser asset manifest is empty until assets pass both license and visual approval.
- Vite publishes only the new app entry and local bundled code; it excludes the expanded art/audio trees, the legacy prototype page, contact sheets, registers, and source archives.
- The legacy brand mark is not referenced by the new app or production HTML.
- No runtime CDN asset or audio dependency is required.

**Current approved third-party art/audio count: 0.** Reassess this report when exact asset files and supporting license evidence are selected for integration.
