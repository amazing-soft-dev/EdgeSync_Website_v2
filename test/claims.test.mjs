import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("package name is edgesync-website", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.name, "edgesync-website");
});
