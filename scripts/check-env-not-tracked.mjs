#!/usr/bin/env node
/**
 * Fails if any env/secret file is staged or tracked by git.
 * Run before push: npm run check:secrets
 */
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

const BLOCKED = [
  /^\.env$/,
  /^\.env\.local$/,
  /^\.env\..+\.local$/,
  /^\.env\.(development|production|test)\.local$/,
  /^credentials\.json$/,
  /^secrets\.json$/,
  /^serviceAccount.*\.json$/,
];

function isBlocked(path) {
  const name = path.replace(/\\/g, "/").split("/").pop() ?? path;
  if (name === ".env.example") return false;
  if (name.startsWith(".env") && name !== ".env.example") return true;
  return BLOCKED.some((re) => re.test(name));
}

function gitLines(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8" })
      .trim()
      .split("\n")
      .filter(Boolean);
  } catch {
    return [];
  }
}

if (!existsSync(".git")) {
  console.log("check:secrets — no .git yet; .gitignore is configured for env files.");
  process.exit(0);
}

const tracked = gitLines("git ls-files");
const staged = gitLines("git diff --cached --name-only");

const leaks = [...new Set([...tracked, ...staged])].filter(isBlocked);

if (leaks.length > 0) {
  console.error("\n❌ Secret/env files must NOT be committed:\n");
  leaks.forEach((f) => console.error(`   - ${f}`));
  console.error("\nRemove with: git rm --cached <file>\n");
  process.exit(1);
}

console.log("✓ No .env or secret files are tracked or staged.");
