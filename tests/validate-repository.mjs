import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillRoot = path.join(repositoryRoot, "skill", "design-system-builder");
const skillFile = path.join(skillRoot, "SKILL.md");

const requiredFiles = [
  "SKILL.md",
  "agents/openai.yaml",
  "assets/decision-record-template.json",
  "assets/token-template.json",
  "scripts/validate_tokens.mjs",
  "scripts/check_contrast.mjs",
  "scripts/generate_css_variables.mjs",
];

for (const relativePath of requiredFiles) {
  assert.ok(fs.existsSync(path.join(skillRoot, relativePath)), `Missing ${relativePath}`);
}

const skill = fs.readFileSync(skillFile, "utf8");
const frontmatter = skill.match(/^---\n([\s\S]*?)\n---/);
assert.ok(frontmatter, "SKILL.md must begin with YAML frontmatter");
assert.match(frontmatter[1], /^name:\s*design-system-builder\s*$/m);
assert.match(frontmatter[1], /^description:\s*\S.+$/m);

const localLinks = [...skill.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)]
  .map(([, target]) => target)
  .filter(target => !target.includes("://") && !target.startsWith("#"));

for (const target of localLinks) {
  assert.ok(fs.existsSync(path.resolve(skillRoot, target)), `Broken SKILL.md link: ${target}`);
}

const tokenFile = path.join(skillRoot, "assets", "token-template.json");
const scripts = path.join(skillRoot, "scripts");
const generatedCss = path.join(os.tmpdir(), `design-system-builder-${process.pid}.css`);

execFileSync(process.execPath, [path.join(scripts, "validate_tokens.mjs"), tokenFile], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(scripts, "check_contrast.mjs"), tokenFile], { stdio: "inherit" });
execFileSync(process.execPath, [path.join(scripts, "generate_css_variables.mjs"), tokenFile, generatedCss], { stdio: "inherit" });

const css = fs.readFileSync(generatedCss, "utf8");
assert.match(css, /--color-semantic-action-primary:/);
fs.unlinkSync(generatedCss);

console.log("Repository validation passed.");
