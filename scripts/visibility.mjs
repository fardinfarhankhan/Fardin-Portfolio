// Usage: node scripts/visibility.mjs show|hide|status
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../src/data/visibility.ts", import.meta.url);
const mode = process.argv[2] ?? "status";
let src = readFileSync(file, "utf8");
const flag = /^(\s+)(\w+): (true|false),$/gm;

if (mode === "show" || mode === "hide") {
  src = src.replace(flag, (_, indent, key) => `${indent}${key}: ${mode === "show"},`);
  writeFileSync(file, src);
}
for (const [, , key, value] of src.matchAll(flag)) {
  console.log(`${key.padEnd(18)} ${value === "true" ? "shown" : "hidden"}`);
}
