#!/usr/bin/env node
/**
 * dev-doctor: quick environment sanity check for this project.
 * Read-only. Prints architecture, node/yarn versions, and .env.local key
 * presence (key names only, never values).
 */
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const REQUIRED_ENV_KEYS = [
  "OAUTH_CLIENT_ID",
  "OAUTH_CLIENT_SECRET",
  "NEXT_PUBLIC_SITE_URL",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "GELATO_API_KEY",
];

// Optional keys: reported if absent but never fail the check.
const OPTIONAL_ENV_KEYS = [
  "SHOP_ENABLED", // "true" enables the shop; shop is hidden when absent
];

let failures = 0;
const ok = (label, detail) => console.log(`  ok   ${label}${detail ? ` (${detail})` : ""}`);
const fail = (label, detail) => {
  failures += 1;
  console.log(`  FAIL ${label}${detail ? ` (${detail})` : ""}`);
};

console.log("== dev-doctor ==");

// Architecture
const arch = process.arch;
ok("node arch", arch);
if (arch !== "arm64") {
  fail("node arch", `expected arm64, got ${arch} — default node on PATH may be x86_64`);
}

// Node version
ok("node version", process.version);

// Yarn: project expects Yarn 4 via packageManager field
const pkg = JSON.parse(readFileSync(path.join(process.cwd(), "package.json"), "utf8"));
const expectedYarn = (pkg.packageManager || "").replace(/^yarn@/, "");
try {
  const actual = execFileSync("yarn", ["--version"], { encoding: "utf8" }).trim();
  if (expectedYarn && actual !== expectedYarn) {
    fail("yarn version", `packageManager=${pkg.packageManager}, running ${actual}`);
  } else {
    ok("yarn version", actual);
  }
} catch {
  fail("yarn", "yarn not found on PATH");
}

// .env.local key presence (names only, never values)
const envPath = path.join(process.cwd(), ".env.local");
if (!existsSync(envPath)) {
  fail(".env.local", "file missing");
} else {
  const content = readFileSync(envPath, "utf8");
  const presentKeys = new Set(
    content
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#") && line.includes("="))
      .map((line) => line.slice(0, line.indexOf("=")).trim())
  );
  for (const key of REQUIRED_ENV_KEYS) {
    if (presentKeys.has(key)) ok(`env key ${key}`);
    else fail(`env key ${key}`, "missing from .env.local");
  }
  for (const key of OPTIONAL_ENV_KEYS) {
    if (presentKeys.has(key)) ok(`env key ${key} (optional)`);
    else ok(`env key ${key} (optional, absent — shop will be hidden)`);
  }
}

console.log(failures === 0 ? "\nAll checks passed." : `\n${failures} check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);