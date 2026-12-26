# Devpost Submission Draft — Veritas

> Paste-ready draft for Cosmo Hacks 2026 (Middle/High School division).
> Deadline: **Jan 18, 2027, 2:00 PM PST**. Solo entry.
> Rules checked Dec 26, 2026 (cosmohacks.devpost.com): demo video must be **2–3 minutes** and **state the division at the start**; public GitHub repo required; AI tools allowed with disclosure; join Discord + set division/country on Devpost for prize eligibility.
> Materials: screenshots/ (7 × 1920×1080 + share card), veritas-demo.mp4, live https://veritas-proof.surge.sh, repo: [PENDING — see SUBMISSION-CHECKLIST.md]

---

## Project name
Veritas Pro Max

## Tagline
The proof-checker that catches AI's fake math — paste a solution, and Veritas pinpoints the first illegal step and proves it's wrong with a concrete counterexample. No AI involved.

## Inspiration
I'm a 9th grader who runs IMA, a free online math olympiad for middle and high school students. I see what students actually do now: they ask an AI, get a beautiful, confident, step-by-step solution — and one of those steps is illegal. Dividing by something that is secretly zero. Dropping an absolute value. Forgetting to flip an inequality. The solution *looks* perfect, so they learn the wrong move.

The obvious fix — "ask the AI if it's right" — just gives you a second confident opinion. What students need is not another answer. They need a **checker**: something that doesn't have opinions, only evidence. So I built the opposite of an AI solver: a deterministic proof-checker that uses no AI at all, and when a step is wrong, it doesn't say "trust me" — it hands you one concrete number where the previous line is true and this line is false. That number ends the argument.

## What it does
Paste a multi-line math solution (one equation or inequality per line, assumptions marked `Given:`). Veritas checks **every step transition** and reports:

- **The exact step where the proof breaks** — a banner names it ("Step 5 is where this proof breaks"), steps before it glow green, the broken step glows red, and steps after it are honestly marked "cannot verify — built on sand."
- **A concrete counterexample, big and undeniable** — e.g. for the classic fake proof that 1 = 2: at a = 1, b = 1 the previous line is true but `a + b = b` gives 2 vs 1.
- **The trap, named** — dividing by (a−b) which is 0, √(u²) = |u| sign drops, inequality sign flips, binomial-square pattern matching, extraneous roots from squaring, domain-extending cancellation.
- **A graph of the split** — both sides of the broken step plotted against the variable, with the counterexample marked where the curves visibly diverge.
- **Paste an AI answer directly** — LaTeX, "Step 1:" numbering, arrows and chatbot prose are cleaned automatically (skipped prose is counted, not hidden), so a raw ChatGPT solution can be checked as-is.
- **Upload your own solution file** — an Upload button plus drag-and-drop onto the input box accepts `.txt`/`.md`/`.tex` (max 200 KB), shows the file name and line count, and checks it automatically; the file is read on-device and never sent anywhere.
- **Repair suggestions** — corrected lines when computable (abs value restored, inequality flipped, both roots restored), or an honest "no legal version of this step."
- **Counterexample explorer** — drag sliders for the flagged variables; LHS/RHS and the graph marker update live.
- **Proof score + share card** — animated score ring and a one-click verdict PNG to send a friend or teacher.
- **Seven one-click demos** — the 1 = 2 fake proof, a slick AI-style trig "identity" that pattern-matches one step too far, a genuinely correct AM–GM proof (all green — Veritas doesn't cry wolf), and the classic inequality sign-flip.
- **A shareable verdict report** — copy or download the full step-by-step verdict with counterexamples, to send to a teacher or a friend who pasted you an AI solution.
- **Honest verdicts only** — Valid / Invalid / Not reversible / Cannot verify. Geometry, word problems, and prose logic get "cannot verify," never a fake verdict. Nothing you type leaves your device: no accounts, no tracking, no server.

## How we built it
One static HTML file, no backend, $0 hosting. The core is a hand-written recursive-descent parser and evaluator (implicit multiplication like `2x` and `(a-b)(a+b)` included) plus a counterexample search engine: for each step it evaluates both lines at hundreds of values — negatives, fractions, π, √2, domain edges — trying nice values first so counterexamples come out as a = 1, b = 1 instead of a = 3.7182. `Given:` lines become assumptions that filter the search, which is exactly what exposes the 1 = 2 division trick. math.js (CDN) adds a symbolic layer that tries to simplify the difference of the two sides to 0; when it succeeds the step is marked symbolically proven. Trap-naming heuristics inspect the broken step (common factor that vanishes at the counterexample, √ of a square, inequality direction, …). The divergence graph is hand-drawn on canvas. The checking engine is a pure, separately testable script block: `node test.js` extracts the exact code shipped in the page and runs 41 headless tests — all seven presets plus identities, sign traps, extraneous roots, and equation solving. All 41 pass.

## Challenges we ran into
- **What does "this step follows" actually mean?** Multiplying both sides (a = b → a² = ab) is legal but not reversible; squaring is legal but admits extraneous roots; cancelling (x²−x)/(x−1) to x quietly extends the domain. Collapsing all of that into right/wrong would be dishonest, so Veritas has a separate "not reversible" warning with its own counterexample.
- **The 1 = 2 proof needs its premise.** Without remembering `Given: a = b`, line-by-line checking flags the wrong step. Assumptions had to become first-class input that constrains the counterexample search.
- **Pretty counterexamples.** A counterexample at x = −2.7182 convinces nobody; x = 3 does. Sampling order (nice values first, diagonal a = b cases early) is a deliberate design decision, not an accident.
- **Not crying wolf.** A checker that flags correct proofs is worse than useless. The AM–GM demo and the "cannot verify" verdict exist to keep Veritas honest about what it knows.

## Accomplishments that we're proud of
- It catches the most famous fake proof in mathematics at the exact illegal step, names the trap (division by a−b = 0), and proves it with a = 1, b = 1.
- It distinguishes a slick AI-style trig derivation from a genuinely correct AM–GM proof — red where it should be red, green where it should be green.
- Zero AI, zero backend, zero tracking: deterministic math a student can trust precisely because it shows its evidence.
- 36/41 headless tests passing on the exact engine code shipped in the page.

## What we learned
- "Is this step valid?" is a subtler question than it looks — implication, equivalence, reversibility, and domain are four different things, and students get burned by exactly the gaps between them.
- Evidence beats verdicts: one concrete counterexample teaches more than a red X ever could.
- Deterministic tools still have a place next to AI — in fact, the more AI answers students get, the more they need a checker that cannot hallucinate.

## What's next for Veritas
- **Step explanations for correct steps too** — "this step divides both sides by 2" — so Veritas teaches, not just catches.
- **More trap detectors** — log rules, exponent rules, cancelling across addition, "freshman's dream" (a+b)² = a²+b².
- **Classroom mode** — a teacher pastes an AI-generated solution and projects the verdict; students hunt for the broken step before revealing it.
- **Shareable links** — encode a solution in the URL so a verdict can be sent as one link.
- **Feedback from the IMA community** — real student solutions are the best test suite there is.

## Built with
HTML, CSS, JavaScript, math.js, Canvas

## AI disclosure (required by Cosmo rules)
Veritas itself uses no AI — checking is deterministic math on-device. I used an AI assistant (Muse) as a coding partner to build, test and document the project during the hackathon window; I directed the concept and can explain how the parser, counterexample search, trap heuristics and repair logic work.

## Try it
https://veritas-proof.surge.sh

## Screenshots / video / repo
- Screenshots: `screenshots/01-hero.png` … `07-paste-ai.png` (1920×1080) + `share-card-example.png`
- Demo video: `veritas-demo.mp4` (2–3 min, division stated first) — upload to YouTube/Vimeo unlisted for Devpost video field
- GitHub repo: [PENDING public repo — local git repo ready, see SUBMISSION-CHECKLIST.md]
