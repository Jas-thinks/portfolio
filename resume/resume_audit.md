# Resume Audit — AI and SDE Variants

Date: 2026-12-12 · Source of truth for personal details: existing `resume/resume.pdf` (unchanged).

## Repositories inspected

All five repositories were cloned at their current `main` and read from README, architecture docs, source and recorded results.

| Project | Repository | Last commit | Verified state | Public deployment |
|---|---|---|---|---|
| Vulnerable Code Analysis using LLMs (PLBART backdoor) | `github.com/Jas-thinks/lstm-code-backdoor-detection` | 2026-12-01 | Complete B.Tech research package; PLBART code, evidence CSV, audit log, report | Temporary public demo (results viewer; not durable) |
| QubitX | `github.com/Jas-thinks/QubitX` | 2026-11-20 | Working NLP pipeline and `eval/results/REPORT.md` | None (needs Postgres+pgvector, Redis, local Ollama) |
| OpenCS Labs | `github.com/Jas-thinks/opencs-labs` | 2026-12-03 | 12-node deployment runbook, backend, tests; campus intranet only | Temporary public demo (app + demo login; not durable) |
| Nexora | `github.com/Jas-thinks/nexora` | 2026-11-19 | Compose stack, distributed-system doc, 387 tests on Postgres+Redis | Temporary public demo (quick tunnel; not durable) |
| Interview Prep Platform | `github.com/Jas-thinks/interview-prep-platform` | 2026-11-19 | Working full-stack app, judge worker, 4,375-question bank | Temporary public demo (quick tunnel; not durable) |

## Prioritization rationale

**AI resume:** Backdoor research → QubitX → Nexora → Interview Prep → OpenCS Labs.
This is the only order where the first four projects have verified LLM/NLP/ML work. OpenCS Labs is placed last because its autograder is deterministic (no LLM component); it appears only for its fail-closed sandbox and notebook assessment infrastructure, with no AI claim attached.

**SDE resume:** OpenCS Labs → Nexora → Interview Prep → QubitX → Backdoor research.
Ordered by verified backend/systems depth: multi-node deployment and storage concurrency first, then distributed services and CI/CD, then API/auth/queue design, then a full-stack service, then a reproducible ML pipeline. QubitX and the backdoor study are reframed around engineering rather than model metrics.

Other profile repositories (NOVA, VesselWatch, Gearbox, AI Pond, BKT, Outlast Media and others) were enumerated during the profile audit but excluded to keep the requested five-project set and a one-page layout. NOVA is the only one with a verified public demo (`https://nova-compiler-psi.vercel.app`); it remains on your combined `resume.pdf`.

## Verified technologies and metrics used

- **Backdoor/PLBART:** hash-disjoint splits, AST trigger insertion, AST-checked renamer (887/887 identical AST), fp16 autocast + gradient accumulation, validation-BLEU checkpointing. Metrics from `contributions/jaswinder/plbart-backdoor/evidence/experiment_results.csv`: 100% ASR (1000/1000), 0.8% clean false activation, 99.1% ASR at 5% poison share with 0.6% false activation, 100% ASR on 887 renamed functions, UniXcoder 95.67% ASR and clean BLEU-4 16.7612, independent audit 50 checks / 0 failures.
- **QubitX:** hybrid dense + full-text retrieval with RRF and cross-encoder reranking (MRR@10 0.796, Recall@5 0.873, n=104), out-of-scope decline F1 0.982, cascade intent macro-F1 0.962 (test_real, n=80), T5/Qwen-LoRA execution accuracy 0.680/0.660, NLI checks, `make eval` harness.
- **Nexora:** 3 FastAPI + 2 Next.js replicas behind nginx, PostgreSQL 16 + pgvector, Redis, DB-backed queue, atomic job claims, Redis/advisory-lock leader election, network-less executor, 387 backend tests, BKT mastery model, BM25 + metadata-boosted retrieval, prompt-injection sanitisation, GHCR CI/CD with smoke test and rollback.
- **Interview Prep:** Express + MongoDB, JWT access + rotating hashed refresh tokens, rate limiting, server-side answer keys, async Judge0 queue with atomic claims, 4,375 questions, SM-2 scheduling, XP/leaderboard, React 19 + Monaco, measured single-machine load test (~2,800 req/s cached stats, ~765 req/s authenticated problems).
- **OpenCS Labs:** `deploy/distributed/inventory.json` confirms 12 nodes, 4 API replicas, 4 Hub shards; `OpenCSLocalSpawner`; content-addressed snapshots; 409 optimistic concurrency; `--network none`, `--cap-drop ALL`, memory/CPU/PID limits, fail-closed grading; DB outbox; 28 `test_*.py` modules.

## Corrections made against older resume/portfolio copy

- **OpenCS API replicas:** current inventory has four (`api1..api4`), not three; the new resumes use four.
- **OpenCS test modules:** 28 pytest files currently exist; the old copy said 15. The new resumes use 28.
- **QubitX cascade score:** the evaluation table reports macro-F1 0.962 for the cascade on `test_real`; the LLM-only row is 0.963. The resumes use 0.962.
- **Codeforces:** the hyperlink was removed at your request; the header now shows the label without a URL. The per-account claims (488 problems, 47 contests, 1,448 peak, 1,065 current) were replaced with the platform-agnostic achievement you asked for: 500 problems solved across coding platforms. Re-add the profile link when the account is ready.
- **CodeChef/LeetCode:** CodeChef profile returns 145 solved; LeetCode blocks automated requests, so 121/1446 is taken from your existing resume and the 11 Dec portfolio snapshot.

## Claims deliberately excluded

- Agentic AI, AI agents and tool calling: no implementation evidence in any repository.
- Nexora vector/embedding RAG: `backend/app/rag/service.py` states embeddings are not used yet; only BM25 + metadata boosts are described.
- Nexora capacity, load-test results or production deployment: README states none were run/deployed.
- OpenCS public demo, LLM autograder and 400-concurrent-user figure: intranet only, deterministic grader, and 400 is a design target.
- OpenCS database replication/failover: source docs conflict, and your own portfolio declines to claim it. Removed from the SDE resume.
- Interview Prep streaming AI tutor/leaderboard marketing line: only code-verified features were used (tutor exists in code, but no streaming claim was made).
- Any invented users, latency, accuracy or scale numbers.

## Final validation performed

- The combined `resume.pdf` was preserved during the original audit; at your later request it was updated with OpenCS Labs and Nexora Live Demo links (NOVA already had one), recompiled, and copied to `public/resume.pdf`.
- Both new PDFs compile with pdfTeX, one A4 page each, 0 overfull boxes.
- 20 clickable annotations per PDF (email + 5 header links + 5 projects × GitHub title/footer + 4 Live Demo links); extracted with pypdf.
- All GitHub, portfolio and CodeChef URLs return HTTP 200. LeetCode and LinkedIn block scripted requests (403/999) but are the exact profile URLs you supplied; Codeforces is intentionally unlinked.
- Text extraction checked for clipping, placeholders and LaTeX residue.
- Files: `resume/resume_ai.pdf`, `resume/resume_sde.pdf`, plus LaTeX sources and this audit.

## Temporary public demos (2026-12-12)

OpenCS Labs, Nexora, Interview Prep and the backdoor results viewer were exposed through account-less Cloudflare quick tunnels served from this machine. They were verified in a real browser (Nexora landing page, Interview Prep landing page, Streamlit UniXcoder page showing BLEU-4 16.7612) and the OpenCS demo login was exercised end to end (`student@opencs.local` / `opencs-demo`).

They are linked as **Live Demo** in all three resumes and on the portfolio. They remain account-less Cloudflare quick tunnels: no uptime guarantee, they stop when this machine or the tunnel process stops, and they get a new URL on restart. For durable demo links, the same stacks need a VPS or a named Cloudflare tunnel, and Interview Prep can use its existing Render blueprint plus Vercel config. OpenCS Labs is exposed as the app only; its notebook/JupyterHub links still target the local hub origin, so notebook execution is not fully public. QubitX was not exposed: it needs local Ollama models and about 6 GB of free disk, which this machine does not have.
