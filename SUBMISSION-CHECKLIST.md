# Cosmo Hacks 2026 — Veritas Pro Max submission checklist

Lucas approved final submission Dec 26, 2026 ("你做完直接交就可以了").
Deadline: **Jan 18, 2027, 4:00 PM CST = 2:00 PM PST**. Solo, Middle/High School division.
Devpost account: `yuchenglucashu`. Existing draft: Deadline Radar
(https://devpost.com/software/deadline-radar-wg90ad) — create a **new** Veritas project;
only replace the draft's contents if Devpost forces one project per hackathon.

## Official requirements (checked Dec 26, 2026, cosmohacks.devpost.com + cosmohacks.com/rules.html)
- [x] Theme: Tech for Student & Community Life
- [x] Built during Dec 19, 2026 – Jan 18, 2027 window
- [ ] **Public GitHub repo** with project code (commit history reviewed) — BLOCKER, see below
- [x] **Demo video 2–3 minutes**, division stated at the start (`veritas-demo.mp4`: 155.6s = 2:36, 1920×1080, Piper TTS voiceover + burned captions, 23.5 MB)
- [x] AI disclosure (in DEVPOST.md — paste into the AI-use field if present)
- [ ] Join Cosmo Discord + set division/country in Devpost registration questions (prize eligibility)
- [ ] Video hosted where judges can open it (YouTube/Vimeo unlisted link for Devpost video field)

## Devpost fields — what to paste where (source: DEVPOST.md)
| Field | Value |
|---|---|
| Project name | Veritas Pro Max |
| Tagline / elevator pitch | DEVPOST.md → Tagline |
| Inspiration | DEVPOST.md → Inspiration |
| What it does | DEVPOST.md → What it does |
| How we built it | DEVPOST.md → How we built it |
| Challenges | DEVPOST.md → Challenges we ran into |
| Accomplishments | DEVPOST.md → Accomplishments that we're proud of |
| What we learned | DEVPOST.md → What we learned |
| What's next | DEVPOST.md → What's next for Veritas |
| Built with (tags) | HTML, CSS, JavaScript, math.js, Canvas |
| Try it out links | https://veritas-proof.surge.sh + GitHub repo URL |
| Video demo link | Uploaded `veritas-demo.mp4` URL (YouTube/Vimeo) |
| Images | screenshots/01-hero.png … 07-paste-ai.png (+ share-card-example.png) |
| Division / prizes | Middle/High School division; enter every prize category it fits (division podium + any education/community sponsor track shown) |
| AI use disclosure | DEVPOST.md → AI disclosure |

## Blockers needing Lucas / main agent (browser + accounts)
1. **GitHub**: `gh` is not authenticated in this environment and SSH to github.com is blocked.
   Local git repo is committed and ready in this folder. Needed: create public repo
   `veritas-proof-checker` under Lucas's GitHub account and push (or give the repo URL +
   push access), then put the URL in Devpost "Try it out" + DEVPOST.md.
2. **Devpost submit**: needs the logged-in browser session for `yuchenglucashu` —
   create new project, paste fields above, upload screenshots, add video + repo + live links,
   select Middle/High School division and fitting prizes, submit, screenshot confirmation.
3. **Video hosting**: upload `veritas-demo.mp4` to YouTube (unlisted) or Vimeo for the Devpost video field.
4. **Discord/division/country** registration questions for prize eligibility.

## Verified Dec 26, 2026
- `node test.js` → 36/36 pass (7 presets + paste cleaning + repair + score)
- Live https://veritas-proof.surge.sh → HTTP 200, Pro Max build
- Screenshots 1920×1080 (Playwright + sandboxed Chromium, local file of the same build;
  browser sandbox has no internet, live content verified by fetch)
