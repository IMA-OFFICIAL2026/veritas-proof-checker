# Veritas Pro Max — the proof-checker that catches AI's fake math

**Paste a math solution. Veritas checks every line and proves exactly where it breaks — with a concrete counterexample, not an opinion.**

Live: **https://veritas-proof.surge.sh**

Built for **Cosmo Hacks 2026** (theme: *Tech for Student & Community Life*), Middle/High School division, solo, by Lucas Hu (9th grade, founder of the [IMA Mathematics Olympiad](https://ima-official-website.onrender.com/)).

## The problem

Every student now gets slick AI-generated solutions that *look* right but contain one illegal step: dividing by something that is secretly zero, dropping an absolute value, forgetting to flip an inequality. Asking another AI "is this right?" just gives you a second confident opinion. Students don't need more AI answers — they need a way to **check** them.

Veritas uses **no AI at all**. It is deterministic math running in your browser: if a step is wrong, Veritas hands you one concrete number where the previous line is true and this line is false. That number settles it — no trust required.

## Pro Max features

- **Paste an AI answer directly** — LaTeX (`$\frac{a}{b}$`, `\sqrt{}`, `\left(\right)`), "Step 1:" numbering, arrows (`=>`, `->`, `∴`) and prose are cleaned automatically; skipped prose lines are counted and reported, never silently swallowed.
- **Upload your own solution file** — click **Upload solution** or drag & drop a `.txt`, `.md` or `.tex` file (max 200 KB) onto the input box; it loads with file name + line count and is checked automatically, read entirely on-device (nothing leaves it).
- **Repair suggestions** — a flagged step gets a corrected line when one is computable: `sqrt(x^2) = abs(x)`, flipped inequality direction, both roots of `x^2 = 9`, or an honest "no legal version of this step" for division by zero.
- **Counterexample explorer** — sliders for the flagged step's variables with live LHS/RHS and a moving graph marker; drag to the exact breaking point yourself.
- **Proof score** — animated ring: % of checked steps valid, first-error step, traps named, values sampled.
- **Verdict share card** — one-click 1200×630 PNG ("Veritas caught it: Step 5 breaks at a = 1, b = 1") plus copy/download text report.
- **Seven presets** — 1 = 2, AI trig identity, AM–GM, inequality flip, extraneous root from squaring, dropped negative root, and a correct trig identity.
- **41 headless tests** (`node test.js`) on the exact engine shipped in the page.

## Demo script (2–3 minutes, per Cosmo rules — state division first)

1. **(0:00)** Say "Middle and High School division" first (required). Open https://veritas-proof.surge.sh — it loads on the famous fake "proof" that 1 = 2. Point at the red banner: *"Step 5 is where this proof breaks."* Steps 1–4 are green; step 5 (`a + b = b`) is red, with the counterexample **a = 1, b = 1 → LHS 2, RHS 1**, and the trap named: *this step divides both sides by (a−b), which is 0*. Scroll to the graph: the two sides visibly split apart at the marked point.
2. **(0:25)** Click **"The AI trig identity"** — a confident AI-style derivation of cos(2x). Three perfect lines, then step 4 is flagged at **x = 1** (LHS ≈ −0.42, RHS ≈ 0.04): the pattern-match trap `(p−q)²`.
3. **(0:45)** Click **"A real proof: AM–GM"** — every step green. Veritas doesn't cry wolf on correct math; that is what makes the red verdicts mean something.
4. **(1:00)** Click **"The inequality that flips"** — solving −3x + 6 < 0, flagged at **x = 3** with the sign-flip trap named.
5. **(1:15)** Click **Paste-an-AI-answer example** — raw LaTeX, step numbers and chatbot prose go in; Veritas cleans it, skips the prose, and flags step 1. Then drag the **counterexample explorer** slider and watch LHS/RHS split. Finish with the **share card PNG** and proof score.

## How each feature works (plain language, for presenting)

1. **Parsing** — Each line is turned into an expression tree by a hand-written recursive-descent parser (implicit multiplication like `2x` and `(a-b)(a+b)` works; `sqrt`, `sin`, `abs`, `^` all supported). Lines starting with `Given:` become assumptions — this is what makes the 1 = 2 proof checkable: under `Given: a = b`, the division step is exposed.
2. **Counterexample search (the core)** — For each step, Veritas evaluates the previous line and the current line at hundreds of values: integers, negatives, fractions, π, √2, values near domain edges. Nice values are tried first so counterexamples come out pretty (a = 1, b = 1 — not a = 3.7182). If the previous line is true but the current line is false or undefined at some value, the step **cannot** follow, and that value is the proof.
3. **Three honest verdicts + a warning** — *Valid* (no counterexample; wherever the previous line holds, this one holds), *Invalid* (counterexample found), *Cannot verify* (e.g. the previous line is never true, so there is nothing to step from — everything after a broken step gets this, honestly), and *Not reversible* (the step follows but also admits extraneous solutions, like squaring both sides, or quietly extends the domain, like cancelling `(x²−x)/(x−1)` to `x`).
4. **Trap naming** — Heuristics label the classic illegal moves when identifiable: dividing by a factor that is 0 at the counterexample, √(u²) = |u| sign drops, inequality sign flips, binomial-square pattern matching, domain-extending cancellation, extraneous roots from squaring.
5. **Symbolic layer** — math.js (CDN) tries to simplify the difference of the two sides; when it collapses to 0, the step is marked as symbolically proven, not just unrefuted. If the CDN is unreachable, the built-in engine still works — the app is one static HTML file.
6. **The graph** — For the first broken step, both sides are plotted on a canvas against the variable, with the counterexample marked where they split apart.
7. **Report export** — Copy or download a plain-text verdict report with every step, verdict, counterexample, and trap.
8. **Privacy** — No accounts, no tracking, no server. Nothing you type leaves the device. That matters for a tool aimed at students checking homework.

## Honest limits

Veritas checks algebraic and trig **steps**. It cannot judge geometry diagrams, word-problem modeling, or prose logic — those get "cannot verify," never a fake verdict. "Valid" means no counterexample exists in the search (plus a symbolic proof when marked); a counterexample, when found, is mathematically conclusive. Variables are single letters; trig is in radians.

## How to run / test

- Open `index.html` in any browser, or visit the live link. No build step, no backend, $0 hosting.
- `node test.js` extracts the exact core script shipped in `index.html` and runs 41 headless tests: all 7 presets (correct step flagged, correct counterexample, correct trap) plus correct/wrong identities, √(x²) sign, inequality flips both ways, division/domain trap, extraneous roots, Pythagorean identity, and equation solving. All 41 pass.

## Tech

One static HTML file: vanilla HTML/CSS/JS, a hand-written expression parser/evaluator, math.js via CDN for symbolic simplification, canvas for the divergence graph. No frameworks, no backend, no AI.

- Final pass (Dec 26, 2026): IMA Labs cross-link strip (all four apps + IMA Daily + IMA site), reduced-motion/focus-visible accessibility, and draft autosave/restore on-device with a Clear draft button.
