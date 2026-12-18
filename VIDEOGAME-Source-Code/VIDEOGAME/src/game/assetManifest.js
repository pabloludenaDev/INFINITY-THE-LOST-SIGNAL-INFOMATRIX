const GAME_ASSETS = [
  ["image", "factory-floor", "game-assets/factory-floor.png"],
  ["image", "factory-floor-alt", "game-assets/factory-floor-alt.png"],
  ["image", "factory-floor-mark", "game-assets/factory-floor-mark.png"],
  ["image", "mars-terrain-rock-01", "game-assets/mars-terrain-rock-01.png"],
  ["image", "mars-terrain-rock-05", "game-assets/mars-terrain-rock-05.png"],
  ["image", "mars-ground-tile", "game-assets/mars-ground-tile.png"],
  ["image", "ambient-robot-blue", "game-assets/robot-blue.png"],
  ["image", "ambient-robot-green", "game-assets/robot-green.png"],
  ["image", "ui-panel-glass", "game-assets/ui-panel-glass.png"],
  ["image", "shooter-background", "game-assets/shooter-background.png"],
  ["image", "shooter-player-blue", "game-assets/shooter-player-blue.png"],
  ["image", "shooter-enemy-red", "game-assets/shooter-enemy-red.png"],
  ["image", "shooter-enemy-green", "game-assets/shooter-enemy-green.png"],
  ["image", "shooter-laser-blue", "game-assets/shooter-laser-blue.png"],
  ["image", "shooter-laser-red", "game-assets/shooter-laser-red.png"],
  ...Array.from({ length: 5 }, (_, index) => [
    "image",
    `shooter-explosion-${String(index).padStart(2, "0")}`,
    `game-assets/shooter-explosion-${String(index).padStart(2, "0")}.png`
  ]),
  ...Array.from({ length: 25 }, (_, index) => [
    "image",
    `accident-smoke-${String(index).padStart(2, "0")}`,
    `game-assets/smoke-${String(index).padStart(2, "0")}.png`
  ]),
  ["audio", "main-theme", "game-assets/main-theme.mp3"],
  ["audio", "ui-click", "game-assets/ui-click.ogg"],
  ["audio", "ui-confirm", "game-assets/ui-confirm.ogg"],
  ["audio", "mission-complete", "game-assets/mission-complete.ogg"],
  ["audio", "sci-fi-ambience", "game-assets/sci-fi-ambience.ogg"],
  ["audio", "space-ambience", "game-assets/space-ambience.ogg"],
  ["audio", "metal-impact", "game-assets/metal-impact.ogg"]
].map(([type, key, url]) => Object.freeze({ type, key, url }));

export const ASSET_MANIFEST = Object.freeze(GAME_ASSETS);

export function resolveAssetUrl(path, baseUrl = "/") {
  if (typeof path !== "string" || path.trim() === "" || path.includes("\\")) {
    throw new TypeError("Asset paths must be non-empty relative paths.");
  }
  if (/^[a-z][a-z\d+.-]*:/i.test(path) || path.startsWith("//")) {
    throw new TypeError("Asset paths must be same-origin relative paths.");
  }
  if (typeof baseUrl !== "string" || !baseUrl.startsWith("/") || baseUrl.startsWith("//")) {
    throw new TypeError("The asset base URL must be a same-origin path.");
  }
  const relativePath = path.replace(/^\/+/, "");
  const segments = relativePath.split("/");
  if (segments.some((segment) => !segment || segment === "." || segment === "..")) {
    throw new TypeError("Asset paths cannot contain empty or traversing segments.");
  }
  const normalizedBase = `/${baseUrl.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
  return `${normalizedBase}${relativePath}`;
}

export function assetUrl(path) {
  return resolveAssetUrl(path, import.meta.env?.BASE_URL ?? "/");
}

export async function loadAssetManifest(scene, manifest, onProgress = () => {}) {
  if (!Array.isArray(manifest)) throw new TypeError("Asset manifest must be an array.");
  if (manifest.length === 0) {
    onProgress(1);
    return [];
  }

  const keys = new Set();
  for (const asset of manifest) {
    if (!asset || typeof asset.key !== "string" || !asset.key || typeof asset.url !== "string") {
      throw new TypeError("Every asset requires a non-empty key and URL.");
    }
    if (keys.has(asset.key)) throw new Error(`Duplicate asset key "${asset.key}".`);
    if (!["image", "audio", "spritesheet"].includes(asset.type)) {
      throw new TypeError(`Unsupported asset type "${asset.type}".`);
    }
    keys.add(asset.key);
  }

  return new Promise((resolve, reject) => {
    const failures = [];
    scene.load.on("progress", onProgress);
    scene.load.on("loaderror", (file) => failures.push(`${file.key}: ${file.src}`));
    scene.load.once("complete", () => {
      scene.load.off("progress", onProgress);
      if (failures.length) reject(new Error(failures.join("\n")));
      else resolve([...keys]);
    });

    for (const asset of manifest) {
      const url = assetUrl(asset.url);
      if (asset.type === "image") scene.load.image(asset.key, url);
      else if (asset.type === "audio") scene.load.audio(asset.key, url);
      else scene.load.spritesheet(asset.key, url, asset.frameConfig);
    }
    scene.load.start();
  });
}
