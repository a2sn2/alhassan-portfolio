#!/usr/bin/env node

/**
 * Deterministic Release Documentation & Metric Baseline Verification Script
 *
 * Combines full granular assertions (48 legacy checks modernized + dynamic runtime,
 * CI, security header, and codebase ground-truth checks) with zero weakened coverage.
 */

import * as fs from "fs";
import * as path from "path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const ROOT_DIR = process.cwd();
const failures = [];
let passedChecks = 0;

function check(description, condition, failureMessage) {
  if (condition) {
    passedChecks++;
    console.log(`  ✓ ${description}`);
  } else {
    failures.push(`${description}: ${failureMessage}`);
    console.error(`  ❌ ${description}: ${failureMessage}`);
  }
}

function readUtf8(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), "utf8");
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT_DIR, relPath));
}

function countPlaywrightTests(dirRel) {
  if (dirRel === "tests/e2e") {
    // Discovery expands locale-parameterized tests without launching a browser.
    const require = createRequire(import.meta.url);
    const listing = JSON.parse(execFileSync(process.execPath, [
      require.resolve("@playwright/test/cli"), "test", "--list", "--reporter=json",
      "--config=playwright.config.ts",
    ], { cwd: ROOT_DIR, env: { ...process.env, CI: "true" }, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 }));
    const countSuite = (suite) => (suite.specs || []).reduce((count, spec) => count + spec.tests.length, 0)
      + (suite.suites || []).reduce((count, child) => count + countSuite(child), 0);
    return listing.suites.reduce((count, suite) => count + countSuite(suite), 0);
  }
  const dir = path.join(ROOT_DIR, dirRel);
  if (!fs.existsSync(dir)) return 0;
  let total = 0;
  for (const entry of fs.readdirSync(dir)) {
    if (!entry.endsWith(".spec.ts")) continue;
    const content = fs.readFileSync(path.join(dir, entry), "utf8");
    const matches = content.match(/^\s*test\(/gm) || [];
    total += matches.length;
  }
  return total;
}

console.log("============================================================");
console.log("📚 VERIFYING RELEASE DOCUMENTATION & METRIC BASELINES");
console.log("============================================================\n");

// -------------------------------------------------------------
// Derive ground-truth metrics dynamically from repository source
// -------------------------------------------------------------
const pkg = JSON.parse(readUtf8("package.json"));
const nextVersion = pkg.dependencies?.next;
const nvmrcNode = readUtf8(".nvmrc").trim();
const ciWorkflow = readUtf8(".github/workflows/ci.yml");
const webkitWorkflow = readUtf8(".github/workflows/iphone-webkit.yml");
const nextConfigContent = readUtf8("next.config.ts");

const appProjectsContent = readUtf8("src/content/projects.ts");
const presentationProjectCount = (appProjectsContent.match(/^\s*id:\s*["'][a-z0-9-]+["']/gm) || []).length;

const cvProjectsContent = readUtf8("src/content/cv/projects.ts");
const cvProjectCount = (cvProjectsContent.match(/^\s*slug:\s*["'][a-z0-9-]+["']/gm) || []).length;

const e2eSpecContent = readUtf8("tests/e2e/portfolio.spec.ts");
const legacyTcMatches = e2eSpecContent.match(/test\("TC-\d+/g) || [];
const e2eTestCount = countPlaywrightTests("tests/e2e");
const webkitSmokeTestCount = countPlaywrightTests("tests/compatibility");
const publicRouteCount = presentationProjectCount * 3 + 18;

// -------------------------------------------------------------
// 1. ROOT README (README.md) — Granular checks
// -------------------------------------------------------------
console.log("▶ [1/9] Verifying Root README.md Release Metrics...");
const readmeContent = readUtf8("README.md");

check(
  `README: Next.js badge matches package.json (${nextVersion})`,
  readmeContent.includes(`Next.js-${nextVersion}`),
  `Expected Next.js-${nextVersion} badge in README.md`
);
check(
  `README: ${publicRouteCount} public indexable routes documented in build command`,
  readmeContent.includes(`${publicRouteCount} public/indexable portfolio routes`),
  `Expected "${publicRouteCount} public/indexable portfolio routes" not found in README.md`
);
check(
  "README: 76 static output routes documented in build command",
  readmeContent.includes("76 static output routes generated"),
  'Expected "76 static output routes generated" not found in README.md'
);
check(
  `README: ${e2eTestCount}/${e2eTestCount} E2E tests documented in test command`,
  readmeContent.includes(`${e2eTestCount}/${e2eTestCount} tests`),
  `Expected "${e2eTestCount}/${e2eTestCount} tests" not found in README.md`
);
check(
  `README: ${publicRouteCount} public routes documented in verify:production`,
  readmeContent.includes(`${publicRouteCount} public routes`),
  `Expected "${publicRouteCount} public routes" not found in verify:production line in README.md`
);
check(
  "README: 96 responsive combinations documented in verify:production",
  readmeContent.includes("96 combinations"),
  'Expected "96 combinations" not found in README.md'
);
check(
  "README: 24 visual routes documented in verify:visual-parity",
  readmeContent.includes("24 routes x 5 viewports") || readmeContent.includes("24 Canonical Routes"),
  "Expected 24 visual routes specification not found in README.md"
);
check(
  "README: 240 static screenshot pairs documented",
  readmeContent.includes("240 Static Screenshot Pairs") || readmeContent.includes("240 static"),
  "Expected 240 static screenshot pairs not found in README.md"
);
check(
  "README: 15 interactive states documented",
  readmeContent.includes("15 Interactive States") || readmeContent.includes("15 interactive"),
  "Expected 15 interactive states not found in README.md"
);
check(
  "README: 255 total visual parity pairs documented",
  readmeContent.includes("255 Total Visual Parity Pairs") || readmeContent.includes("255 pairs"),
  "Expected 255 total visual parity pairs not found in README.md"
);
check(
  "README: foundationkit-dotnet included in visual routes list",
  readmeContent.includes("/projects/foundationkit-dotnet"),
  "Expected /projects/foundationkit-dotnet not found in visual routes in README.md"
);
check(
  "README: verify:release-docs command listed in verification suite",
  readmeContent.includes("npm run verify:release-docs"),
  'Expected "npm run verify:release-docs" not found in README.md'
);
check(
  "README: Production URL points to custom domain https://www.engalhassanalshami.com",
  readmeContent.includes("Production URL: [https://www.engalhassanalshami.com](https://www.engalhassanalshami.com)"),
  "Expected custom domain in Production URL link in README.md"
);

// Individual stale metrics guards in README
for (const [label, pattern] of [
  ["Zero stale 66 public routes references", "66 public routes"],
  ["Zero stale 66 public/indexable routes references", "66 public/indexable portfolio routes"],
  ["Zero stale 74 static output routes references", "74 static output routes"],
  ["Zero stale 49/49 E2E tests references", "49/49 tests"],
  ["Zero stale 60/60 E2E tests references", "60/60 tests"],
  ["Zero stale 62/62 E2E tests references", "62/62 tests"],
  ["Zero stale 63/63 E2E tests references", "63/63 tests"],
  ["Zero stale 64/64 E2E tests references", "64/64 tests"],
  ["Zero stale 21 Canonical Routes references", "21 Canonical Routes"],
  ["Zero stale 21 routes x 5 viewports references", "21 routes x 5 viewports"],
  ["Zero stale 210 static pairs references", "210 Static Screenshot Pairs"],
  ["Zero stale 225 visual pairs references", "225 Total Visual Parity Pairs"],
]) {
  check(`README: ${label}`, !readmeContent.includes(pattern), `Stale "${pattern}" found in README.md`);
}

// -------------------------------------------------------------
// 2. EVIDENCE HUB README (docs/evidence/README.md)
// -------------------------------------------------------------
console.log("\n▶ [2/9] Verifying Evidence Hub README (docs/evidence/README.md)...");
const evidenceReadmeContent = readUtf8("docs/evidence/README.md");

check(
  "Evidence README: Documents 17 portfolio project evidence records",
  evidenceReadmeContent.includes("17 Portfolio project evidence records") ||
    evidenceReadmeContent.includes("17 projects: 16 CV projects + FoundationKit"),
  "Expected 17 portfolio project evidence records not documented in docs/evidence/README.md"
);
check(
  "Evidence README: Lists foundationkit-dotnet in directory tree",
  evidenceReadmeContent.includes("foundationkit-dotnet/"),
  "Expected foundationkit-dotnet/ not found in directory structure in docs/evidence/README.md"
);
check(
  "Evidence README: Differentiates 16 CV projects from FoundationKit",
  evidenceReadmeContent.includes("16 CV") && evidenceReadmeContent.includes("FoundationKit"),
  "Expected distinction between 16 CV projects and FoundationKit not found in docs/evidence/README.md"
);
check(
  "Evidence README: Credential breakdown precisely specifies 22 verified, 3 ongoing, 1 missing",
  evidenceReadmeContent.includes("22 verified, 3 ongoing, 1 missing"),
  "Expected precise credential breakdown not found in docs/evidence/README.md"
);
check(
  'Evidence README: Zero stale "16 Canonical project evidence folders"',
  !evidenceReadmeContent.includes("16 Canonical project evidence folders"),
  'Stale "16 Canonical project evidence folders" found in docs/evidence/README.md'
);

// -------------------------------------------------------------
// 3. CONTENT SOURCE MATRIX (docs/content/CONTENT-SOURCE-MATRIX.md)
// -------------------------------------------------------------
console.log("\n▶ [3/9] Verifying Content Source Matrix (docs/content/CONTENT-SOURCE-MATRIX.md)...");
const matrixContent = readUtf8("docs/content/CONTENT-SOURCE-MATRIX.md");

check(
  "Content Matrix: Preserves exactly 16 canonical CV projects heading",
  matrixContent.includes("Projects & Strict Technology Attachment (16 Projects)"),
  "Canonical CV projects heading (16 Projects) missing in CONTENT-SOURCE-MATRIX.md"
);
check(
  "Content Matrix: Contains section 5.1 for FoundationKit addition",
  matrixContent.includes("5.1 Additional Evidence-Backed Portfolio Project"),
  "Expected section 5.1 for FoundationKit not found in CONTENT-SOURCE-MATRIX.md"
);
check(
  "Content Matrix: FoundationKit classified as OWNER-APPROVED PORTFOLIO ADDITION + EVIDENCE-BACKED PROJECT",
  matrixContent.includes("OWNER-APPROVED PORTFOLIO ADDITION + EVIDENCE-BACKED PROJECT"),
  "Expected FoundationKit classification not found in CONTENT-SOURCE-MATRIX.md"
);
check(
  "Content Matrix: Clarifies 17 presentation projects vs 16 official CV entries",
  matrixContent.includes("17") && matrixContent.includes("16 project entries in the current official CV package"),
  "Expected 17 presentation vs 16 CV explanation not found in CONTENT-SOURCE-MATRIX.md"
);

// -------------------------------------------------------------
// 4. CV CONTENT PARITY (docs/content/CV-CONTENT-PARITY.md)
// -------------------------------------------------------------
console.log("\n▶ [4/9] Verifying CV Content Parity Specification (docs/content/CV-CONTENT-PARITY.md)...");
const parityContent = readUtf8("docs/content/CV-CONTENT-PARITY.md");

check(
  "CV Parity: Preserves exact Projects & Work (16 items) in canonical Layer A",
  parityContent.includes("Projects & Work (16 items)"),
  "Canonical Projects & Work (16 items) missing in CV-CONTENT-PARITY.md"
);
check(
  "CV Parity: Explains Layer B public portfolio contains 17 projects",
  parityContent.includes("17 projects") && parityContent.includes("16 source-exact CV project entries"),
  "Layer B 17 projects (16 CV + FoundationKit) explanation missing in CV-CONTENT-PARITY.md"
);

// -------------------------------------------------------------
// 5. APPLICATION CODE CONTRACTS & TEST SUITES
// -------------------------------------------------------------
console.log("\n▶ [5/9] Verifying Application Code Contracts & Playwright Suites...");
check(
  "App Presentation: src/content/projects.ts defines exactly 17 project items",
  presentationProjectCount === 17,
  `Expected 17 project entries in src/content/projects.ts, found ${presentationProjectCount}`
);
check(
  "Canonical CV Layer: src/content/cv/projects.ts defines exactly 16 projects",
  cvProjectCount === 16,
  `Expected 16 projects in src/content/cv/projects.ts, found ${cvProjectCount}`
);
check(
  "E2E Core Spec: tests/e2e/portfolio.spec.ts preserves all 64 core TC specs (TC-01..TC-64)",
  legacyTcMatches.length === 64,
  `Expected 64 TC-XX specs in portfolio.spec.ts, found ${legacyTcMatches.length}`
);
check(
  `E2E Total Suite: tests/e2e defines ${e2eTestCount} total Playwright specs across core & regression suites`,
  e2eTestCount >= 77,
  `Expected >=77 E2E specs, found ${e2eTestCount}`
);
check(
  `WebKit Suite: tests/compatibility defines ${webkitSmokeTestCount} responsive smoke templates (x3 iPhone devices)`,
  webkitSmokeTestCount >= 3,
  `Expected >=3 WebKit templates, found ${webkitSmokeTestCount}`
);

// -------------------------------------------------------------
// 6. OFFICIAL CUSTOM DOMAIN & PRODUCTION INVARIANTS
// -------------------------------------------------------------
console.log("\n▶ [6/9] Verifying Official Custom Domain & Active Production Invariants...");
const siteMetaEn = readUtf8("src/content/siteMetadata.ts");
const siteMetaAr = readUtf8("src/content/ar/siteMetadata.ts");
const siteMetaDe = readUtf8("src/content/de/siteMetadata.ts");

check(
  "SiteMetadata EN: official production domain is https://www.engalhassanalshami.com",
  siteMetaEn.includes('siteUrl: "https://www.engalhassanalshami.com"') &&
    siteMetaEn.includes('productionDomain: "www.engalhassanalshami.com"'),
  "Expected official domain in src/content/siteMetadata.ts"
);
check(
  "SiteMetadata AR: official production domain is https://www.engalhassanalshami.com",
  siteMetaAr.includes('siteUrl: "https://www.engalhassanalshami.com"') &&
    siteMetaAr.includes('productionDomain: "www.engalhassanalshami.com"'),
  "Expected official domain in src/content/ar/siteMetadata.ts"
);
check(
  "SiteMetadata DE: official production domain is https://www.engalhassanalshami.com",
  siteMetaDe.includes('siteUrl: "https://www.engalhassanalshami.com"') &&
    siteMetaDe.includes('productionDomain: "www.engalhassanalshami.com"'),
  "Expected official domain in src/content/de/siteMetadata.ts"
);
check(
  "Active Config Guard: Zero old Vercel URL in active metadata or README",
  !siteMetaEn.includes("alhassan-portfolio-phi.vercel.app") &&
    !siteMetaAr.includes("alhassan-portfolio-phi.vercel.app") &&
    !siteMetaDe.includes("alhassan-portfolio-phi.vercel.app") &&
    !readmeContent.includes("alhassan-portfolio-phi.vercel.app"),
  "Old active Vercel URL found in active configuration or README"
);

// -------------------------------------------------------------
// 7. SITE MANAGEMENT & ANALYTICS OPERATIONS DOCS
// -------------------------------------------------------------
console.log("\n▶ [7/9] Verifying Site Management, NFR & Security Header Consistency...");
const siteMgmtExists = exists("docs/operations/SITE-MANAGEMENT.md");
check("Site Management Doc: docs/operations/SITE-MANAGEMENT.md exists", siteMgmtExists, "Missing SITE-MANAGEMENT.md");

const siteMgmtContent = readUtf8("docs/operations/SITE-MANAGEMENT.md");
const nfrDoc = readUtf8("docs/NON-FUNCTIONAL-REQUIREMENTS.md");

check(
  "Site Management Doc: Documents official domain https://www.engalhassanalshami.com",
  siteMgmtContent.includes("https://www.engalhassanalshami.com"),
  "Expected https://www.engalhassanalshami.com in SITE-MANAGEMENT.md"
);
check(
  "Site Management Doc: Documents Vercel Web Analytics (@vercel/analytics)",
  siteMgmtContent.includes("@vercel/analytics"),
  "Expected @vercel/analytics in SITE-MANAGEMENT.md"
);
check(
  "Site Management Doc: Documents Vercel Speed Insights (@vercel/speed-insights)",
  siteMgmtContent.includes("@vercel/speed-insights"),
  "Expected @vercel/speed-insights in SITE-MANAGEMENT.md"
);
check(
  "Site Management Doc & NFR: Security header CSP documentation matches next.config.ts (structural framing accurate)",
  nextConfigContent.includes("Content-Security-Policy") === siteMgmtContent.includes("Content-Security-Policy") &&
    nextConfigContent.includes("Content-Security-Policy") === nfrDoc.includes("Content-Security-Policy") &&
    siteMgmtContent.includes("structural hardening only") &&
    nfrDoc.includes("structural hardening only"),
  "CSP claim or structural limitation note drifted across next.config.ts, SITE-MANAGEMENT.md, or NON-FUNCTIONAL-REQUIREMENTS.md"
);
check(
  "Site Management Doc: Preserves zero private token exposure",
  !siteMgmtContent.includes("VERCEL_TOKEN") && !siteMgmtContent.includes("secret_"),
  "Sensitive token pattern found in SITE-MANAGEMENT.md"
);

// -------------------------------------------------------------
// 8. ASSET MANIFEST SPECIFICATION
// -------------------------------------------------------------
console.log("\n▶ [8/9] Verifying Asset Manifest Specification...");
const assetManifestExists = exists("docs/REPOSITORY-ASSET-MANIFEST.md");
check(
  "Asset Manifest: docs/REPOSITORY-ASSET-MANIFEST.md exists",
  assetManifestExists,
  "Expected docs/REPOSITORY-ASSET-MANIFEST.md to exist"
);
const assetManifestContent = readUtf8("docs/REPOSITORY-ASSET-MANIFEST.md");
check(
  "Asset Manifest: States exactly 17 Portfolio project evidence records",
  assetManifestContent.includes("17 Portfolio project evidence records"),
  'Expected "17 Portfolio project evidence records" in REPOSITORY-ASSET-MANIFEST.md'
);
check(
  "Asset Manifest: Preserves canonical CV breakdown (16 projects from the official CV catalogue)",
  assetManifestContent.includes("16 projects from the official CV catalogue"),
  'Expected "16 projects from the official CV catalogue" in REPOSITORY-ASSET-MANIFEST.md'
);
check(
  "Asset Manifest: Clarifies FoundationKit as additional evidence-backed project",
  assetManifestContent.includes("1 additional evidence-backed Portfolio project: FoundationKit"),
  "Expected FoundationKit breakdown in REPOSITORY-ASSET-MANIFEST.md"
);
check(
  "Asset Manifest: Tracks drawingface.png as official browser/app icon source",
  assetManifestContent.includes("drawingface.png") && assetManifestContent.includes("Official browser/application icon source"),
  "Expected drawingface.png tracking entry in REPOSITORY-ASSET-MANIFEST.md"
);

// -------------------------------------------------------------
// 9. RUNTIME TOOLCHAIN, CI & GOVERNANCE DOCS PARITY
// -------------------------------------------------------------
console.log("\n▶ [9/9] Verifying Runtime Toolchain, CI & Quality/Architecture Docs...");
const releaseGate = readUtf8("docs/quality/RELEASE-GATE.md");
const testStrategy = readUtf8("docs/quality/TEST-STRATEGY.md");
const prodReadiness = readUtf8("docs/quality/PRODUCTION-READINESS.md");
const localDev = readUtf8("docs/operations/LOCAL-DEVELOPMENT.md");
const charterDoc = readUtf8("docs/PROJECT-CHARTER.md");
const archDoc = readUtf8("docs/architecture/ARCHITECTURE.md");

check(`.nvmrc pins Node ${nvmrcNode} LTS`, nvmrcNode === "22", `Expected .nvmrc = 22, got "${nvmrcNode}"`);
check(
  "GitHub Actions workflows (ci.yml & iphone-webkit.yml) pin matching Node version",
  ciWorkflow.includes(`node-version: ${nvmrcNode}`) && webkitWorkflow.includes(`node-version: ${nvmrcNode}`),
  `Expected node-version: ${nvmrcNode} in both workflows`
);
check(
  "package.json declares sharp direct devDependency and loopback dev script (-H 127.0.0.1 + dev:lan opt-in)",
  Boolean(pkg.devDependencies?.sharp) &&
    pkg.scripts?.dev?.includes("127.0.0.1") &&
    pkg.scripts?.["dev:lan"]?.includes("0.0.0.0"),
  "Missing sharp direct devDependency or loopback dev script"
);
check(
  `Release Gate matches ${e2eTestCount} E2E tests and ${publicRouteCount} routes`,
  releaseGate.includes(`${e2eTestCount} E2E tests`) &&
    releaseGate.includes(`${publicRouteCount} routes`) &&
    releaseGate.includes("17 Portfolio projects") &&
    releaseGate.includes("16 CV projects"),
  "docs/quality/RELEASE-GATE.md metrics out of sync"
);
check(
  "Production Readiness, Test Strategy & Local Dev stay synchronized",
  prodReadiness.includes("76 static output routes") &&
    prodReadiness.includes(`${publicRouteCount} indexable URLs`) &&
    testStrategy.includes(`${e2eTestCount}`) &&
    localDev.includes("dev:lan"),
  "Production Readiness, Test Strategy, or Local Dev documentation out of sync"
);
check(
  "Charter, Architecture & NFR remove stale D:\\Projects paths and unrealistic < 100 KB target",
  !charterDoc.includes("D:\\Projects") && !archDoc.includes("d:/Projects") && !nfrDoc.includes("< 100 KB"),
  "Stale D:\\Projects path or < 100 KB budget found"
);

// -------------------------------------------------------------
// SUMMARY
// -------------------------------------------------------------
console.log("\n============================================================");
console.log("📊 RELEASE DOCUMENTATION AUDIT SUMMARY");
console.log(`Passed Checks: ${passedChecks}`);
console.log(`Failures:      ${failures.length}`);
console.log("============================================================\n");

if (failures.length > 0) {
  console.error("❌ DOCUMENTATION DRIFT DETECTED:\n");
  failures.forEach((f, idx) => console.error(`  ${idx + 1}. ${f}`));
  process.exit(1);
} else {
  console.log("✅ ALL RELEASE DOCUMENTATION & METRIC BASELINES ARE FULLY RECONCILED.\n");
  process.exit(0);
}
