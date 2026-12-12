# Jaswinder Singh — Portfolio

Personal portfolio of Jaswinder Singh, a Computer Science undergraduate at IIT Bhilai.

A single-page site with a continuously animated WebGL aurora background, an editorial layout, eight project case studies, five verified live demos and an engineering-decisions section. Project descriptions come from the actual repositories, including what is not finished.

**Live:** https://jas-thinks.github.io/portfolio/

## Stack
React 19 · TypeScript · Vite · Tailwind CSS 4 · Framer Motion · Lucide icons · hand-written WebGL fragment shader (no Three.js)

## Highlights
- **OpenCS Labs first**: the 12-host teaching platform (nginx, 3 FastAPI replicas, 4 JupyterHub nodes, PostgreSQL) leads the project list, with architecture, contribution, verified results and honest limits.
- **Live demos only where verified**: NOVA, AI Pond, Outlast Media, BKT and the Proximity API open in a new tab. Projects without a public deployment show why instead of a dead link.
- **Three engineering bullets per featured project**: specific architecture, algorithms, limits and measured results; the archive uses two or three and marks deployments explicitly.
- **Architecture diagrams** for OpenCS Labs, QubitX, VesselWatch, Nexora, NOVA, Gearbox and AI Pond, drawn as data-driven SVG.
- **Engineering case studies** (`src/components/Systems.tsx`): sandbox isolation, a drained-pipe deadlock, a database-level booking invariant, and an evaluation that reports its own failures.
- **Aurora renderer** (`src/components/AuroraBackground.tsx`): a ray-marched, tri-noise volumetric shader rendered at reduced resolution. It adapts its resolution to frame time, pauses when the tab is hidden, falls back to CSS gradients if WebGL is unavailable, and renders a single frame when the visitor prefers reduced motion.
- **3D tilt cards** (`Tilt.tsx`) with a moving highlight, disabled on touch and for reduced motion.
- **Accessible**: semantic landmarks, keyboard navigation, focus trapping in the case-study dialog, visible focus states.
- **Base-path aware** public assets, so the same build works locally at `/` and on GitHub Pages at `/portfolio/`.

## Run
```bash
npm install
npm run dev       # development
npm run build     # type-check and production build into dist/
npm run preview   # serve dist/
```

## Deployment
Pushes to `main` build and deploy the portfolio to GitHub Pages through `.github/workflows/deploy.yml`. `vite.config.ts` sets `base: '/portfolio/'` when `GITHUB_ACTIONS` is set.

Verified project deployments (11 Dec 2026):

| Project | URL | Notes |
|---|---|---|
| NOVA | https://nova-compiler-psi.vercel.app | React studio + serverless API; `/api/health` reports the native `novac` compiler present, and `/api/compile` was verified with a real program |
| Outlast Media | https://outlast-media.vercel.app | React 19 SPA on Vercel; waitlist uses a simulated endpoint when no backend URL is configured |
| BKT | https://bkt-public.vercel.app | Next.js 16 + Supabase deployment; renders correctly, but the Supabase tables currently have no rows. Cold starts can take ~25–30 s |
| Proximity API | https://proximity-api-ashy.vercel.app/docs | FastAPI on Vercel; `/health` reports 10,000 locations and `/search` returns ranked IDs |
| AI Pond | https://pond-public.vercel.app | FastAPI + static frontend; `/health` and the offline `/api/demo` pipeline return 200 |
| Portfolio | https://jas-thinks.github.io/portfolio/ | GitHub Pages |
| Nexora | https://toolbox-prove-dealt-disturbed.trycloudflare.com | Live multi-container deployment: nginx, 3 FastAPI and 2 Next.js replicas, Postgres + pgvector, Redis, sandbox executor |
| Interview Prep Platform | https://imported-overhead-corrections-ranging.trycloudflare.com | React SPA + Express API + MongoDB; quiz bank, judged code workspace and analytics |
| Backdoor results viewer | https://commentary-coffee-vintage-heel.trycloudflare.com | Read-only Streamlit viewer; the UniXcoder page reports BLEU-4 16.7612 |
| OpenCS Labs | https://bandwidth-humidity-formed-compaq.trycloudflare.com | FastAPI + JupyterHub teaching platform; sign in with `student@opencs.local` / `opencs-demo` |

QubitX and VesselWatch have no public deployment; their case studies state the exact infrastructure each one needs. OpenCS Labs, Nexora, Interview Prep and the backdoor results viewer run from a local multi-container host through Cloudflare tunnels.

## Resume
The resume is a one-page, ATS-friendly PDF with clickable project and documentation links. It selects OpenCS Labs, QubitX, NOVA, Nexora and VesselWatch, with live links on the project entries. Sources and generated artifacts live in `resume/`; the site serves `public/resume.pdf`.

| File | Purpose |
|---|---|
| `resume/resume.tex` | single-page LaTeX source |
| `resume/resume.pdf` | compiled PDF (also copied to `public/resume.pdf`) |
| `resume/resume_ai.pdf` | AI/LLM engineering variant (one page) |
| `resume/resume_sde.pdf` | SDE/backend engineering variant (one page) |
| `resume/resume_audit.md` | repository audit and claim verification for both variants |
| `resume/resume.docx` | editable Word document (generated with Pandoc) |
| `resume/resume.txt` | plain-text ATS version (`pdftotext -layout`) |

Rebuild with:
```bash
cd resume
pdflatex resume.tex && pdflatex resume.tex
pdftotext -layout resume.pdf resume.txt
pandoc resume.tex -o resume.docx
cp resume.pdf ../public/resume.pdf
```

## Content provenance
- Competitive-programming figures were read on 11 Dec 2026 from the Codeforces API, LeetCode GraphQL and the CodeChef profile page. CodeChef rating is a 20 Nov 2026 snapshot; its solved count was confirmed on 11 Dec.
- Project claims come from each repository's README, docs and recorded results. The `honest` field in `src/data/projects.ts` records what is not done or not verified.
- Live links were verified on 11 Dec 2026 with HTTP requests and browser checks. NOVA's compile/execute API, the Proximity search endpoint, AI Pond’s `/api/demo`, and Outlast/BKT hydration were tested directly.
- BKT is public but its Supabase dataset is empty, so the site shows no menu/deal rows. This is stated instead of implying populated data.
- VesselWatch is a team project. The backend contribution is user-reported: the shared repository's commits are attributed to teammates because the team pair-programmed on shared laptops.
- No invented metrics, users, ratings, deployments or awards. Demo links are shown only when a real public URL exists.

## Docs
- `docs/PROJECT_INVENTORY.md` — repository-by-repository audit, deployment blockers and resume inclusion.
- `LEARNING_PLAN.md` — the December 2026 plan to be able to defend every claim.

## Credits
The IIT Bhilai emblem is from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Logo_IIT_Bhilai.png) (CC BY-SA 4.0) and remains a mark of IIT Bhilai.
