import Reveal from './Reveal'
import SectionHead from './SectionHead'

const decisions = [
  {
    no: '01',
    system: 'OpenCS Labs',
    title: 'Untrusted code never runs in the API process',
    body: 'Practice submissions execute in a short-lived container with no network, all capabilities dropped and CPU/memory/PID limits — or in a Kubernetes Job with a read-only root inside a default-deny namespace. If no sandbox is available, the endpoint returns an error instead of an invented pass.',
    tradeoff: 'Heavier per submission, and two execution strategies must keep one contract.',
    evidence: 'backend/app/integrations/grader.py · infrastructure/kubernetes/grading-namespace.yaml',
  },
  {
    no: '02',
    system: 'Nexora',
    title: 'Drain the pipe before you kill the container',
    body: 'A stress-test run flooded stdout. Killing the sandbox then hung because nothing was draining the pipe, so the process could never reach EOF. The fix keeps reading both streams before waiting, and the regression is now covered by tests.',
    tradeoff: 'The test suite reproduces the failure, not just the happy path.',
    evidence: 'backend sandbox tests · docs/architecture/distributed-system.md',
  },
  {
    no: '03',
    system: 'Gearbox',
    title: 'Put the booking invariant in Postgres',
    body: 'Overlapping rentals are rejected by a GiST exclusion constraint on (equipment, daterange), not by a read-then-write check. Retries are safe through a Redis claim backed by a unique database key, and events leave through a transactional outbox.',
    tradeoff: 'Correctness depends on Postgres constraints; an equivalent store is not a drop-in.',
    evidence: 'docs/ARCHITECTURE.md · docs/adr',
  },
  {
    no: '04',
    system: 'QubitX',
    title: 'An evaluation that is allowed to fail',
    body: 'Every NLP component ships a baseline, an ablation and a measured result. The faithfulness check flagged 69% of tutor claims, and only 8 of 60 generated quiz questions survived filtering. Those numbers are shown in the product, not hidden in a notebook.',
    tradeoff: 'The demo looks less impressive, but every AI claim is measurable.',
    evidence: 'eval/results/REPORT.md · NLP_IMPLEMENTATION_PLAN.md',
  },
]

export default function Systems() {
  return (
    <section id="systems" className="relative py-28 md:py-36">
      <div className="wrap">
        <SectionHead
          no="03"
          label="Engineering case studies"
          title={
            <>
              Decisions that survived <span className="serif-i text-silver">contact with reality.</span>
            </>
          }
          sub="Four problems where the first design was wrong, and what replaced it. Each one points at code you can read."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {decisions.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <article className="card-edge flex h-full flex-col rounded-2xl border border-line bg-gradient-to-b from-[#0c1428]/95 to-[#080d1c]/95 p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)] md:p-8">
                <div className="eyebrow flex items-center gap-3">
                  <span className="text-indigo">{d.no}</span>
                  <span className="h-px w-8 bg-line" />
                  <span>{d.system}</span>
                </div>
                <h3 className="mt-5 text-[1.35rem] leading-tight tracking-[-0.02em]">{d.title}</h3>
                <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-silver">{d.body}</p>
                <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-dim">
                  <span className="eyebrow mr-2 text-warm">Trade-off</span>
                  {d.tradeoff}
                </p>
                <p className="mt-3 break-words font-mono text-[0.68rem] leading-relaxed text-dim">{d.evidence}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
