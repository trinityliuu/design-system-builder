#!/usr/bin/env node
import fs from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input) {
  console.error("Usage: node generate_css_variables.mjs <tokens.json> [output.css]");
  process.exit(2);
}

const root = JSON.parse(fs.readFileSync(input, "utf8"));
const lines = [];
const cssName = path => path.map(part => part.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()).join("-");
function cssValue(value) {
  if (typeof value === "string") {
    const alias = value.match(/^\{([^}]+)\}$/);
    return alias ? `var(--${cssName(alias[1].split("."))})` : value;
  }
  if (value && typeof value === "object" && "value" in value && "unit" in value) {
    return `${value.value}${value.unit}`;
  }
  if (Array.isArray(value) && value.length === 4 && value.every(item => typeof item === "number")) {
    return `cubic-bezier(${value.join(", ")})`;
  }
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return null;
}
function emitValue(path, value) {
  const rendered = cssValue(value);
  if (rendered !== null) {
    lines.push(`  --${cssName(path)}: ${rendered};`);
    return;
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, nested] of Object.entries(value)) emitValue([...path, key], nested);
    return;
  }
  console.warn(`WARN Skipped unsupported value at ${path.join(".")}`);
}
function walk(node, path = []) {
  if (!node || typeof node !== "object" || Array.isArray(node)) return;
  if (Object.hasOwn(node, "$value")) {
    emitValue(path, node.$value);
    return;
  }
  for (const [key, value] of Object.entries(node)) {
    if (!key.startsWith("$")) walk(value, [...path, key]);
  }
}
walk(root);
const css = `:root {\n${lines.join("\n")}\n}\n`;
if (output) fs.writeFileSync(output, css);
else process.stdout.write(css);
