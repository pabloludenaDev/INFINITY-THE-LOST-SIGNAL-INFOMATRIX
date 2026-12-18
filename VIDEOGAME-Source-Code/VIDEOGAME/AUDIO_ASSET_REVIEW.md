# Audio Asset Review

**Review date:** 2026-12-17  
**Production status:** No audio files are approved or integrated. The incomplete `.crdownload` is explicitly excluded.

## Inventory

The expanded `assets/AUDIO/` folder contains 405 files: 389 OGG, 4 WAV, 3 MP3, 8 URL shortcuts, and 1 INI file. Seven additional OGG files are in the art tree. There are no ZIP archives or `.crdownload` files in the current workspace, so original archives could not be inspected or re-extracted. `AUDIO_PACK_CONTENTS.csv` lists every file in the expanded audio folder.

`AUDIO_ASSET_REGISTER.csv` records 402 playable candidates (including the seven OGG files from the art tree), plus a separate rejected row for the previously observed but now absent incomplete download. It records exact path, source, URL, license evidence, attribution, format, file size, duration when decodable, channels, sample rate, bit depth where available, proposed use, and status. OGG durations are derived from container headers/granule positions; MP3 durations are frame-based estimates. All records say the files were **not auditioned**.

One apparent WAV is an AppleDouble resource-fork file, not audio, and is excluded from the playable register:

`assets/AUDIO/music/zander_noriega-fight_them_until_we_cant/__MACOSX/._Zander Noriega - Fight Them Until We Cant.wav`

The temporary review directory also contains `AUDIO_REVIEW_LIST.txt`, which flags the playable files for listening and license/source review.

## Findings and status

- **Kenney sound packs:** 396 candidate files have a CC0 1.0 basis under Kenney's published asset-page policy. They remain pending audition, visual/story fit, mix, and final human approval. Exact product URLs and original per-pack license files are not retained.
- **Qvantor — “sci-fi-computer-room-ambience”**: CC0 1.0 was identified on the Freesound item record in the prior review. WAV metadata: 32.013 seconds, 48 kHz, 24-bit, stereo. Pending audition; not integrated. https://freesound.org/s/883500/
- **SieuAmThanh — “phong-nang-luong-4”**: WAV metadata: 15 seconds, 44.1 kHz, 32-bit, stereo. The source is identifiable, but the current item-page request returned HTTP 403 and the exact license could not be established. Pending license verification and audition; do not publish. https://freesound.org/s/609255/
- **Zander Noriega music** (MP3 and WAV): creator name appears in filenames only; no source URL or license evidence is retained. Pending provenance, license verification, and audition; do not publish.
- **“the_field_of_dreams.mp3”**: creator/source/license are not established by the filename or project evidence. Pending verification; do not publish.
- **Kaino “8-bit Explosion 2”**: creator name appears in the filename only; source URL/license are not retained. Pending verification and age-appropriate audition; do not publish.
- **Benbojangles desert wind**: an incomplete `457159__benbojangles__desert-binaural-wind.wav.crdownload` was observed in an earlier state but is absent now. It is not a WAV asset, was not copied or integrated, and is explicitly rejected. The item URL is https://freesound.org/people/Benbojangles/sounds/457159/; license remains unverified.

The online audio source was not auditioned in this review environment. No file was selected for dialogue, music, ambience, UI, or world effects in the Phaser build.
