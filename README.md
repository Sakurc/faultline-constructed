# Faultline

A wrong answer is a map. Faultline diagnoses the misconception under a wrong
fraction answer — from the answer, the reason, and the learner's confidence —
then repairs that one fault line and checks whether the repair transfers.

Built for ConstructEd 2026 (Devpost). Full submission text: [WRITEUP.md](WRITEUP.md).

## Design intent

Grades report correctness; teachers need causes. Every distractor and every
wrong "reason" option is tagged to a named misconception, confidence-weighted,
and shown back as an evidence trail. The engine is transparent by design: any
label on the fault map can be traced to the exact choices that produced it.
Diagnosis runs entirely in the browser — no account, no data leaves the device.

## Architecture

One self-contained `index.html`: no framework, no build step, no external
requests, system fonts. That is a deliberate trade — the app must load on a
school Chromebook over poor Wi-Fi and work offline, and a single file is the
whole deployment. Glass material is used only on controls (nav capsule,
confidence segmented control); panels are plain. Animation is transform/opacity
only; the repair slider updates via `requestAnimationFrame`.

## Run

Open `index.html` in any browser. That is all.

## Test

```sh
CHROME_PATH=$HOME/.cache/ms-playwright/chromium-*/chrome-linux64/chrome \
  node tests/e2e.mjs
```

Covers the misconception path (top fault = Adding across → repair → transfer
pass), the mastery path (no fault signal), and 390px layout with zero
horizontal overflow. Requires `playwright-core` resolvable from
`~/workspace/shiseioko-home` (see header comment in the test).

## Performance

Standard gate: cold cache, slow 4G (1.6 Mbps, 40 ms RTT), 4× CPU throttling,
desktop 1440 + mobile 390, median of 3 (`~/workspace/methods/perf.mjs`).

- Wire size: 25,993 B raw, ~9.6 KB gzipped, 1 request (inline SVG favicon;
  zero external requests).
- Optimisations applied: removed entrance fade (content paints immediately),
  removed blur filter on decorative blobs (gradient is already soft), lighter
  panel shadows, reserved panel min-height (kills a mobile CLS spike),
  transform-only bars/progress, rAF-throttled slider.
- Measured numbers and the trivial-page floor on the same VM harness are
  recorded in SUBMISSIONS.md. The remaining cost is first-paint CPU under
  4× throttling on a 1.5-core VM with software rendering, not network: the
  wire floor at 1.6 Mbps is ~50 ms for 9.6 KB.

## Copyright

Original work for ConstructEd 2026, built with AI assistance (disclosed per
hackathon rules). Misconception names describe well-documented findings in
mathematics-education research; all item text and code here are original.
Demo class data is synthetic and labelled as such in the UI.
