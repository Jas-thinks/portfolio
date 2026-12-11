import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react'
import { site } from '../data/site'
import { asset } from '../lib/asset'
import { GithubIcon } from './icons'

export default function Hero({ resume }: { resume: boolean }) {
  return (
    <section id="top" className="relative flex min-h-[92svh] items-center pb-24 pt-32">
      <div className="wrap grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <p className="eyebrow mb-7 flex items-center gap-3 text-warm">
            <span className="h-1.5 w-1.5 rounded-full bg-warm" />
            2023 — 2027 · Open to SDE and AI engineering internships
          </p>

          <h1 className="text-[clamp(3.4rem,8.6vw,7.8rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            Jaswinder <span className="serif-i text-[#a5d8ff]">Singh</span>
          </h1>

          <div className="mt-8 flex items-center gap-3">
            <img src={asset('assets/iit-bhilai-logo.webp')} width={36} height={36} alt="IIT Bhilai emblem" className="h-9 w-9 rounded-full ring-1 ring-line" />
            <p className="eyebrow leading-relaxed !text-silver">
              Computer Science &amp; Engineering
              <br />
              Indian Institute of Technology Bhilai
            </p>
          </div>

          <p className="mt-7 max-w-xl text-[clamp(1.05rem,1.7vw,1.25rem)] leading-relaxed text-ink/85">
            I build backend systems and AI tools: multi-node services, databases that enforce their own invariants, and
            LLM pipelines that are evaluated rather than assumed.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              Explore My Work <ArrowDown size={16} />
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className="btn">
              <GithubIcon size={16} /> GitHub <ArrowUpRight size={14} className="opacity-60" />
            </a>
            {resume && (
              <a href={asset('resume.pdf')} target="_blank" rel="noreferrer" className="btn">
                <FileText size={16} /> Resume
              </a>
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-[400px]">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <img
              src={asset('assets/jaswinder.webp')}
              srcSet={`${asset('assets/jaswinder-sm.webp')} 480w, ${asset('assets/jaswinder.webp')} 900w`}
              sizes="(min-width: 768px) 400px, 300px"
              width={900}
              height={900}
              alt="Portrait of Jaswinder Singh"
              fetchPriority="high"
              className="aspect-square h-full w-full object-cover object-[50%_28%]"
            />
          </div>
          <p className="mt-3 font-mono text-[0.7rem] text-dim">IIT Bhilai · Computer Science</p>
        </div>
      </div>
    </section>
  )
}
