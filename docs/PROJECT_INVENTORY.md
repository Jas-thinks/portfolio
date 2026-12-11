# Project inventory and audit

Audited 11 Dec 2026. Public repositories only. The goal is a claim-by-claim source of truth for the portfolio and resume.

## Summary

- 17 public repositories on [github.com/Jas-thinks](https://github.com/Jas-thinks), no forks and no stars.
- 8 featured case studies on the portfolio; 7 more in the archive; 15 project repositories in total (the other two are this portfolio and the profile README).
- No tracked secrets in any inspected repository. One local-only, gitignored operations file contains shared lab credentials; it is untracked and returns 404 on GitHub. It must stay local, and those shared lab credentials should be rotated after the course.
- Five verified public project demos: **NOVA**, **Outlast Media**, **BKT**, **STT Question Bank** and the **Proximity API**, plus the portfolio itself. Everything else has no public deployment; the blockers are recorded below. No demo links were invented.

## Featured projects

| Repository | What it is | Verified evidence | Contribution | Public demo | Resume |
|---|---|---|---|---|---|
| [`opencs-labs`](https://github.com/Jas-thinks/opencs-labs) | Multi-user Data Science teaching platform with persistent Jupyter notebooks | 12 commits (11 by Jaswinder), native 12-host deployment docs, 4 JupyterHub nodes, 3 FastAPI replicas, nginx, 15 backend test modules, hardened grader | Deployment + backend (11/12 commits) | No. IIT Bhilai intranet only; unreachable publicly | Yes, first |
| [`QubitX`](https://github.com/Jas-thinks/QubitX) | Natural-language tutor for quantum computing | 2 commits (solo), full `make eval` report with baselines and ablations, PyTorch/Transformers source | Solo | No. Needs Postgres+pgvector, Redis and local Ollama models | Yes, second |
| [`oil-spill-detection`](https://github.com/Jas-thinks/oil-spill-detection) | VesselWatch: AIS anomaly detection + Sentinel-1 SAR validation | 68 commits by Aayush, Harsh and Krish; Kafka/Airflow/YOLOv8 pipeline documented | Backend, **user-reported**. Git has zero commits under Jaswinder's identity because the team used shared laptops | No. Needs live AIS, Kafka, Airflow, Sentinel credentials and GPU | Yes, third, with team caveat |
| [`nexora`](https://github.com/Jas-thinks/nexora) | AI mentor for DSA, competitive programming and system design | 13 commits (solo), 3 API + 2 web replicas, CI/CD to GHCR, sandbox security tests | Solo | No. Needs a VM, Postgres+pgvector and Redis | Yes |
| [`nova-compiler`](https://github.com/Jas-thinks/nova-compiler) | NOVA language compiler + SQL engine, VM and x86-64 backend | Public C++ repository; fuzzing and SQLite differential results documented. Vercel deployment exposes the real `novac` compiler through a serverless API | Solo | **Yes** — https://nova-compiler-psi.vercel.app | Yes |
| [`lstm-code-backdoor-detection`](https://github.com/Jas-thinks/lstm-code-backdoor-detection) | Backdoor attacks and detectors for code models | Results recorded per run; single-seed limitations documented | Team of three; one workstream presented | No. Streamlit viewer not hosted | Yes (one project slot) |
| [`gearbox`](https://github.com/Jas-thinks/gearbox) | Peer-to-peer camera gear rental as a distributed system | Postgres exclusion constraint, idempotency, outbox/SQS, Terraform | Solo | No. AWS-ready but not deployed | Yes |
| [`AI-POND-RECOMMENDATION`](https://github.com/Jas-thinks/AI-POND-RECOMMENDATION) | Geospatial pond-site ranking | Priority-flood, D8, catchments, TOPSIS; validation script acknowledged as empty | Solo | No. Needs uploaded terrain data | Portfolio only |

## Archive

| Repository | Stack | Status | Resume |
|---|---|---|---|
| [`interview-prep-platform`](https://github.com/Jas-thinks/interview-prep-platform) | React, Express, MongoDB, Judge0, Monaco | Judged workspace, SM-2, leaderboard, DSA visualizer | No |
| [`Network-Science58`](https://github.com/Jas-thinks/Network-Science58) | Python, NetworkX, scikit-learn, Power BI | Coursework network analysis across 8 snapshots | No |
| [`SYSTEM_DESIGN-PROXIMITY-API`](https://github.com/Jas-thinks/SYSTEM_DESIGN-PROXIMITY-API) | Python, FastAPI, BFS | CS559 systems-design lab; **live** API on Vercel | No |
| [`CHAT-Application`](https://github.com/Jas-thinks/CHAT-Application) | Flask-SocketIO, SQLite, Fernet | Real-time encrypted group chat | No |
| [`STT_END_SEMESTER_PROJECT`](https://github.com/Jas-thinks/STT_END_SEMESTER_PROJECT) | JavaScript, JSON | 40-bank timed quiz; **live** static deployment | No |
| [`BKT`](https://github.com/Jas-thinks/BKT) | Next.js 16, React 19, Supabase, Tailwind | Supabase-backed menu/deals/jobs/reviews; **live**, dataset currently empty | No |
| [`Outlast-Media`](https://github.com/Jas-thinks/Outlast-Media) | React 19, TypeScript, Vite, TanStack Query, Zustand | Agency marketing site; **live** on Vercel | No |

## Deployment blockers

| Project | Status | Evidence |
|---|---|---|
| NOVA | **Live** — https://nova-compiler-psi.vercel.app | `/api/health` returns `compiler_found: true`; `/api/compile` executed the arithmetic example and returned baseline + optimized output |
| Outlast Media | **Live** — https://outlast-media.vercel.app | 200, correct title and React assets; waitlist falls back to a simulated service without `VITE_API_BASE_URL` |
| BKT | **Live** — https://bkt-public.vercel.app | Next.js build with Supabase env vars configured in Vercel; page renders, but Supabase tables are empty. Cold starts can take ~25–30 s |
| STT Question Bank | **Live** — https://stt-site.vercel.app/Code/ | Browser test selected DSA/Easy and loaded 20 questions; all JSON banks return 200 |
| Proximity API | **Live** — https://proximity-api-ashy.vercel.app/docs | `/health` returns 10,000 locations; `/search` returned ranked IDs |
| Portfolio | **Live** — https://jas-thinks.github.io/portfolio/ | GitHub Pages; HTTP 200, assets and resume verified |
| OpenCS Labs | No public URL | 12 hosts (or Kubernetes), PostgreSQL, JupyterHub, persistent storage, nginx; verified on the IIT Bhilai intranet only |
| QubitX | No public URL | Postgres+pgvector, Redis and Ollama models; static-only would misrepresent it |
| VesselWatch | No public URL | Live AIS, Kafka, Airflow, Sentinel-1 credentials and GPU YOLOv8 |
| Nexora | No public URL | Docker host, Postgres+pgvector, Redis and sandbox executor |
| Interview Prep Platform | No public URL | Needs MongoDB, a Judge0 service and an Express server; no free credentials/account configured |
| Encrypted Group Chat | No public URL | Flask-SocketIO needs a long-lived WebSocket host; Vercel serverless does not support it |
| AI Pond | Deployment attempted; runtime blocked | Vercel build succeeded, but the function failed to import `rasterio`: `libexpat.so.1` is missing in the runtime. Requires a host with GDAL system libraries |
| Gearbox / backdoor / Network Science | No public URL | AWS services, a Streamlit host/GPU, or a report-only deliverable; deployments would require accounts or billable resources |

## Corrections made during the audit

- NOVA was labelled "Private repository" on the portfolio. It is public as `nova-compiler`; the link and label were fixed.
- OpenCS Labs and VesselWatch were only in the archive. Both are now featured; OpenCS leads.
- The CP snapshot was from 20 Nov. It was refreshed to 11 Dec with per-platform dates.
- The project count changed from 6 featured + 9 archive to 8 featured + 7 archive (15 project repositories total).
- The GitHub profile README called NOVA private, linked the portfolio source instead of the live site, and listed OpenCS last. It now leads with OpenCS, links the live portfolio and resume, and uses the 11 Dec CP figures.
- Deployment audit found live Vercel projects not exposed by GitHub homepage fields: NOVA (serverless compiler API) and Outlast Media. Both are linked as Live Demo actions. BKT was initially protected by Vercel Authentication; a new public deployment now exists.
- Deployed three more projects on free Vercel tiers: Proximity API (FastAPI service), STT question bank (static quiz) and BKT (public Next.js deployment with Supabase env vars). All were tested; BKT's dataset is empty.

## Requested projects not found

- **Webboard**: no public or private repository, local source tree, or GitHub code match exists. It was not added; adding it would require inventing a project.
- **Speech-to-Text (STT)**: the only repository named STT is `STT_END_SEMESTER_PROJECT`, a Software Tools & Techniques interview question bank, not an ASR system. It is included in the archive as a live quiz, not as a speech project.

## Resume selection

The resume uses five projects: **OpenCS Labs, QubitX, NOVA, STT Question Bank and VesselWatch**. Webboard was requested but has no repository or source anywhere, so NOVA occupies that slot explicitly rather than inventing a project. The only STT repository is the Software Tools & Techniques interview question bank, not an ASR system; it is presented under that real name. NOVA and the STT question bank have verified public demos; the other three list GitHub because their full stacks need infrastructure that is not free-feasible.

## Claims deliberately not made

- **OpenCS high availability / replication.** The local operations note describes a primary, sync standby and async replica; `DEPLOYMENT_ARCHITECTURE.md` and `FINAL_DEPLOYMENT_REPORT.md` describe a single primary with no replication. The sources conflict, so the portfolio claims only that PostgreSQL was deployed.
- **OpenCS Pyodide execution.** No Pyodide code exists in the repository.
- **OpenCS 400 concurrent users.** That is an HLD target, not a load-test result.
- **QubitX foundation model.** It uses fine-tuned adapters and hosted/local LLMs, not a model trained from scratch.
- **VesselWatch accuracy or latency.** No quantitative evaluation is published in the repository.
- **CGPA.** Excluded from the resume.
