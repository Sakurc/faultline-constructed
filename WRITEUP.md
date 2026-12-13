# Faultline — a wrong answer is a map

**ConstructEd 2026 submission write-up (Devpost-ready)**
Track fit: Understand and Diagnose × Explain and Explore × Support and Empower
Deadline (earliest published): 2026-12-29 00:45 ET = 2026-12-29 13:45 Taipei. Internal completion: 2026-12-27.

## Inspiration

A grade tells a teacher *that* a student is wrong. It never tells them *where the thinking cracked*.

Two students can both answer 1/2 + 1/3 = 2/5 for completely different reasons — or the same reason with completely different confidence. One is guessing and knows it. The other is certain, because in their model of fractions, "you add the tops and add the bottoms" is simply how arithmetic works. The first student needs teaching. The second needs *un*-teaching, and will not ask for help, because as far as they can tell, nothing is wrong.

ConstructEd asks how we help people develop deeper understanding rather than chase perfect scores. Faultline's answer: stop scoring answers, and start diagnosing the misconception underneath them.

## What it does

Faultline is a three-minute diagnostic for fraction understanding, built around one idea: **every wrong option is evidence**.

1. **Diagnose.** Eight two-tier items. Each asks three things: the answer, the reason ("why that answer?"), and the confidence ("I'm sure / I'm guessing"). Every distractor — and every wrong reason — is written from a named, documented misconception, not invented to fill space. Signals are weighted: a confident wrong reason counts most, because it marks a belief, not a slip. A right answer with a fragile reason is flagged too, which a normal quiz would mark correct and move on.
2. **Map.** A live fault map ranks five fault lines — Adding across, Whole-number bias, Fragile equivalence, No magnitude sense, Shifting whole — with the evidence trail that produced each signal, in plain language a teacher can act on Monday morning.
3. **Repair.** One fault, one repair. Instead of generic "practice more fractions," the learner gets a short interactive repair aimed at their top fault line: re-cutting wholes into a shared unit and watching the filled amount stay constant while the name of the pieces changes.
4. **Transfer.** A new surface with the same deep structure, no hints. If it fails, the diagnosis stays open and the next repair switches representation (number line instead of bars) instead of repeating the same explanation louder.
5. **Class view.** Teachers see the cohort aggregated by fault line, including the confidently-wrong count — the group least likely to raise a hand. The demo cohort in the prototype is synthetic and labelled as such.

The whole diagnosis runs locally in the browser. No account, no student data leaves the device, and the teacher summary exports as JSON or clipboard text.

## How we built it

A single self-contained HTML file — no framework, no build step, no external requests — so it loads on a school Chromebook, works offline, and can be hosted anywhere static. The diagnosis engine is deliberately transparent: misconception tags on every option and reason, confidence-weighted scoring, and an evidence list the learner and teacher can both inspect. There is no black box to trust; every label on the fault map can be traced back to the exact choices that produced it.

Performance was treated as an equity feature, not a nicety: the entire app is ~9.6 KB over the wire (gzipped), one request, system fonts, transform-only animation, and glass material only on controls. Measured under the project's standard gate (cold cache, slow 4G at 1.6 Mbps / 40 ms RTT, 4× CPU throttling): see README for the recorded numbers and the trivial-page floor on the same harness, reported honestly rather than cherry-picked.

AI assistance disclosure: this prototype and write-up were built with an AI coding agent, as ConstructEd explicitly permits. Item design, misconception taxonomy, and evaluation thresholds were specified and reviewed by the entrant; no efficacy claim is made that has not been measured.

## Challenges

- **Distractors that diagnose.** Writing wrong options is easy; writing wrong options that each point at exactly one misconception — and whose matching "reason" options don't leak the correct answer — took several passes per item. The pizza item (fractions of different wholes) was the hardest to make unambiguous.
- **Confidence without gaming.** Asking "are you sure?" only helps if learners answer honestly. We framed it as information for the teacher, never as part of the score, and the result screen reports confidently-wrong count as a finding, not a failure.
- **One repair, honestly scoped.** A repair for every fault line × every representation is a curriculum, not a hackathon. The prototype ships the re-cutting repair in full and specifies the others; the transfer check is what keeps that scope honest.

## Accomplishments

- A working end-to-end loop — diagnose → map → repair → transfer → teacher summary — not a mockup.
- Right-answer-wrong-reason detection, which conventional quizzes structurally cannot see.
- Confidently-wrong reporting: the single most actionable number for a teacher, surfaced explicitly.
- Zero-data-collection architecture: privacy by construction, not by policy.
- Automated end-to-end tests covering the misconception path, the mastery path, transfer, and mobile layout.

## What we learned

The most interesting output was not the score — it was the evidence trail. "Item 6: wrong answer (sure) → Adding across" is a sentence a teacher can plan a lesson from. "6/8" is not. Diagnosis-first design also changed the repair: once the fault is named, the fix is usually a single idea (re-cut the unit; name the whole; benchmark before computing), not more drill.

## Evaluation plan (depth of planning)

This prototype makes **no efficacy claim yet**. The plan, with pre-committed thresholds:

1. **Validity.** Two teachers independently interview 20 learners about their reasoning; Faultline's top fault line must agree with teacher judgement on ≥75% before any classroom claim is made.
2. **Learning.** Same-structure, new-surface transfer items one week later (not the practised item), reported against a practice-only control. Same-day success is explicitly not counted as retention.
3. **Calibration.** Confidently-wrong rate should fall even before accuracy rises. Knowing you are unsure is itself a learning outcome, and it is the outcome grades currently punish students for revealing.
4. **Failure reporting.** If agreement or transfer misses threshold, the item bank — not the learner — is treated as the thing that failed, and items are revised or dropped.

## What's next

- Repairs for all five fault lines in two representations each (area bars + number line), with strategy switching on failed transfer.
- Item banks beyond fractions: proportional reasoning, negative numbers, and early algebra share the same fault-line architecture — each domain is a taxonomy plus items, not new code.
- A teacher mode that turns the class fault map into a suggested 15-minute mini-lesson sequence.
- The validity study above, run before any growth work. A diagnostic that mislabels learners is worse than a grade.

## Links

- Prototype: `index.html` in this repository (open it — that is the whole deployment).
- Repository: to be published as a public GitHub repo before submission; link inserted here and in SUBMISSIONS.md at that time.
- Demo video: optional per rules; a 90-second screen capture of the misconception path is planned if time permits before the internal deadline.
