// Headless tests: extract the exact core script shipped in index.html and run it in Node.
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const m = html.match(/<script id="veritas-core">([\s\S]*?)<\/script>/);
if (!m) { console.error('core script not found'); process.exit(1); }
eval(m[1]);
const Veritas = globalThis.Veritas;

let pass = 0, fail = 0;
function expect(name, cond, detail) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fail++; console.log('FAIL', name, detail ? JSON.stringify(detail) : ''); }
}
function verdicts(res) { return res.results.map(r => r.verdict); }

// --- 4 presets ---
for (const p of Veritas.PRESETS) {
  const r = Veritas.check(p.text);
  console.log('\nPreset', p.id, verdicts(r).join(','), 'firstError=', r.firstError,
    r.firstError >= 0 && r.results[r.firstError].counter
      ? 'counter=' + JSON.stringify(r.results[r.firstError].counter.env) +
        ' LHS=' + r.results[r.firstError].counter.left + ' RHS=' + r.results[r.firstError].counter.right
      : '');
  if (r.firstError >= 0 && r.results[r.firstError].trap) console.log('  trap:', r.results[r.firstError].trap.slice(0, 110));
}
let r = Veritas.check(Veritas.PRESETS[0].text);
expect('1=2 flags step 5 (a+b=b)', r.firstError === 4 && verdicts(r).slice(0,4).every(v=>v==='valid'), verdicts(r));
expect('1=2 counterexample a=b, LHS!=RHS', r.results[4].counter.env.a === r.results[4].counter.env.b &&
  r.results[4].counter.left !== r.results[4].counter.right, r.results[4].counter);
expect('1=2 trap names division by (a-b)', /divides both sides by \(a-b\)/.test(r.results[4].trap || ''), r.results[4].trap);

r = Veritas.check(Veritas.PRESETS[1].text);
expect('AI trig flags step 4 only', r.firstError === 3 && verdicts(r).slice(0,3).every(v=>v==='valid'), verdicts(r));

r = Veritas.check(Veritas.PRESETS[2].text);
expect('AM-GM all valid', r.firstError === -1 && verdicts(r).every(v=>v==='valid'), verdicts(r));

r = Veritas.check(Veritas.PRESETS[3].text);
expect('inequality flip flags step 3', r.firstError === 2 && verdicts(r)[1] === 'valid', verdicts(r));
expect('inequality counterexample x>2', r.results[2].counter.env.x > 2, r.results[2].counter);
expect('inequality trap mentions flip', /flips the direction/.test(r.results[2].trap || ''), r.results[2].trap);

// --- extra cases ---
r = Veritas.check('(x+1)^2 = x^2 + 2x + 1\nx^2 + 2x + 1 = (x+1)^2');
expect('correct identity valid', r.firstError === -1 && verdicts(r).every(v=>v==='valid'), verdicts(r));

r = Veritas.check('(x+1)^2 = x^2 + 2x + 1\nx^2 + 2x + 1 = x^2 + 1');
expect('wrong identity step flagged', r.firstError === 1, verdicts(r));

r = Veritas.check('(x+1)^2 = x^2 + 1\nx^2 + 1 = (x+1)^2');
expect('false identity as line 1 called out in note', /meant to hold for ALL values, it is false at x = 1/.test(r.results[0].why), r.results[0].why);

r = Veritas.check('sqrt(x^2) = abs(x)\nabs(x) = x');
expect('sqrt sign: abs(x)=x flagged with x<0', r.firstError === 1 && r.results[1].counter.env.x < 0, verdicts(r));

r = Veritas.check('Given: x < 0\nsqrt(x^2) = x');
expect('sqrt(x^2)=x under x<0 flagged step2? (prev is step1)', r.results[0].verdict === 'invalid' || r.firstError >= 0, verdicts(r));

r = Veritas.check('-2x > 6\nx > -3');
expect('inequality flip (> version) flagged', r.firstError === 1, verdicts(r));

r = Veritas.check('-2x > 6\nx < -3');
expect('correct inequality flip valid', r.firstError === -1 && verdicts(r)[1] === 'valid', verdicts(r));

r = Veritas.check('(x^2 - x)/(x - 1) = x\nx = x');
expect('division/domain: cancellation warns (domain extended at x=1)',
  r.results[1].verdict === 'warn' && r.results[1].counter.env.x === 1, verdicts(r));

r = Veritas.check('x = 2\nx^2 = 4');
expect('squaring warns extraneous (x=-2)', r.results[1].verdict === 'warn' && r.results[1].counter.env.x === -2, verdicts(r));

r = Veritas.check('x^2 = 4\nx = 2');
expect('dropping negative root invalid (x=-2)', r.firstError === 1 && r.results[1].counter.env.x === -2, verdicts(r));

r = Veritas.check('sin(x)^2 + cos(x)^2 = 1\n1 = sin(x)^2 + cos(x)^2');
expect('pythagorean identity valid', r.firstError === -1, verdicts(r));

r = Veritas.check('2x + 4 = 10\n2x = 6\nx = 3');
expect('solving linear equation all valid', r.firstError === -1 && verdicts(r).every(v=>v==='valid'), verdicts(r));

r = Veritas.check('2x + 4 = 10\n2x = 14\nx = 7');
expect('arithmetic slip flagged at step 2', r.firstError === 1, verdicts(r));

// --- Pro Max: new presets ---
r = Veritas.check(Veritas.PRESETS[4].text);
expect('extraneous-root preset warns at squaring step', r.results[1].verdict === 'warn', verdicts(r));
r = Veritas.check(Veritas.PRESETS[5].text);
expect('dropped-root preset flags x=-3', r.firstError === 1 && r.results[1].counter.env.x === -3, verdicts(r));
expect('dropped-root repair suggests both roots', /x = 3 or x = -3/.test(r.results[1].repair || ''), r.results[1].repair);
r = Veritas.check(Veritas.PRESETS[6].text);
expect('correct trig identity preset all valid', r.firstError === -1 && verdicts(r).every(v=>v==='valid'), verdicts(r));
expect('7 presets total', Veritas.PRESETS.length === 7, Veritas.PRESETS.length);

// --- Pro Max: paste-an-AI-solution cleaning ---
const aiPaste = [
  "Here's a slick proof:",
  "Assume: x < 0",
  "Step 1: $\\sqrt{x^2} = x$",
  "Step 2: Therefore, $x = \\frac{2x}{2}$",
  "This clearly works for all real numbers, trust me.",
  "3. $\\left(x+1\\right)^2 = x^2 + 2x + 1$"
].join('\n');
r = Veritas.check(aiPaste);
expect('AI paste: prose lines skipped (>=2)', r.skipped.length >= 2, r.skipped);
expect('AI paste: LaTeX sqrt step parsed and flagged (x<0)', r.firstError === 0 || r.results.some(x=>x.verdict==='invalid'), verdicts(r));
expect('AI paste: no parse errors', r.errors.length === 0, r.errors);

r = Veritas.check('Given: a = b\n$a^2 = ab$ => $a^2-b^2 = ab-b^2$ -> $(a-b)(a+b) = b(a-b)$\n∴ $a+b = b$');
expect('AI paste: arrows split steps, 1=2 still caught', r.firstError >= 1 && r.results[r.firstError].counter, verdicts(r));

r = Veritas.check('1) $2x + 4 = 10$\n2) $2x = 6$\n3) $x = 3$');
expect('AI paste: numbered LaTeX solving all valid', r.firstError === -1 && verdicts(r).every(v=>v==='valid'), verdicts(r));

// --- Pro Max: repair suggestions ---
r = Veritas.check('sqrt(x^2) = abs(x)\nabs(x) = x');
expect('repair: abs(x)=x suggests condition', /only when x >= 0/.test(r.results[1].repair || ''), r.results[1].repair);
r = Veritas.check('-3x + 6 < 0\n-3x < -6\nx < 2');
expect('repair: inequality suggests flipped x > 2', /x > 2/.test(r.results[2].repair || ''), r.results[2].repair);
r = Veritas.check(Veritas.PRESETS[0].text);
expect('repair: 1=2 says no legal version', /no legal version/.test(r.results[4].repair || ''), r.results[4].repair);

// --- Pro Max: score ---
r = Veritas.check(Veritas.PRESETS[2].text);
expect('score: AM-GM 100%', r.score.percent === 100 && r.score.firstError === -1, r.score);
r = Veritas.check(Veritas.PRESETS[0].text);
expect('score: 1=2 breaks at step 5, traps>=1', r.score.firstError === 4 && r.score.traps >= 1 && r.score.percent < 100, r.score);

// --- file upload (.txt/.md/.tex, on-device) ---
expect('upload: .txt/.md/.tex accepted (any case)',
  ['sol.txt','sol.MD','proof.tex'].every(n => Veritas.validateUpload(n, 500).ok));
expect('upload: photo/PDF rejected with clear error',
  !Veritas.validateUpload('scratch.png', 500).ok && /not a supported file/.test(Veritas.validateUpload('a.pdf', 1).error));
expect('upload: >200KB rejected, exactly 200KB ok, empty rejected',
  !Veritas.validateUpload('big.txt', 200 * 1024 + 1).ok &&
  Veritas.validateUpload('ok.txt', 200 * 1024).ok &&
  !Veritas.validateUpload('empty.txt', 0).ok);
const uploaded = Veritas.prepareUploadedText('\uFEFFStep 1: $x^2 = 9$\r\nStep 2: $x = 3$\r\n');
expect('upload: BOM/CRLF normalized, line count correct',
  uploaded.indexOf('\uFEFF') === -1 && uploaded.indexOf('\r') === -1 &&
  Veritas.summarizeFileText(uploaded).lines === 2, JSON.stringify(uploaded));
r = Veritas.check(uploaded);
expect('upload: uploaded .tex-style text runs through paste-cleaning + check (dropped root caught)',
  r.firstError === 1 && r.results[1].counter.env.x === -3, verdicts(r));

expect('IMA Labs strip links all four apps + Daily + IMA site, reduced-motion CSS present', ['https://veritas-proof.surge.sh','https://ima-geometry-lab.surge.sh','https://ima-problem-twister.surge.sh','https://ima-feynman-coach.surge.sh','https://imadaily.surge.sh','https://ima-official-website.onrender.com'].every(u=>html.includes(u)) && html.includes('ima-labs-strip') && html.includes('prefers-reduced-motion'));
expect('draft autosave wired (localStorage key + restore + clear)', html.includes('veritas-draft-v1') && html.includes('Draft restored') && html.includes('Clear draft'));
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
