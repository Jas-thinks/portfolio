export type VisualKind = 'opencs' | 'qubitx' | 'vessel' | 'nexora' | 'nova' | 'backdoor' | 'gearbox' | 'pond'

export type Project = {
  id: string
  index: string
  title: string
  kicker: string
  summary: string
  highlights: string[]
  visual: VisualKind
  stack: string[]
  repo?: string // omitted when the repository is private
  repoNote?: string
  role?: string
  contribution: string
  status: string
  problem: string
  architecture: string
  built: string[]
  interesting: string[]
  results: string[]
  demo?: string
  demoNote?: string
  explore: string
  honest: string
}

// Every claim here comes from the repository's README/docs/results. "honest" records what is NOT done.
export const projects: Project[] = [
  {
    id: 'opencs',
    index: '01',
    title: 'OpenCS Labs',
    kicker: 'A multi-node teaching platform with isolated, persistent notebooks',
    summary:
      'Data Science courses run on real Jupyter notebooks. Three FastAPI replicas sit behind nginx, four JupyterHub nodes spawn per-student servers, and student code is graded in a sandbox that never touches the API process.',
    highlights: [
      'Native 12-host topology: nginx frontend + load balancer, 3 Uvicorn/FastAPI replicas, 4 JupyterHub nodes with a custom per-user spawner, and PostgreSQL 16.',
      'Content-addressed notebook snapshots (SHA-256 + gzip) with interval autosave and optimistic concurrency: a stale write gets 409, never a silent overwrite.',
      'Fail-closed grading runs student code outside the API — network-less Docker with dropped capabilities and CPU/memory/PID limits, or a hardened Kubernetes Job with a read-only root in a default-deny namespace; a DB outbox drives notifications.',
    ],
    visual: 'opencs',
    stack: ['FastAPI', 'React', 'JupyterHub', 'PostgreSQL', 'Nginx', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/Jas-thinks/opencs-labs',
    role: 'Team project · 11 of 12 commits',
    contribution:
      'I authored 11 of the 12 commits: the native multi-node deployment, the local JupyterHub spawner, notebook versioning and autosave, rubric grading and analytics. One commit is by a teammate.',
    status: 'Deployed on the IIT Bhilai intranet',
    problem:
      'A class needs up to 600 students working in notebooks without seeing each other files, and teaching staff need a gradeable, auditable record of submitted work that does not depend on a file a student can keep editing.',
    architecture:
      'Browser → nginx SPA (/api proxy) → nginx load balancer → 3 × Uvicorn/FastAPI → PostgreSQL 16. Each backend is paired with one of 4 JupyterHub nodes running OpenCSLocalSpawner. Grading runs outside the API in a network-less Docker container or a Kubernetes Job.',
    built: [
      'Native 12-host deployment with no Docker or systemd on the hosts: nginx frontend and load balancer, 3 Uvicorn backends, 4 JupyterHub nodes, PostgreSQL, PID-supervised processes and mapped-port routing.',
      'OpenCSLocalSpawner, a LocalProcessSpawner subclass that gives each Hub user an isolated home without creating an OS account per student.',
      'Content-addressed notebook snapshots (canonical JSON → SHA-256 → gzip) plus interval autosave with optimistic concurrency: a stale base version returns 409 instead of overwriting.',
      'Rubric-based grading with append-only revisions, automated checks, and an isolated grader that drops capabilities, removes the network and pins CPU/memory (plus a read-only root and default-deny namespace on the Kubernetes path). If no sandbox is available the API fails explicitly.',
      'A DB outbox with an in-process asyncio worker (retry/backoff) for grade notifications, autosave pruning and idle-session cleanup, so no Redis or Celery is required.',
    ],
    interesting: [
      'The high-level design specified JupyterHub + KubeSpawner + Kubernetes, but the lab hosts had neither Kubernetes nor Docker. Rather than fake it, I wrote a native local spawner and documented the deviation in an ADR.',
      'The database documentation contradicts itself: one file describes a primary with sync standby and async replica, another describes one primary with no replication. I refuse to claim high availability when the sources disagree.',
      'Port-mapped URLs had to work in the browser while services still talked over the internal bridge network — every returned notebook URL is external, with no localhost or 172.17 address.',
    ],
    results: [
      '15 backend test modules run in GitHub Actions (auth, notebooks, autosave, grading, migrations, security, acceptance).',
      'The deployment report records EXTERNAL_KERNEL_OK 3.1.1 with pandas on all four Hub nodes.',
      'Grading is fail-closed: a missing sandbox returns an error, never an invented pass.',
    ],
    demoNote: 'Campus intranet only — the live environment is not publicly reachable. A walkthrough is available on request.',
    explore: 'Start with HLD.md and docs/deployment/DEPLOYMENT_ARCHITECTURE.md, then docs/ADR/009 and backend/app/integrations/grader.py.',
    honest:
      'No public demo. Kubernetes/KubeSpawner manifests exist but the verified deployment is native. Pyodide execution was never implemented. The 400-concurrent-user figure is a design target, never a load-test result. Database replication is not claimed.',
  },
  {
    id: 'qubitx',
    index: '02',
    title: 'QubitX',
    kicker: 'A natural-language tutor for quantum computing',
    summary:
      'Build circuits visually, run them on three simulators, and talk to a tutor whose every NLP component has a dataset, a baseline, metrics and an ablation — including the results that are weak.',
    highlights: [
      'Hybrid dense + full-text retrieval with RRF and cross-encoder reranking: MRR@10 0.796 and Recall@5 0.873 on 104 questions, plus an out-of-scope decline gate.',
      'Cascade intent router (macro-F1 0.963) and T5 / Qwen-LoRA text-to-circuit parsers (0.680 / 0.660 execution accuracy) behind a one-repair LLM fallback.',
      'NLI faithfulness checks flagged 69% of cited claims; Socratic hints held a 0% leak rate across 54 hints; `make eval` reproduces every baseline and ablation.',
    ],
    visual: 'qubitx',
    stack: ['PyTorch', 'Transformers', 'pgvector', 'FastAPI', 'React', 'Qiskit · PennyLane · Cirq'],
    repo: 'https://github.com/Jas-thinks/QubitX',
    role: 'Solo project',
    contribution:
      'Solo: NLP pipeline, retrieval and evaluation harness, FastAPI backend, and the React NLP Lab that exposes every measured result.',
    status: 'Evaluation report generated 16 Nov 2026',
    problem:
      'LLM tutors sound confident while being wrong. For a technical subject, answers need sources, claims need checking, and circuits need to actually run.',
    architecture:
      'React → FastAPI → Postgres + pgvector and Redis. A message is normalised, rewritten with dialogue history, routed by a cascade intent classifier, tagged for entities, then answered by hybrid retrieval (dense ∥ full-text → RRF → cross-encoder) or by a fine-tuned text-to-circuit parser (T5 / Qwen-LoRA). Cited claims pass through an NLI check.',
    built: [
      'Cascade intent router (DistilBERT first, LLM only when unsure) and an entity tagger.',
      'Hybrid retrieval (dense + full-text, reciprocal rank fusion) with a cross-encoder reranker and an out-of-scope decline gate.',
      'NLI faithfulness check on every cited claim, and a fine-tuned text-to-circuit parser (T5 and Qwen + LoRA) with a one-repair LLM fallback.',
      'Socratic hints with a leak guard, grounded quiz generation, and an in-app NLP Lab with a "Why this answer?" trace.',
      'A reproducible `make eval` harness that writes eval/results/REPORT.md from the datasets in data/nlp/.',
    ],
    interesting: [
      'The evaluation is designed to say no: the NLI check flagged 69% of tutor claim sentences, and only 8 of 60 generated quiz questions survived every filter.',
      'On hand-written messages the lexicon + regex entity baseline beat the DistilBERT tagger (F1 0.959 vs 0.888), which is reported rather than hidden.',
      'The LLM router is accurate (macro-F1 0.963) but slow (p50 ≈ 5.3 s); the cascade exists to buy latency back where confidence is high.',
    ],
    results: [
      'Intent macro-F1 0.963 on 80 hand-written messages (cascade).',
      'Retrieval MRR@10 0.796 and Recall@5 0.873 on 104 test questions (hybrid + rerank).',
      'Text-to-circuit execution accuracy 0.680 (T5-small) and 0.660 (Qwen-LoRA) on 50 hand-written requests.',
      '54 Socratic hints over 6 challenges: 0% leak rate after the guard.',
    ],
    demoNote: 'No public demo: the full stack needs PostgreSQL + pgvector, Redis and local Ollama models.',
    explore: 'eval/results/REPORT.md has every table. explanation.md walks through the repository end to end.',
    honest:
      'Fine-tuned adapters, not a foundation model trained from scratch. Retrieval and intent numbers are on small, hand-built test sets — an experiment log, not a benchmark.',
  },
  {
    id: 'vessel',
    index: '03',
    title: 'VesselWatch',
    kicker: 'Oil-spill detection from AIS anomalies and Sentinel-1 SAR',
    summary:
      'A four-person B.Tech project that fuses live vessel traffic with satellite radar: Kafka carries AIS positions, a contrastive encoder flags suspicious tracks, and Airflow triggers Sentinel-1 validation with YOLOv8.',
    highlights: [
      'Event-driven AIS pipeline: WebSocket ingestion → Kafka → Transformer contrastive encoder + FAISS memory bank → anomaly events → Kafka SAR triggers.',
      'Trigger bridge applies score, geofence and cooldown rules before an Airflow DAG searches/downloads Sentinel-1 imagery and runs YOLOv8 inference.',
      'Incidents follow explicit PROCESSING → VERIFIED / FAILED states across FastAPI services and a Next.js dashboard; backend scope is user-reported because the team used shared laptops.',
    ],
    visual: 'vessel',
    stack: ['Kafka', 'Airflow', 'PyTorch', 'YOLOv8', 'FAISS', 'FastAPI', 'Next.js'],
    repo: 'https://github.com/Jas-thinks/oil-spill-detection',
    role: 'Team of four · backend (user-reported)',
    contribution:
      'I worked on the backend/API layer. We pair-programmed on each other laptops, so the 68 commits in the shared repository are attributed to my teammates; the pipeline and model work are theirs.',
    status: 'B.Tech project · repository complete',
    problem:
      'Illegal oil discharges are hard to catch: AIS can be switched off or spoofed, and SAR satellites only cover a location intermittently. The system has to decide when a suspicious track is worth spending a satellite task on.',
    architecture:
      'AIS WebSocket → Kafka raw positions → stream processor → Kafka cleaned tracks/features → Transformer contrastive encoder + FAISS memory bank → anomaly events → trigger bridge (score, geofence, cooldown) → Kafka SAR trigger → Airflow (Kafka sensor → Sentinel search/download → YOLOv8) → incident state store.',
    built: [
      'Five-stage event-driven pipeline with explicit Kafka topic contracts between ingestion, detection, triggering and validation (team).',
      'Transformer contrastive encoder with a FAISS memory bank for vessel-track anomaly scoring (team).',
      'Airflow DAG that validates an anomaly against Sentinel-1 SAR imagery and runs YOLOv8 inference (team).',
      'FastAPI services and a Next.js operations dashboard with incident state transitions (backend work was mine).',
    ],
    interesting: [
      'The trigger bridge applies score, geofence and cooldown rules so a noisy model cannot drain satellite tasking budget.',
      'Incidents move through explicit states (PROCESSING → VERIFIED / FAILED) instead of being a fire-and-forget prediction.',
      'The repository documents the topic contract and service boundaries, so stages can be replaced independently.',
    ],
    results: [
      'No detection accuracy, latency or tasking-cost numbers are published in the repository; the README describes the design, not measured performance.',
    ],
    demoNote: 'No public demo: needs live AIS streams, Kafka, Airflow, Sentinel-1 credentials and GPU inference.',
    explore: 'README.md has the topic contract and architecture; backend/ and orchestration/ hold the service and DAG code.',
    honest:
      'Team project, and my contribution is user-reported rather than visible in Git history. The README calls the system production-grade, but that is a design claim; no quantitative evaluation is included. The development roadmap is still open.',
  },
  {
    id: 'nexora',
    index: '04',
    title: 'Nexora',
    kicker: 'AI mentor for DSA, competitive programming and system design',
    summary:
      'Builds a model of what you know from your real submissions, then tells you what to practise next, why, and how to get unstuck without handing over the answer.',
    highlights: [
      '3 FastAPI + 2 Next.js replicas behind nginx, backed by PostgreSQL + pgvector, Redis and a DB-backed job queue; CI/CD ships GHCR images with a smoke test and rollback.',
      'Bayesian knowledge tracing over problem patterns drives daily challenges and revision, with a disclosed holdout against a rating-matched baseline.',
      'Network-less sandbox executor and stress tester find the smallest input where a solution and brute force disagree; an output-flood deadlock is fixed and regression-tested.',
    ],
    visual: 'nexora',
    stack: ['FastAPI', 'Next.js', 'Postgres + pgvector', 'Redis', 'Docker', 'GitHub Actions'],
    repo: 'https://github.com/Jas-thinks/nexora',
    role: 'Solo project',
    contribution:
      'Solo: mastery model, daily-challenge holdout, mentor, sandbox executor and stress tester, distributed deployment and CI/CD.',
    status: 'In active development',
    problem:
      'Practice platforms show you a list of problems. They rarely tell you which pattern you are weak at, when you are about to forget one, or how to get a hint without spoiling the solution.',
    architecture:
      'Browser → Caddy TLS → nginx load balancer → 2 Next.js web replicas and 3 FastAPI replicas → PostgreSQL + pgvector and Redis; a background worker shares the job queue, and an executor runs untrusted code in sandbox containers.',
    built: [
      'A mastery model (Bayesian knowledge tracing) over problem patterns, fed by real submission verdicts.',
      'Daily challenge picked from weak and due-for-revision patterns, with a disclosed holdout experiment against a rating-matched baseline.',
      'AI mentor with a hint ladder (never the full answer first), retrieval over first-party notes and an offline fallback when no model is configured.',
      'Coding studio and stress tester that runs C++/Python/Java/JS in network-less sandbox containers and finds the smallest input where a solution and a brute force disagree.',
      'System Design Lab: a written plan plus an architecture canvas, reviewed by a rule checker and the mentor.',
    ],
    interesting: [
      'Runs as a small fleet of stateless processes: 3 API replicas, 2 web replicas, a worker and an executor behind nginx, with CI/CD to GHCR images, a smoke test and automatic rollback.',
      'A sandbox bug found by testing: output flooding blocked container kill because the pipe was not drained. Fixed and covered by tests.',
      'The repository documents its own limits: which patterns cannot be measured yet, and which results are synthetic.',
    ],
    results: [
      'CI/CD publishes GHCR images and the compose stack defines 3 API + 2 web replicas, worker, executor, Postgres, Redis and nginx.',
      'Sandbox output-flood failure reproduced, fixed and covered by tests.',
    ],
    demoNote: 'No public demo: the production stack needs a VM, Postgres + pgvector and Redis.',
    explore:
      'Start with docs/architecture/distributed-system.md, then the sandbox security tests in backend/tests.',
    honest:
      'Not yet deployed to a real VM, and no measured effect on learners yet. Hosted-LLM review quality is unverified: only a local model was tried.',
  },
  {
    id: 'nova',
    index: '05',
    title: 'NOVA',
    kicker: 'Two compilers, one native backend, one studio',
    summary:
      'A statically typed language compiled through an LR(1) parser, SSA analyses and an optimizer down to a VM and x86-64, plus a SQL compiler. Verified by differential fuzzing against independent oracles.',
    highlights: [
      'Hand-written lexer + canonical LR(1) parser generator (432 states, 0 conflicts), three-address IR, CFG/dominators/liveness, pruned SSA and seven optimization passes.',
      'Bytecode VM with a time-travel debugger and an x86-64 backend; differential fuzzing agrees across four execution paths on 1,000 programs, and the SQL engine matched SQLite on 4,910 queries.',
      'The live deployment bundles the native `novac` compiler behind a serverless API with compile, execute and step-debug endpoints, capped at 64 KiB source and 10 s compile time.',
    ],
    visual: 'nova',
    stack: ['C++17', 'x86-64', 'FastAPI', 'React', 'TypeScript', 'LSP'],
    repo: 'https://github.com/Jas-thinks/nova-compiler',
    demo: 'https://nova-compiler-psi.vercel.app',
    role: 'Solo project',
    contribution: 'Solo: lexer, parser generator, IR/SSA, optimizations, VM, x86-64 backend, SQL engine and studio.',
    status: 'Live demo · CI green on GitHub Actions',
    problem:
      'Compilers are easy to get subtly wrong. I wanted to build the whole pipeline and prove each stage correct, not just make examples run.',
    architecture:
      'Source → hand-written lexer → canonical LR(1) parser → three-address IR → CFG/dominators/liveness → pruned SSA → 7 optimization passes → stack bytecode VM or x86-64 with linear-scan register allocation. NOVA-SQL has its own parser, binder, rule optimizer and bytecode executor.',
    built: [
      'Hand-written lexer and a canonical LR(1) parser generator (432 states, 0 conflicts) with panic-mode error recovery and "did you mean" diagnostics.',
      'Three-address IR, CFG, dominators, liveness, pruned SSA and seven optimization passes including interprocedural inlining.',
      'Stack bytecode VM with a time-travel debugger, and a native x86-64 backend with a linear-scan register allocator.',
      'NOVA-SQL: parser, binder with 3-valued NULL logic, rule-based optimizer (predicate pushdown, hash join, top-N) and a bytecode executor.',
      'A 20-page studio that visualises real compiler output: AST, IR, CFG, optimizer, debugger, native code.',
    ],
    interesting: [
      'Reference interpreter, VM, optimized VM and native code agree on 1000 random programs.',
      'The SQL engine agreed with SQLite on 4,910 random queries. The fuzzer found a real bug along the way.',
      'Register allocation gave no gain on the sieve benchmark, and the README says so instead of hiding it.',
    ],
    results: [
      'Differential fuzzing: 1000 random programs agree across four execution paths.',
      'SQL differential testing: 4,910 random queries matched SQLite.',
      'Measured: native fib(35) ≈ 12× faster than CPython; inlining made a hot loop 2.2× faster.',
    ],
    explore: 'The screenshot is the Optimization Lab. Each number in it is measured from a real run of the compiler.',
    honest:
      'The native backend targets x86-64 only. Benchmark numbers come from the project own harness, not an external suite.',
  },
  {
    id: 'backdoor',
    index: '06',
    title: 'Backdoors in Code Models',
    kicker: 'Poisoning a code-summarization model, and trying to catch it',
    summary:
      'B.Tech research project on adversarial backdoors in neural code models: injecting triggers, measuring attack success, and evaluating detectors.',
    highlights: [
      'Reproduced a trigger attack on CodeT5 at 5/10/20% poison budgets: attack success rose 65.4% → 75.7% → 97.8% with fixed seed, test set and decoding.',
      'Extended to UniXcoder with clean and poisoned victims plus two detectors: spectral signature (ROC AUC 0.49) and OAS-shrinkage Mahalanobis (21.6% recall at 6% FPR).',
      'Streamlit results viewer and an independent verifier recompute headline metrics from recorded artifacts; every result is single-seed and labelled as such.',
    ],
    visual: 'backdoor',
    stack: ['Python', 'PyTorch', 'CodeT5', 'UniXcoder', 'Streamlit'],
    repo: 'https://github.com/Jas-thinks/lstm-code-backdoor-detection',
    role: 'Team of three · presented one of three workstreams',
    contribution:
      'Team of three. I presented one of the three workstreams and contributed to the shared experiment code and results viewer.',
    status: 'Single-seed results, reported as such',
    problem:
      'If a code model is trained on poisoned data, a trigger in the input can make it emit an attacker-chosen output while it behaves normally otherwise. How easily can that be done, and can the poison be filtered out?',
    architecture:
      'Poisoned fine-tuning of CodeT5 and UniXcoder → trigger evaluation on held-out inputs → spectral-signature and OAS-Mahalanobis detectors → Streamlit viewer backed by recorded run artifacts.',
    built: [
      'Reproduced the attack on CodeT5 across three poison budgets with identical test cases, seed and decoding.',
      'Extended the study to UniXcoder, a model outside the original paper: clean fine-tuning, a poisoned victim, and two detectors (spectral signature, and an OAS-shrinkage Mahalanobis detector).',
      'A Streamlit results viewer and an independent verifier that recomputes the headline metrics.',
    ],
    interesting: [
      'Attack success on CodeT5 rose from 65% to 98% as the poison budget went from 5% to 20%.',
      'Detection was much harder: the better detector recovered about 22% of triggered inputs at 6% false positives, and the spectral signature was close to chance (ROC AUC 0.49).',
    ],
    results: [
      'CodeT5 attack success: 65.4% → 75.7% → 97.8% at 5% / 10% / 20% poison.',
      'UniXcoder detectors recovered 4.6% (spectral) and 21.6% (OAS Mahalanobis) of triggered inputs.',
    ],
    demoNote: 'Streamlit viewer exists but is not publicly hosted; results are recorded in the repository.',
    explore: 'results/README.md lists every recorded run, and docs/ holds the protocol and limitations.',
    honest:
      'Team project: the repository has contributions from three people. All results are single-seed on one test set. Detection did not work well, and that is the finding.',
  },
  {
    id: 'gearbox',
    index: '07',
    title: 'Gearbox',
    kicker: 'Peer-to-peer camera-gear rental, built as a distributed system',
    summary:
      'A rental marketplace where correctness under concurrency is the point: no double bookings, safe retries and reliable events.',
    highlights: [
      'PostgreSQL GiST exclusion constraint on (equipment, daterange) rejects overlapping bookings at the database layer, removing the read-then-write race.',
      'Redis idempotency claims backed by a unique Postgres key; a transactional outbox and SKIP LOCKED relay publish to SQS with a dead-letter queue and alarm.',
      'Redis Lua rate limiter and cache-aside with single-flight; Terraform defines the AWS stack, with in-memory Redis/SQS fallbacks for local tests.',
    ],
    visual: 'gearbox',
    stack: ['Next.js', 'TypeScript', 'Postgres', 'Redis', 'SQS', 'Terraform'],
    repo: 'https://github.com/Jas-thinks/gearbox',
    role: 'Solo project',
    contribution: 'Solo: schema invariants, idempotency, outbox relay, caching/rate limiting and Terraform definitions.',
    status: 'AWS infrastructure defined in Terraform',
    problem: 'Two people booking the same camera for the same dates, or a client retry charging twice.',
    architecture:
      'Next.js → API → PostgreSQL (daterange exclusion constraint) and Redis (idempotency claims, Lua rate limiter, cache-aside) → transactional outbox → SKIP LOCKED relay → SQS with a dead-letter queue and alarm.',
    built: [
      'Postgres exclusion constraint on (equipment, daterange) so overlapping bookings are impossible at the database level.',
      'Idempotency keys claimed in Redis and enforced by a unique DB key.',
      'Transactional outbox with a SKIP LOCKED relay into SQS, with a dead-letter queue and alarm.',
      'Redis Lua rate limiter and cache-aside with single-flight.',
    ],
    interesting: [
      'The consistency guarantees live in the database, not in application code.',
      'Redis and SQS fall back to in-memory implementations locally, so the tests run without AWS.',
    ],
    results: [
      'Overlapping bookings are rejected by the database constraint, not by a read-then-write race.',
      'Retries are safe: the idempotency key is unique in Postgres as well as claimed in Redis.',
    ],
    demoNote: 'No public demo: AWS-ready Terraform, but no deployed environment.',
    explore: 'docs/ARCHITECTURE.md and the ADRs in docs/adr.',
    honest: 'Written to be AWS-ready. Redis and SQS fall back to in-memory locally.',
  },
  {
    id: 'pond',
    index: '08',
    title: 'AI Pond Intelligence',
    kicker: 'Geospatial decision support for village pond planning',
    summary:
      'Ranks candidate pond sites from terrain and hydrology: priority-flood sink filling, D8 flow, catchments, runoff, land exclusions and TOPSIS scoring.',
    highlights: [
      'Terrain pipeline: priority-flood sink filling → D8 flow direction/accumulation → reverse-BFS catchment delineation from GeoTIFF DEMs or KML contour interpolation.',
      'Combines OpenStreetMap exclusions, beneficiary proximity and five weighted factors via TOPSIS, returning a spatially diversified top-N instead of clustered sites.',
      'FastAPI + Leaflet decision support; missing factors are dropped and weights renormalised, and ranking accuracy is explicitly unvalidated until field data exists.',
    ],
    visual: 'pond',
    stack: ['Python', 'FastAPI', 'Leaflet', 'OpenStreetMap', 'DEM / GeoTIFF'],
    repo: 'https://github.com/Jas-thinks/AI-POND-RECOMMENDATION',
    role: 'Solo project',
    contribution: 'Solo: terrain processing, hydrology, exclusion rules, TOPSIS ranking, FastAPI and Leaflet frontend.',
    status: 'Preliminary planning tool',
    problem:
      'Choosing where to dig a village pond means judging slope, drainage, catchment, land use and who can actually reach it.',
    architecture:
      'DEM/GeoTIFF or KML contours → priority-flood sink filling → D8 flow direction and accumulation → reverse-BFS catchments → OpenStreetMap exclusions + beneficiary proximity → TOPSIS scoring → spatially diversified top-N served by FastAPI and Leaflet.',
    built: [
      'Elevation from OpenTopography, or interpolated from uploaded KML contours (barycentric / IDW).',
      'Priority-flood, D8 flow direction, flow accumulation and reverse-BFS catchment delineation.',
      'OpenStreetMap exclusions plus beneficiary proximity, with five factors combined by TOPSIS and a spatially diversified top-N.',
    ],
    interesting: [
      'A missing factor is dropped and the weights renormalised, never replaced by a made-up default.',
    ],
    results: [
      'No ground-truth validation yet: the validation script exists but its coordinate list is empty.',
    ],
    demoNote: 'No public demo: the analysis needs uploaded terrain data and a field survey.',
    explore: 'The README walks the analysis workflow stage by stage.',
    honest:
      'No soil data. Ground-truth validation script exists but its coordinate list is still empty, so ranking accuracy is unvalidated. Field survey required.',
  },
]

export type ArchiveItem = {
  title: string
  kind: string
  note: string
  highlights: string[]
  stack: string[]
  repo: string
  demo?: string
  team?: boolean
}

// Everything else on the GitHub profile. Notes are taken from each repository's README or source.
export const archive: ArchiveItem[] = [
  {
    title: 'Interview Prep Platform',
    kind: 'Full-stack web app',
    note: 'Judged multi-language code workspace with hidden tests, SM-2 spaced repetition, XP leaderboard, 4,375-question bank and a DSA visualizer.',
    highlights: [
      'Judge0 executes C++17, Python, Java, JavaScript, C and TypeScript against visible + hidden tests; hidden data never reaches the browser.',
      'SM-2 spaced repetition and placement-readiness scoring with documented weights, backed by a 4,375-question bank across 10 topics.',
    ],
    stack: ['React 19', 'Express', 'MongoDB', 'Judge0', 'Monaco'],
    repo: 'https://github.com/Jas-thinks/interview-prep-platform',
  },
  {
    title: 'Global Migration Networks',
    kind: 'Network science · coursework',
    note: 'Countries as nodes, migrant stocks as weighted edges across 8 snapshots (1990–2024): centrality, community detection and regression.',
    highlights: [
      'Models countries as weighted nodes and migrant stocks as edges across 8 snapshots (1990–2024), computing centrality and community structure with NetworkX.',
      'Regression analysis in scikit-learn with a Power BI dashboard for the final write-up.',
    ],
    stack: ['Python', 'NetworkX', 'scikit-learn', 'Power BI'],
    repo: 'https://github.com/Jas-thinks/Network-Science58',
  },
  {
    title: 'Proximity Search API',
    kind: 'CS559 lab · systems design · live',
    note: 'Live FastAPI service ranking nearby locations by BFS road distance over a 100×100 grid.',
    highlights: [
      'FastAPI endpoint validates latitude/longitude/radius/category, parses road links from text, URL or upload, and caches adjacency by SHA-256.',
      'BFS over the road graph ranks by travel distance rather than straight-line distance; the live API reports 10,000 locations across 8 categories.',
    ],
    stack: ['Python', 'FastAPI', 'BFS'],
    repo: 'https://github.com/Jas-thinks/SYSTEM_DESIGN-PROXIMITY-API',
    demo: 'https://proximity-api-ashy.vercel.app/docs',
  },
  {
    title: 'Encrypted Group Chat',
    kind: 'Real-time app',
    note: 'Real-time group chat over WebSockets with messages encrypted with Fernet and stored in SQLite.',
    highlights: [
      'Flask-SocketIO rooms deliver messages over persistent WebSockets.',
      'Messages are Fernet-encrypted before being persisted in SQLite.',
    ],
    stack: ['Flask-SocketIO', 'SQLite', 'Fernet', 'JavaScript'],
    repo: 'https://github.com/Jas-thinks/CHAT-Application',
  },
  {
    title: 'Interview Question Bank',
    kind: 'Dataset + timed quiz · live',
    note: 'A 40-bank question library with a timed 20-question practice app, deployed as a static site.',
    highlights: [
      '40 JSON question banks across DSA, OS, DBMS, SQL, networks, aptitude, system design, ML, DL and GenAI, with easy/medium/hard/MNC/interview levels.',
      'The browser app samples 20 random questions, runs a per-level countdown and stores study streaks in localStorage.',
    ],
    stack: ['JavaScript', 'JSON'],
    repo: 'https://github.com/Jas-thinks/STT_END_SEMESTER_PROJECT',
    demo: 'https://stt-site.vercel.app/Code/',
  },
  {
    title: 'Bunty Ki Tapree',
    kind: 'Website · local business · live',
    note: 'Next.js 16 + Supabase site for a local chai stall: menu, deals, jobs, reviews and admin forms. Live, though the Supabase dataset is currently empty.',
    highlights: [
      'Next.js 16 App Router server component reads menu, deals, jobs and reviews from Supabase with dynamic rendering.',
      'Admin forms insert jobs, deals and reviews; the public Vercel deployment renders correctly but the Supabase tables currently have no rows.',
    ],
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Tailwind'],
    repo: 'https://github.com/Jas-thinks/BKT',
    demo: 'https://bkt-public.vercel.app/',
  },
  {
    title: 'Outlast Media',
    kind: 'Website · creative agency · live',
    note: 'Marketing site for a creative media agency, deployed on Vercel as a React 19 single-page app.',
    highlights: [
      'React 19 + Vite/TypeScript SPA with React Router 7; routes and below-the-fold sections are code-split with Suspense.',
      'TanStack Query and Zustand manage async/global state; React Hook Form + Zod validate the waitlist, with a typed API client that falls back to a simulated endpoint when no backend URL is configured.',
      'Framer Motion drives reveal transitions, pointer parallax and count-up stats; Vercel rewrites SPA routes and serves hashed assets with immutable caching.',
    ],
    stack: ['React 19', 'Vite', 'TypeScript', 'TanStack Query', 'Zustand', 'Framer Motion'],
    repo: 'https://github.com/Jas-thinks/Outlast-Media',
    demo: 'https://outlast-media.vercel.app',
  },
]
