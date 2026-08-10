#!/usr/bin/env node
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node check_contrast.mjs <tokens.json>");
  process.exit(2);
}

const root = JSON.parse(fs.readFileSync(file, "utf8"));
const tokens = new Map();
function walk(node, path = []) {
  if (!node || typeof node !== "object" || Array.isArray(node)) return;
  if (Object.hasOwn(node, "$value")) {
    tokens.set(path.join("."), node.$value);
    return;
  }
  for (const [key, value] of Object.entries(node)) {
    if (!key.startsWith("$")) walk(value, [...path, key]);
  }
}
walk(root);

function resolve(name, trail = []) {
  if (trail.includes(name)) throw new Error(`Alias cycle at ${name}`);
  if (!tokens.has(name)) throw new Error(`Unknown token ${name}`);
  const value = tokens.get(name);
  const match = typeof value === "string" && value.match(/^\{([^}]+)\}$/);
  return match ? resolve(match[1], [...trail, name]) : value;
}
function rgb(hex) {
  const match = typeof hex === "string" && hex.match(/^#([0-9a-f]{6})$/i);
  if (!match) throw new Error(`Expected 6-digit hex color, received ${JSON.stringify(hex)}`);
  return [0, 2, 4].map(i => parseInt(match[1].slice(i, i + 2), 16) / 255);
}
function luminance(hex) {
  return rgb(hex).map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
}
function ratio(a, b) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

const pairs = root.$extensions?.contrastPairs ?? [];
if (!pairs.length) console.warn("WARN No $extensions.contrastPairs declared.");
let failed = 0;
for (const pair of pairs) {
  try {
    const result = ratio(resolve(pair.foreground), resolve(pair.background));
    const pass = result >= pair.minimum;
    if (!pass) failed++;
    console.log(`${pass ? "PASS" : "FAIL"} ${pair.name}: ${result.toFixed(2)}:1 (minimum ${pair.minimum}:1)`);
  } catch (error) {
    failed++;
    console.error(`ERROR ${pair.name ?? "Unnamed pair"}: ${error.message}`);
  }
}
process.exit(failed ? 1 : 0);
