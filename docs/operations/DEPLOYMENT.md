# Deployment & Promotion Runbook

**Production URL:** `https://www.engalhassanalshami.com`  
**Production Branch:** `main`  
**Hosting Provider:** Vercel Global Edge Network  

---

## 1. Automated CI/CD Pipeline Flow

```
Local Feature Branch (feat/*, fix/*, chore/*)
       │
       ▼ (push to GitHub)
GitHub Actions CI Pipeline (.github/workflows/ci.yml on Node 22 LTS)
  ├── 1. Clean install (`npm ci`)
  ├── 2. Lint check (`npm run lint`)
  ├── 3. Type check (`npm run typecheck`)
  ├── 4. Deterministic gates (`verify:cv-content`, `verify:evidence`, `verify:release-docs`)
  ├── 5. Static build (`npm run build`)
  └── 6. E2E & Accessibility tests (`npm run test:e2e`, plus `iphone-webkit.yml` on pull requests)
       │
       ▼ (create Pull Request)
Vercel Automated Preview Deployment
  └── Generates unique preview URL (e.g. https://alhassan-portfolio-git-*.vercel.app)
       │
       ▼ (QA & Owner Review on Preview)
Release Gate Verification Passed
       │
       ▼ (Merge Pull Request into main)
Vercel Production Deployment
  └── Atomic promotion to https://www.engalhassanalshami.com
       │
       ▼
Production Smoke Test
```

---

## 2. Environment Strategy

- **Production:** Connected directly to branch `main`. Automatically deployed upon every merged pull request.
- **Preview:** Generated automatically by Vercel for every open pull request and feature branch. Isolated, non-indexed by search engines (via `X-Robots-Tag: noindex` injected automatically by Vercel on preview deployments).
- **Canonical Protection:** `siteMetadata.siteUrl` ensures canonical links always point to the production domain, preventing preview URLs from hijacking SEO rankings.

---

## 3. Post-Deployment Verification Checklist

Immediately after production deployment, or when validating release parity:
1. Run the automated production verification script:
   ```bash
   npm run verify:production
   ```
   **When to run it:**
   - **After Production Deployment:** Confirms that all 69 public indexable routes across EN, AR, and DE (18 core routes + 51 project detail pages) return HTTP 200 without breakage.
   - **After Navigation/Interaction Changes:** Validates accessible project filters, desktop tabs, mobile accordions, mobile drawers, command palettes, language switching, and theme toggling.
   - **Before Closing a Release:** Validates zero horizontal overflow across 96 route-viewport matrix combinations (24 representative routes × 4 viewports) and confirms all 6 public CV downloads return HTTP 200.
2. Verify browser DevTools console shows zero runtime errors or unhandled rejections.
3. Verify `/robots.txt` and `/sitemap.xml` return valid XML/text responses.
