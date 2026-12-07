# Fed Uni SEM1 YoY Funnel

- Purpose and owning team or GitHub handle: Federation University (Fed Uni) SEM1 year-on-year funnel report. It compares SEM1 2026 (full season) with SEM1 2027 (to date) by market: spend, channels used, acquisition events (file download, studylink click, interest form submit) with cost per event, and placeholders for the conversion stage (Application, Offers, COEs, Enrollments). Owner: GMS Fed Uni account team.
- Published route: https://spark.kmt.global/fed-uni-sem1-yoy-funnel/
- Canonical editable source and how authorised contributors obtain access: this directory. `index.html` is hand-written static source; edit it here through a branch and PR. The analysis behind the numbers is in [ANALYSIS.md](ANALYSIS.md). A copy of the page is also kept as a Claude artifact by the owner; ask the owner if you need that link.
- Maintenance mode: editable static source. No build step.
- Runtime and build prerequisites; exact build/export command and base path: none. The page uses relative `assets/` paths, so it works under `/fed-uni-sem1-yoy-funnel/` with no base-path setting.
- Local preview command and test URL: from the repository root, `python3 -m http.server 8000 --bind 127.0.0.1`, then open http://127.0.0.1:8000/fed-uni-sem1-yoy-funnel/
- Tests and dependency/security audit commands: the repository checks in [CONTRIBUTING.md](../CONTRIBUTING.md). The page has no third-party scripts, no npm dependencies and no network requests.
- Configuration names and secret references (never values): the shared viewing password. It is set locally with `set-password.mjs` and shared with viewers outside GitHub (keep it in 1Password). It is never committed; `index.html` holds only a random salt and a PBKDF2-SHA256 verifier (310,000 iterations). No API keys or backend.
- Public-data suitability and authentication/backend boundaries: the page holds aggregated campaign spend and GA4 event counts by market and channel group, approved by the owner for publication on Spark. It has no personal data, platform IDs or credentials. The password screen is a client-side gate only, in the same style as `rmit-inton-performance/`: it is not access control, and anyone can read the data in the page source, in ANALYSIS.md or in this repository's history. `noindex, nofollow` only discourages indexing.
- Release/export steps, assets to retain and recovery procedure: one PR per data refresh, following the delivery flow in [CONTRIBUTING.md](../CONTRIBUTING.md). Keep `assets/` (GMS and KMT logos, Frost Glass `workspace.css`, DM Sans font and its OFL licence). Recovery: revert the release PR on a new branch and merge the revert through a PR.
- Known limitations or external services needed for verification: data is a point-in-time snapshot. SEM1 2027 is to date (15 Sep – 30 Nov 2026), so spend is not like-for-like. The conversion stage uses Fed Uni's all-source market totals (received 7 Dec 2026; Bangladesh and Hong Kong not provided), so cost per application and handoff rates are blended. See [ANALYSIS.md](ANALYSIS.md) for definitions and caveats.

## Set or change the password

Run this yourself in a terminal, from the repository root (Node.js 18+). Do not run it through a coding agent, so the password is typed only by you:

```sh
node fed-uni-sem1-yoy-funnel/set-password.mjs
```

Type the new password twice at the hidden prompt (10 to 128 characters). The script writes a new salt and verifier into the `CFG` line of `index.html` and stores nothing else. Commit `index.html` through a branch and PR, and share the password with viewers outside GitHub. Changing the password signs out every remembered device. Until a password is set, `CFG` says `UNSET` and the page cannot be opened.

## How to update the data

All figures live in two objects near the top of the `<script>` block in `index.html`:

- `const A` = SEM1 2026, keyed by market.
- `const B` = SEM1 2027, keyed by market.

Each market has `spend`, `fd` (file download), `sl` (studylink click), `form` (interest form submit; `null` means not available) and `ch` (channels used). Totals, cost per, region subtotals and YoY percentages are calculated by the page. Takeaways, the finding line under Overview, per-market notes (`NOTES`) and data notes are plain text and must be updated by hand when the numbers change.

The conversion stage lives in `CV26` and `CV27`, keyed by market, as `[Applications, Offers, COEs, Enrolments]`. A market missing from either object shows as "not provided". Cost per application, handoff rates and the conversion tiles are calculated by the page. Update [ANALYSIS.md](ANALYSIS.md) in the same PR.
