#!/usr/bin/env node
/**
 * deps-outdated: read-only report of dependency updates.
 * Fetches latest versions from the npm registry and compares against
 * declared ranges in package.json. Never installs anything.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

const pkg = JSON.parse(readFileSync(path.join(process.cwd(), "package.json"), "utf8"));
const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

async function latestVersion(name) {
  const res = await fetch(`https://registry.npmjs.org/${encodeURIComponent(name)}/latest`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.version;
}

const semverGte = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
};

let outdated = 0;
const rows = [];
for (const [name, range] of Object.entries(deps)) {
  let latest;
  try {
    latest = await latestVersion(name);
  } catch (err) {
    rows.push(`${name}  ${range}  -> ? (${err.message})`);
    continue;
  }
  const declared = range.replace(/^[\^~>=<]*/, "");
  const behind = semverGte(declared, latest) < 0;
  if (behind) {
    outdated += 1;
    rows.push(`${name}  ${range}  -> ${latest}  (outdated)`);
  } else {
    rows.push(`${name}  ${range}  -> ${latest}`);
  }
}

console.log("== deps-outdated (read-only) ==");
for (const row of rows) console.log(`  ${row}`);
console.log(`\n${outdated} of ${Object.keys(deps).length} dependencies have newer versions on the registry.`);
console.log("To update: yarn up -R <pkg>  (or yarn npm audit for security advisories)");