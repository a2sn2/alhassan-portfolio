# ADR-0006: GitHub Actions CI Pipeline & Branch Protection

**Status:** Accepted  
**Date:** 2026-09-13  
**Deciders:** DevOps Engineer, Release Engineer  

---

## Context
To prevent defective code from reaching production, every pull request and push must be verified automatically. However, for a solo developer, heavy multi-stage pipelines or policies requiring secondary human approval create unnecessary friction and stall velocity.

## Decision
Implement streamlined GitHub Actions workflows (`.github/workflows/ci.yml` and `.github/workflows/iphone-webkit.yml`) pinned to Node 22 LTS that execute:
1. `npm ci` (clean dependency installation)
2. `npm run verify:cv-content`, `npm run verify:evidence`, and `npm run verify:release-docs`
3. `npm run lint` (ESLint verification)
4. `npm run typecheck` (TypeScript strict typecheck)
5. `npm run build` (Next.js production static compilation)
6. `npx playwright test` (Chromium E2E + Axe accessibility suite, plus `iphone-webkit.yml` on PRs to `main`)

Configure solo-developer branch governance via GitHub rulesets on `main`: require PRs and `"Lint, Typecheck, Build & E2E Tests"` status check before merging, prevent force pushes, and prevent accidental branch deletion (`main-protection` ruleset).

## Options Considered
1. **GitHub Actions with Comprehensive Single Job Pipeline (Selected):** Fast feedback (under 2 minutes), minimal concurrency consumption, zero external dependencies.
2. **Third-Party CI (CircleCI / Travis):** Unnecessary external service integration when GitHub Actions is natively integrated.
3. **No CI (Manual local verification only):** High risk of committing broken code that works on one machine but fails on Vercel.

## Why
This pipeline provides verifiable proof of software quality without compromising solo developer speed.
