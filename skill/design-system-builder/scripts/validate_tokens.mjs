#!/usr/bin/env node
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node validate_tokens.mjs <tokens.json>");
  process.exit(2);
}

const root = JSON.parse(fs.readFileSync(file, "utf8"));
const tokens = new Map();
const errors = [];
const warnings = [];

function walk(node, path = [], inheritedType) {
  if (!node || typeof node !== "object" || Array.isArray(node)) return;
  const type = node.$type ?? inheritedType;
  if (Object.hasOwn(node, "$value")) {
    const name = path.join(".");
    if (!name || !/^[a-z0-9]+(?:-?[a-z0-9]+)*(?:\.[a-z0-9]+(?:-?[a-z0-9]+)*)*$/.test(name)) {
      errors.push(`Invalid token path: ${name || "<root>"}`);
    }
    if (!type) warnings.push(`Token has no $type: ${name}`);
    tokens.set(name, node.$value);
    return;
  }
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    walk(value, [...path, key], type);
  }
}

walk(root);

const aliasPattern = /^\{([^}]+)\}$/;
for (const [name, value] of tokens) {
  if (typeof value !== "string") continue;
  const match = value.match(aliasPattern);
  if (match && !tokens.has(match[1])) errors.push(`Broken alias: ${name} -> ${match[1]}`);
}

function resolve(name, trail = []) {
  if (trail.includes(name)) {
    errors.push(`Alias cycle: ${[...trail, name].join(" -> ")}`);
    return;
  }
  const value = tokens.get(name);
  const match = typeof value === "string" ? value.match(aliasPattern) : null;
  if (match) resolve(match[1], [...trail, name]);
}

for (const name of tokens.keys()) resolve(name);
for (const warning of warnings) console.warn(`WARN ${warning}`);
for (const error of [...new Set(errors)]) console.error(`ERROR ${error}`);
console.log(`${tokens.size} tokens checked; ${errors.length} error(s); ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
