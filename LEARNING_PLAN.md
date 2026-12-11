# December 2026 learning plan

Goal: be able to defend every technical statement on the resume and portfolio, out loud, with the repository open.

This is a study plan, not a list of new claims. A technology moves into the resume only after there is code or a measured artifact behind it. Anything marked **roadmap** is not claimed as experience today.

## How to use this

For each track:

1. Read the linked files in the repository; do not rely on the README summary.
2. Draw the data flow from memory, then check it.
3. Answer the questions without notes.
4. Do the exercise, even if it is small.
5. Mark the track green only when you can explain a failure mode and a trade-off, not just the happy path.

Keep a `notes/` folder with one page per track. If a claim cannot be traced to a file or a measured result, remove it from the resume.

## Progress table

| # | Track | Evidence to be able to open | Defense criterion |
|---|---|---|---|
| 1 | OpenCS architecture and system design | `opencs-labs/HLD.md`, `docs/deployment/DEPLOYMENT_ARCHITECTURE.md`, `docs/ADR/009` | Explain the 12-host topology, autosave conflict, grader isolation, and the DB-doc contradiction |
| 2 | Modern web development | `Portfolio/src`, `opencs-labs/frontend`, `QubitX/frontend` | Explain base paths, React state, accessibility, and why the portfolio is static |
| 3 | Backend engineering | `opencs-labs/backend/app`, `nexora/backend`, `QubitX/backend` | Explain auth, replication, idempotency, and what happens when a dependency dies |
| 4 | DBMS and SQL | `NOVA` SQL engine, `gearbox` migrations, OpenCS notebook versions | Write the queries, explain the indexes and constraints, and defend the isolation level |
| 5 | LLD and HLD | `nexora/docs/architecture`, `gearbox/docs/adr`, `opencs-labs/docs/ADR` | Design a notebook platform and a rental marketplace on a whiteboard |
| 6 | ML and DL fundamentals | `QubitX` intent/NER code, `lstm-code-backdoor-detection` | Explain a transformer block, contrastive loss, NLI, and what the metrics mean |
| 7 | LLM architecture and RAG | `QubitX` retrieval/NLI/eval code and `eval/results/REPORT.md` | Explain hybrid retrieval, RRF, reranking, faithfulness, and why the numbers are small |
| 8 | Agentic AI (roadmap) | Build a small LangGraph/LangChain agent; MCP docs | Explain tool calling, state, memory, retries, and evaluation with a working demo |
| 9 | QubitX internals | `explanation.md`, `NLP_IMPLEMENTATION_PLAN.md`, `CHECKLIST.md` | Answer every number in the evaluation report and its limitations |
| 10 | VesselWatch internals | `oil-spill-detection/README.md`, `orchestration/`, `backend/` | Explain the Kafka contract, trigger budget, Airflow DAG, and your backend scope |

---

## Track 1 — OpenCS Labs architecture and system design

**What you must know**

- Why the design chose JupyterHub instead of writing kernel lifecycle management.
- The difference between `KubeSpawner` (HLD target) and `OpenCSLocalSpawner` (what actually ran), and why the hosts made Kubernetes impossible.
- Request path: browser → nginx SPA (`/api` proxy) → nginx load balancer → one of 3 Uvicorn/FastAPI replicas → PostgreSQL. Each backend is paired with a Hub for notebook work.
- Why notebook files are the working copy but SQL is the system of record.
- Content-addressed snapshots: canonical JSON → SHA-256 → gzip; deduplication; immutable versions.
- Autosave: interval + `base_version`; identical content is a no-op; stale content returns `409 VERSION_CONFLICT`.
- Grading: append-only rubric revisions; automated score retained; TA override; submission points at an immutable blob.
- Sandbox: network-less Docker container or Kubernetes Job, `--cap-drop ALL`, no-new-privileges, read-only root, PID/CPU/memory limits, default-deny namespace. Fail closed if unavailable.
- DB outbox + in-process asyncio worker with retry/backoff, instead of Redis/Celery.
- Observability: Prometheus rules/Grafana dashboard manifests exist; know whether they were deployed in the verified environment (they were not part of the native tmux deployment).

**Interview questions**

- Why not run student code in the FastAPI process? What exactly can it reach today?
- Two browser tabs autosave the same notebook. Walk through the requests and the final state.
- Why a content hash instead of a monotonically increasing version?
- Why an outbox instead of writing directly to a queue? What happens if the worker crashes after commit?
- Three API replicas are stateless. What is stateful, and how is it shared?
- A Hub node dies. What does a student see? What does the backend do?
- The docs disagree about database replication. How would you establish the truth?
- What would you change before claiming 400 concurrent users?

**Exercises**

- Draw the topology from memory, including ports and what is browser-facing vs server-to-server.
- Run the autosave conflict test and explain the assertions.
- Read `grader.py`; list every isolation flag and what it prevents.
- Write a failure-mode table for each of the 12 hosts (single point of failure vs degraded).
- Compare DB outbox vs Kafka for this workload; write the trade-off in 10 lines.

**Do not say** "Kubernetes deployment" or "high availability" or "Pyodide". None is supported.

## Track 2 — Modern web development

**What you must know**

- React 19 state and effects; why the portfolio uses data modules instead of a CMS.
- Vite `base` and `import.meta.env.BASE_URL`; how `/portfolio/` asset paths were fixed.
- Tailwind 4 theme tokens (`@theme`), responsive layout, `prefers-reduced-motion`.
- Accessibility: landmarks, skip link, focus trap in the case-study dialog, `aria-modal`, keyboard escape.
- Canvas/WebGL fallback: reduced resolution, frame-time adaptation, pause when hidden, CSS fallback.
- In the product apps: Next.js routing, API proxying, auth state, and the difference between static and server-rendered pages.

**Interview questions**

- Why does the site not need a backend?
- How does a modal trap focus, and what breaks if you remove it?
- What is the cost of the aurora shader, and how is it bounded?
- How would you add a project without touching components?
- What breaks when the site is served from a subpath instead of the domain root?

**Exercises**

- Add a ninth project entry to `src/data/projects.ts` and confirm it renders with no component change.
- Throttle the CPU and check the adaptive shader behaviour.
- Run Lighthouse (or Chrome performance panel) on the built site; record the three worst issues.
- Navigate the whole site with the keyboard only.

## Track 3 — Backend engineering

**What you must know**

- FastAPI request lifecycle, dependency injection, schemas, error mapping.
- SQLAlchemy 2 sessions, transactions, and where commits happen relative to the outbox insert.
- Auth: token issuance/validation, password hashing, role checks, 404 vs 403 to avoid leaking resource existence.
- Idempotency: Redis claim + unique DB key; what happens on a retry after a crash between the two.
- Rate limiting with Redis Lua; why atomicity matters.
- Cache-aside with single-flight; invalidation.
- Graceful failure: timeouts, retries, backoff, dead-letter queues.

**Interview questions**

- Walk through one authenticated request from nginx to the database.
- Where is the transaction boundary for a booking plus its outbox row?
- A client retries a POST after a timeout. How do you avoid a double charge?
- Redis is down. Which features degrade, and which fail?
- Why 3 API replicas instead of one bigger process?
- How do you test a background worker deterministically?

**Exercises**

- Add a failing dependency to a local Compose service and observe the API error contract.
- Write a test that sends the same idempotency key twice and asserts one effect.
- Explain the difference between retry, timeout, and circuit breaker using your own code.

## Track 4 — DBMS and SQL

**What you must know**

- B+ tree indexes, composite indexes, selectivity, and when an index hurts.
- PostgreSQL `EXCLUDE USING gist` with `daterange`; why application-level checks race.
- Unique constraints as the final idempotency backstop.
- Isolation levels, MVCC, row locks, `SELECT ... FOR UPDATE`, and `SKIP LOCKED`.
- Partial indexes and query plans; reading `EXPLAIN ANALYZE`.
- pgvector: distance operators, index types, recall/latency trade-offs.
- 3-valued NULL logic and the binder in NOVA-SQL.

**Interview questions**

- Why can a `SELECT` followed by an `INSERT` still double-book a camera?
- Design the schema and constraint for bookings. What does the exclusion constraint cost?
- Why `SKIP LOCKED` in an outbox relay? What if two relays run?
- When would you denormalise for analytics? How does OpenCS avoid a warehouse?
- Explain a query plan for a slow analytics query and the index you would add.

**Exercises**

- Reproduce an overlapping booking attempt and show the database error.
- Write the outbox relay query and explain each clause.
- Run `EXPLAIN ANALYZE` on one OpenCS analytics query; add a targeted index in a branch and compare.
- Implement the same 5 queries in the NOVA SQL engine and SQLite; compare plans.

## Track 5 — LLD and HLD

**What you must know**

- Requirements → API → data model → consistency → failure modes → capacity.
- HLD for OpenCS: clients, LB, stateless replicas, stateful hubs, DB, object storage, grading plane.
- LLD for Gearbox: entities, state machine, invariants, idempotency, event schema.
- Caching, queues, backpressure, retries, poison messages.
- CAP and PACELC in concrete terms; what consistency the product actually needs.
- Capacity estimation with explicit assumptions, never invented numbers.

**Interview questions**

- Design OpenCS from scratch for 600 students and 400 concurrent notebooks. What changes at 4,000?
- Design a code-judging platform. Where do you isolate untrusted code?
- Design a rate limiter shared by 3 replicas.
- Design an event pipeline that must not lose grade notifications.
- What is your rollback plan for a bad deploy?

**Exercises**

- Whiteboard both systems in 25 minutes each; record yourself.
- Write one ADR for a decision you would change today.
- Produce a failure-mode table and a capacity estimate with labelled assumptions.

## Track 6 — ML and DL fundamentals

**What you must know**

- Linear/logistic regression, loss functions, regularisation, bias/variance.
- Backpropagation; optimisers; learning-rate schedules.
- Transformer block: attention, multi-head, positional information, residual + norm, feed-forward.
- Tokenisation and embeddings; cosine similarity.
- Contrastive learning and why a memory bank (FAISS) helps anomaly scoring.
- NLI as entailment/contradiction/neutral; using it as a faithfulness proxy.
- Evaluation: precision/recall/F1, MRR, Recall@k, ROC AUC, calibration, single-seed caveats.

**Interview questions**

- Explain attention without saying "it attends to important parts".
- Why does the NLI check flag claims, and why is 69% not necessarily bad?
- What does MRR@10 measure that Recall@5 does not?
- Why did the lexicon baseline beat DistilBERT on hand-written messages?
- What would you change to make the backdoor results publishable?

**Exercises**

- Re-derive one metric from the QubitX report by hand from the raw predictions.
- Train the DistilBERT intent model and reproduce the confusion matrix.
- Read one transformer implementation end to end; annotate every tensor shape.

## Track 7 — LLM architecture and RAG

**What you must know**

- Embeddings, chunking, hybrid retrieval (dense + full-text), reciprocal rank fusion.
- Cross-encoder reranking vs bi-encoder retrieval.
- Citation and faithfulness checking; out-of-scope decline.
- Prompting, structured output, repair rounds, fallbacks.
- LoRA: what is frozen, what is trained, rank/alpha, serving.
- Evaluation design: datasets, baselines, ablations, latency, LLM-call percentage.
- Cost/latency trade-offs of a cascade router.

**Interview questions**

- Why RRF instead of score normalisation?
- When does a cross-encoder cost more than it is worth?
- How do you stop a tutor from inventing a citation?
- How do you evaluate a RAG system without a large labelled set?
- Why is the quiz yield 8/60, and is that a failure?
- How would you serve this to 1,000 users without a GPU per user?

**Exercises**

- Rebuild the retrieval index and reproduce MRR/Recall.
- Add one new evaluation question and show the before/after.
- Replace the reranker with a no-op and measure the delta.
- Write the failure analysis for every number in `REPORT.md`.

## Track 8 — Agentic AI (roadmap, not claimed)

**What you must know before claiming it**

- Tool calling and JSON-schema-constrained arguments.
- Agent loop: plan → act → observe → revise; stopping conditions and budgets.
- State/memory: short-term conversation, long-term store, retrieval, summarisation.
- Multi-agent patterns and why most tasks do not need them.
- Guardrails, allow-lists, sandboxing, human approval.
- Evaluation: task success, tool-call correctness, trajectory quality, cost, latency.
- LangGraph state machines and LangChain interfaces; MCP as a tool/context protocol.

**Interview questions**

- When is an agent worse than a fixed pipeline?
- How do you prevent an infinite tool loop?
- How do you evaluate a multi-step agent, not just the final answer?
- Where does memory live, and how do you expire it?
- What is MCP solving that a normal function-calling API does not?

**Exercises (build these before adding the keywords)**

1. Add a tool-calling agent to QubitX that can run a circuit and read the result; constrain it to two tools.
2. Re-implement the QubitX hint flow as an explicit LangGraph state machine; compare failure modes.
3. Write an agent evaluation with 20 tasks and a trajectory rubric.
4. Expose one read-only QubitX operation through MCP; document the security boundary.

Only after exercise 3 should "agent evaluation" move out of the roadmap.

## Track 9 — QubitX internals

**What you must know**

- The full message path, including follow-up rewriting and the cascade threshold.
- What each fallback does when torch/models are unavailable.
- Dataset sizes and why they limit the claims.
- The exact meaning of every headline number.
- The link between the NLP Lab UI and `eval/results/REPORT.md`.

**Interview questions**

- Intent accuracy is 0.963, but p50 latency is 5.3 s. What is the product decision?
- Why did the entity tagger lose to a regex baseline?
- Which component would you remove first to simplify the system?
- How do you know the answer is grounded?
- What happens when Ollama is not running?

**Exercises**

- Trace five messages through the pipeline and record every fallback.
- Break the retriever on purpose and confirm the decline path.
- Re-run `make eval` and diff the report.

## Track 10 — VesselWatch internals

**What you must know**

- Kafka topic contract and why each stage is decoupled.
- AIS message types and failure modes (gaps, spoofing, duplicates).
- Contrastive encoder + FAISS memory bank: what is compared to what.
- Trigger bridge: score, geofence, cooldown; satellite tasking budget.
- Airflow DAG: sensor, Sentinel search/download, YOLOv8 inference.
- Incident state machine: PROCESSING → VERIFIED / FAILED.
- Your actual backend scope. Be explicit that the shared repository does not attribute commits to you.

**Interview questions**

- Why fuse AIS with SAR instead of relying on either alone?
- How do you avoid tasking a satellite for every anomaly?
- What happens when Kafka is unavailable or a consumer lags?
- How would you measure precision/recall without ground truth?
- Which part of this did you write, and how would you prove it?

**Exercises**

- Re-draw the pipeline and the topic contract.
- Write the trigger-bridge decision table.
- Write a validation plan with a labelled dataset and cost per incident.
- Prepare a 60-second honest answer about team attribution.

---

## Interview question bank (mixed)

1. Design a rate limiter for 3 replicas.
2. Why does a database constraint beat a service-level check?
3. Explain `SKIP LOCKED` and a poison message.
4. Walk through an autosave conflict.
5. How do you isolate untrusted code without a VM?
6. What is the difference between idempotency and exactly-once delivery?
7. How do you roll back a bad deployment with stateful migrations?
8. When is caching wrong?
9. Explain RRF and when it fails.
10. How do you evaluate an LLM feature with 80 hand-written examples?
11. What does a p95 latency hide?
12. Why did you choose FastAPI over Django/Express here?
13. What is the smallest change that would make OpenCS HA?
14. How would you load-test OpenCS safely?
15. What would you delete from QubitX to ship faster?
16. Explain a failure you found through testing, and the fix.
17. Which metric would you put on a dashboard first, and why?
18. What is the riskiest claim on your resume, and how do you defend it?
19. What did you not finish, and what would you do next?
20. Why backend/systems/AI, and why now?

## Four-week structure

**Week 1 — foundations and the flagship**
- Tracks 1, 3, 4. Draw OpenCS and Nexora. Reproduce the autosave and booking-invariant tests. Write the failure-mode tables.

**Week 2 — AI engineering**
- Tracks 6, 7, 9. Re-run QubitX evaluation. Re-derive the headline metrics. Write the limitation analysis.

**Week 3 — system design and the second project**
- Tracks 5, 10, and web (2). Two whiteboard designs. VesselWatch validation plan. Portfolio content audit.

**Week 4 — agentic AI and interview simulation**
- Track 8 exercises. Then 10 mock interviews: 3 project deep-dives, 3 DSA, 2 system design, 2 behavioral. Record and review.

## Claim audit before applying

For every resume bullet, fill this in:

| Claim | Evidence file / result | Can I explain the failure mode? | Keep? |
|---|---|---|---|
| 12-host OpenCS topology | `HLD.md`, `DEPLOYMENT_ARCHITECTURE.md` | | |
| Autosave 409 | `docs/ADR/009`, backend tests | | |
| Fail-closed grader | `backend/app/integrations/grader.py` | | |
| DB outbox worker | ADR-009, `backend/app/core/jobs.py` | | |
| QubitX MRR/Recall | `eval/results/REPORT.md` | | |
| NLI 69% flagged | `eval/results/REPORT.md` | | |
| VesselWatch backend | User-reported; not in Git | | |
| Nexora replicas/CI | `docs/architecture`, workflows | | |
| NOVA fuzzing | repository README/results | | |
| Gearbox constraint | migrations + `docs/adr` | | |
| CP numbers | Codeforces/LeetCode/CodeChef APIs, 11 Dec 2026 | | |

If a row cannot be completed, remove or soften the claim. The portfolio's `honest` fields are the fallback wording.
