# AGENTS.md

## Project Overview
- **Purpose**: GitUnstuck — static, zero-runtime-dependency browser guide for Git recovery, interactive Git & platform learning (`#learn`, `#learn/platforms`), and command reference.
- **Stack**: Plain HTML, CSS, and Vanilla JS (`index.html`, `recovery.js`, `learning.js`, `platform-learning.js`, SVG assets). Build-only Node.js 22+ devDependencies (`lightningcss`, `terser`) bundle `dist/index.html` for GitHub Pages.

## Key Files
- `index.html` — Main UI, styles, analyzer/reference markup, and client entry point.
- `recovery.js` — Git terminal output analyzer and recovery recipes.
- `learning.js` — Core 6-lesson Git learning course data and interactive flows.
- `platform-learning.js` — Platform training track (`#learn/platforms`: GitHub.com, Bitbucket Cloud, GitLab.com).
- `scripts/build.mjs` — Produces self-contained `dist/index.html` with Git HEAD and SHA-256 input metadata.
- `tests/` — Real-Git and assertion suites (`test-analyzer.js`, `test-recovery.js`, `test-learning.js`, `test-platform-learning.js`) plus optional Playwright scripts (`test-browser.cjs`, `platform-browser.cjs`).
- `docs/` — Plans, task trackers, and verification evidence (note: `docs/recovery-audit/baseline.md` records historical defects for auditing, not current advice).

## Commands
- **Install devDependencies (build only)**: `npm ci`
- **Run full test suite**: `npm test`
  - Runs `test-analyzer.js`, `test-recovery.js`, `test-learning.js`, and `test-platform-learning.js` (uses real temporary Git repos and local bare remotes; requires Node.js 22+ and Git).
- **Check build integrity**: `npm run build:check`
- **Build GitHub Pages artifact**: `npm run build` (outputs `dist/index.html`)
- **Optional browser QA**: `node tests/test-browser.cjs` or `node tests/platform-browser.cjs`
  - Uses an existing Playwright installation (`PLAYWRIGHT_MODULE`, optional `CHROMIUM_PATH` and `GITUNSTUCK_TEST_URL`). Writes ignored results/screenshots to `artifacts/`.

## Architecture & Invariants
- **No Runtime Dependencies**: Source checkout (`index.html` + JS/SVG files) must work directly in a modern browser without a build step or server backend.
- **Client-Side Privacy**: Pasted terminal content is processed in-tab only—never upload it, persist it, or include it in URLs. Reference search text must stay out of the URL while typing (only included via explicit **Share search link**).
- **Preserve Hash Routes**: Keep existing routes and deep links working (`#learn`, `#learn/platforms`, `#learn/platforms/compare`, `#terminalAnalyzer`, `#troubleshootConsole`, `#undo-lost-reflog`, `#card-detached`, `#forge-github`, `#forge-gitlab/secret`, `#zone-staging`, and checkpoint return links across reload).
- **Git & Shell Accuracy**:
  - Do not assume branch `main` or remote `origin` in recovery recipes.
  - Keep prerequisites and consequences visible on recovery/reference cards; ambiguous/incomplete analyzer input must fall back to **"Not enough information."**
  - Keep **Bash / Git Bash** and **Windows PowerShell 5.1** practice commands valid in their actual shells.
- **Scope Discipline**: Make minimal, focused edits; do not modify unrelated files or commit ignored `artifacts/`.

## AI Tooling & Verification Rules
- **Docs First**: Before coding against external APIs (Web APIs, Playwright, LightningCSS, Terser), query the `context7` MCP server for current documentation rather than guessing.
- **Visual & Interactive Verification**: For UI, layout, theme, contrast, or navigation changes, verify rendered views and flows using `playwright-mcp` (or `tests/test-browser.cjs` / `tests/platform-browser.cjs`).
- **Evidence Over Assumptions**: Run `npm test` (and `npm run build:check` when source/build inputs change) after edits and report actual output. Do not claim browser or accessibility checks passed unless actually executed.
