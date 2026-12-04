#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const EXPECTED_IDS = [
  "workday",
  "greenhouse",
  "lever",
  "ashby",
  "icims",
  "taleo",
  "successfactors",
  "smartrecruiters",
  "google-forms",
];

let errors = 0;
function fail(msg) {
  console.error("FAIL:", msg);
  errors++;
}
function ok(msg) {
  console.log("PASS:", msg);
}

// 1. Validate JSON & CSV matrix parity
const matrix = JSON.parse(fs.readFileSync(path.join(ROOT, "data/ats-matrix.json"), "utf8"));
const csvLines = fs
  .readFileSync(path.join(ROOT, "data/ats-matrix.csv"), "utf8")
  .trim()
  .split("\n");

if (!Array.isArray(matrix.platforms) || matrix.platforms.length !== EXPECTED_IDS.length) {
  fail(`Expected ${EXPECTED_IDS.length} platforms in data/ats-matrix.json, found ${matrix.platforms?.length}`);
}
if (csvLines.length !== EXPECTED_IDS.length + 1) {
  fail(`Expected ${EXPECTED_IDS.length + 1} lines in data/ats-matrix.csv, found ${csvLines.length}`);
}

const jsonIds = matrix.platforms.map((p) => p.id);
for (const id of EXPECTED_IDS) {
  if (!jsonIds.includes(id)) fail(`Missing platform id "${id}" in data/ats-matrix.json`);
  const guidePath = path.join(ROOT, `guides/${id}.md`);
  if (!fs.existsSync(guidePath) || fs.statSync(guidePath).size < 800) {
    fail(`Missing or thin guide: guides/${id}.md`);
  }
}
ok(`Verified all ${EXPECTED_IDS.length} ATS platform guides and JSON/CSV matrix parity`);

// 2. Verify checklists & internal markdown links
const CHECKLISTS = [
  "checklists/resume-ats-parsing-checklist.md",
  "checklists/candidate-pre-apply-kit.md",
];
for (const c of CHECKLISTS) {
  const full = path.join(ROOT, c);
  if (!fs.existsSync(full) || fs.statSync(full).size < 600) fail(`Missing or thin checklist: ${c}`);
}

const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
for (const linkMatch of readme.matchAll(/\]\((guides\/[^)]+|checklists\/[^)]+|data\/[^)]+|LICENSE|CONTRIBUTING\.md)\)/g)) {
  const rel = linkMatch[1];
  if (!fs.existsSync(path.join(ROOT, rel))) fail(`Broken internal README link: ${rel}`);
}
ok("Verified checklists and all internal Markdown links");

// 3. Copy-hygiene firewall across all files
const BANNED = [
  /free for job seekers/i,
  /\?utm_/i,
  /\bGST\b/i,
  /you press submit/i,
];
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file);
  if (rel === "scripts/validate.mjs") continue;
  const txt = fs.readFileSync(file, "utf8");
  for (const re of BANNED) {
    if (re.test(txt)) fail(`Copy-hygiene hit (${re}) in ${rel}`);
  }
  const stripped = txt.replace(/com\.highlisted\.app/gi, "");
  if (/highlisted/i.test(stripped)) fail(`Legacy brand mention in ${rel}`);
}
ok("Copy-hygiene firewall clean (0 violations)");

// 4. Verify live referenced Tivrin endpoints return HTTP 200
const LIVE_URLS = [
  "https://tivrin.com/extension",
  "https://tivrin.com/tools/jd-match",
  "https://tivrin.com/tools/cover-letter",
  "https://tivrin.com/tools/interview-prep",
  "https://tivrin.com/tools/resume-score",
  "https://tivrin.com/tools/offer-compare",
];
for (const url of LIVE_URLS) {
  const res = await fetch(url, { headers: { "user-agent": "tivrin-ats-guide-ci/1.0" } });
  if (!res.ok) fail(`Live URL returned HTTP ${res.status}: ${url}`);
}
ok(`Verified ${LIVE_URLS.length} live Tivrin career tool & extension endpoints`);

if (errors > 0) {
  console.error(`\nValidation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log("\nAll ATS Form Field Guide checks PASSED.");
