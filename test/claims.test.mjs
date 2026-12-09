import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function filesIn(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) filesIn(full, out);
    else if (/\.(tsx?|mjs|css|md)$/.test(name)) out.push(full);
  }
  return out;
}

const forbidden = [
  /trusted by/i,
  /DIU (selected|endorsed|certified)/i,
  /FedRAMP (authorized|certified|ready)/i,
  /CMMC (level|certified)/i,
  /we have an Authority to Operate/i,
];

test("public copy does not make forbidden claims", () => {
  const hits = [];
  for (const file of filesIn(path.join(root, "src"))) {
    const text = readFileSync(file, "utf8");
    for (const pattern of forbidden) {
      if (pattern.test(text)) hits.push(`${path.relative(root, file)} matches ${pattern}`);
    }
  }
  assert.deepEqual(hits, []);
});
