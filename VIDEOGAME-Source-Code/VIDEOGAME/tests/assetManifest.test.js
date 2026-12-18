import test from "node:test";
import assert from "node:assert/strict";
import { assetUrl, loadAssetManifest, resolveAssetUrl } from "../src/game/assetManifest.js";

function fakeLoader() {
  const handlers = new Map();
  const onceHandlers = new Map();
  return {
    errors: [],
    on(name, callback) { handlers.set(name, callback); },
    once(name, callback) { onceHandlers.set(name, callback); },
    off(name) { handlers.delete(name); },
    image() {},
    audio() {},
    spritesheet() {},
    start() {
      for (const error of this.errors) handlers.get("loaderror")?.(error);
      onceHandlers.get("complete")?.();
    }
  };
}

test("empty approved asset manifests complete without a loader request", async () => {
  const progress = [];
  const loaded = await loadAssetManifest({}, [], (value) => progress.push(value));
  assert.deepEqual(loaded, []);
  assert.deepEqual(progress, [1]);
});

test("missing assets are reported as load errors", async () => {
  const loader = fakeLoader();
  loader.errors.push({ key: "missing", src: "/assets/missing.png" });
  await assert.rejects(
    loadAssetManifest({ load: loader }, [{ type: "image", key: "missing", url: "/assets/missing.png" }]),
    /missing: \/assets\/missing\.png/
  );
});

test("asset URLs resolve at the site root and repository subpaths", () => {
  assert.equal(resolveAssetUrl("art/sky.svg", "/"), "/art/sky.svg");
  assert.equal(resolveAssetUrl("art/sky.svg", "/student-game/"), "/student-game/art/sky.svg");
  assert.equal(assetUrl("art/sky.svg"), "/art/sky.svg");
});

test("asset URL helper rejects external URLs and path traversal", () => {
  assert.throws(() => resolveAssetUrl("https://example.test/asset.svg", "/"), /relative paths/);
  assert.throws(() => resolveAssetUrl("../asset.svg", "/"), /traversing segments/);
  assert.throws(() => resolveAssetUrl("asset.svg", "https://cdn.test/"), /same-origin/);
});
