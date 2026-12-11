import Reveal from './Reveal'
import Tilt from './Tilt'
import SectionHead from './SectionHead'

// Each line is tied to a project where it was actually used.
const map = [
  {
    title: 'Languages',
    items: [
      ['C++', 'NOVA compiler'],
      ['Python', 'OpenCS, QubitX, research'],
      ['TypeScript / JavaScript', 'Gearbox, web frontends'],
      ['SQL', 'NOVA-SQL, Postgres'],
    ],
  },
  {
    title: 'Backend & tooling',
    items: [
      ['FastAPI, REST APIs', 'OpenCS, QubitX, NOVA'],
      ['PostgreSQL, Redis', 'OpenCS, Nexora, Gearbox'],
      ['nginx, multi-node deploys', 'OpenCS, Nexora'],
      ['Docker, GitHub Actions', 'CI/CD, rollbacks'],
      ['Git, Linux', 'daily'],
      ['Testing', 'pytest, fuzzing, differential tests'],
    ],
  },
  {
    title: 'AI / ML',
    items: [
      ['PyTorch, Transformers', 'QubitX, backdoor study'],
      ['NLP', 'retrieval, NLI, NER, text-to-circuit'],
      ['LLM applications', 'Ollama, RAG, hint guards'],
      ['Training & evaluation', 'baselines and ablations'],
      ['Dataset processing', 'code corpora, poisoned sets'],
    ],
  },
  {
    title: 'Computer science',
    items: [
      ['Data structures & algorithms', 'competitive programming'],
      ['Compiler design', 'LR(1), SSA, optimization'],
      ['Operating systems, networks', 'coursework'],
      ['Distributed-systems patterns', 'outbox, idempotency, replicas'],
    ],
  },
  {
    title: 'Working knowledge',
    items: [
      ['Kafka, Airflow', 'VesselWatch pipeline (backend scope)'],
      ['Terraform / AWS', 'Gearbox defined, not deployed'],
      ['Qiskit, PennyLane, Cirq', 'QubitX circuit execution'],
      ['Kubernetes manifests', 'OpenCS; deployment ran natively'],
    ],
  },
]

const learning = ['LangGraph', 'LangChain', 'MCP', 'multi-agent orchestration', 'agent evaluation', 'advanced RAG', 'Kubernetes operations']

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="wrap">
        <SectionHead
          no="04"
          label="Engineering"
          title={
            <>
              A map of what I work with, <span className="serif-i text-silver">and where I used it.</span>
            </>
          }
          sub="Not a list of badges. Each line points at something I built with it; the working-knowledge card is marked separately."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {map.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.07}>
              <Tilt className="h-full rounded-2xl" lift={30}>
              <div className="card-edge h-full rounded-2xl border border-line bg-gradient-to-b from-[#0c1428]/95 to-[#080d1c]/95 p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)] md:p-8">
              <p className="eyebrow mb-7 text-indigo">{g.title}</p>
              <ul className="space-y-5">
                {g.items.map(([name, where]) => (
                  <li key={name}>
                    <p className="text-[1.02rem] tracking-tight">{name}</p>
                    <p className="mt-0.5 font-mono text-[0.72rem] text-dim">{where}</p>
                  </li>
                ))}
              </ul>
              </div>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 rounded-2xl border border-line bg-[#080d1c]/70 p-7 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow text-warm">Learning next · December 2026</p>
              <span className="font-mono text-[0.68rem] text-dim">planned study, not claimed experience</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.78rem] text-silver" aria-label="Learning roadmap">
              {learning.map((l) => (<li key={l}>— {l}</li>))}
            </ul>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-dim">
              The plan and the interview questions for each item live in the repository&apos;s LEARNING_PLAN.md. They move
              into the list above only after I have built something with them.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
