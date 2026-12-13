# ConstructEd 2026 — submission ledger

| Date | File / action | Submission ID | Public score | Quota | Next slot plan |
|---|---|---|---|---|---|
| 2026-12-13 | Prototype + write-up built locally (`index.html`, `WRITEUP.md`) | — not submitted yet | — | n/a (single Devpost entry) | Publish public GitHub repo, insert link into WRITEUP.md, submit via Devpost account Sakurc before internal deadline 2026-12-27 |
| 2026-12-14 | E2E re-run ALL PASS; public repo published https://github.com/Sakurc/faultline-constructed ; GitHub Pages enabled https://sakurc.github.io/faultline-constructed/ (building at push time); WRITEUP links inserted | — not submitted yet | — | n/a | Neon review, then Devpost submit (Sakurc) before 2026-12-27; verify Pages 200 |

- Official page: https://constructed-2026.devpost.com/ (re-read 2026-12-13)
- Deadline: 2026-12-29 00:45 ET = 2026-12-29 13:45 Taipei (Rules page elsewhere says
  12-31; earliest governs). Internal completion: 2026-12-27.
- Prizes: homepage $250 / $150 / $100 (total $500); Rules page conflicts
  ($500 / $300 / $200). Conservative figure used everywhere.
- Only required item: project write-up. Repo / prototype link / video are
  optional bonuses; we ship repo + prototype, video optional.
- Scoring: problem clarity 30% · creativity 25% · solution quality 25% ·
  evaluation/planning depth 20%. WRITEUP.md is structured to those weights.
- AI use: permitted and disclosure encouraged; disclosed in write-up and UI footer.

## Verification (2026-12-13)

- E2E (`tests/e2e.mjs`, Playwright Chromium): misconception path → top fault
  "Adding across" → repair → transfer pass; mastery path → no fault signal;
  mobile 390px horizontal overflow 0. ALL PASS, no page errors.
- Screenshots: `screenshots/desktop-hero.png`, `desktop-diagnosis.png`,
  `mobile-hero.png` — visually checked desktop + mobile.
- Colour checklist (11): pass — single brand blue + amber/green only as
  status, ~60/30/10, same-family greys, status never colour-only (text labels
  accompany), body contrast ≥4.5:1, most saturated colour is the primary action.
- Hallmark sloplint: FAILs are token-literal / pure-#fff / em-dash style rules
  that conflict with the liquid-glass taste archive values (surface #fff is the
  taste token) — waived on that record; no visual defect found in screenshots.

## Performance (standard gate, median of 3, cold, slow 4G, 4× CPU)

| | Before optimisation | After | Wire |
|---|---|---|---|
| Desktop 1440 FCP/LCP | 4492 ms | 2212 ms | 9.7 KB, 1 request |
| Mobile 390 FCP/LCP | 3000 ms | 2228 ms | 9.7 KB, 1 request |
| CLS (median) | 0 / 0 | 0 / 0 | — |

- Real multiple: ~2.0× desktop, ~1.35× mobile on medians; run-to-run spread
  on this VM is large (2096–4028 ms desktop), so treat as directional.
- Optimisations: removed entrance fade, removed blob blur filter, lighter
  shadows, inline favicon (kills /favicon.ico request), reserved mobile panel
  min-height after tracing an intermittent mobile CLS 0.44 spike to JS-filled
  panels (5/5 clean after fix).
- Remaining bottleneck / floor: network floor for 9.7 KB at 1.6 Mbps is
  ~50 ms; a trivial 0.4 KB page measures 1016 ms FCP median on the same
  throttled VM harness, so most of the remaining ~2.2 s is first-paint CPU
  under 4× throttling + software rendering on a 1.5-core VM, not payload.
  Glass was not traded away for speed (nav + segmented control keep
  backdrop-filter).
