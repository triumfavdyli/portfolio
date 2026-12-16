import { Briefcase } from 'lucide-react';
import { experience } from '@/data/portfolio';
import { Reveal, SectionHeading } from './shared';

export default function Experience() {
  return (
    <section id="experience" className="section-border relative">
      <div className="container-px mx-auto max-w-6xl py-24 md:py-36">
        <SectionHeading index="03" title="Experience" />

        <div className="mt-16 flex flex-col gap-16">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <article className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-accent">
                      <Briefcase size={15} strokeWidth={1.75} />
                    </span>
                    <p className="font-mono text-xs uppercase tracking-wider text-ink-400">
                      {job.period}
                    </p>
                  </div>
                  <p className="mt-3 pl-[3.25rem] text-xs text-ink-500">{job.location}</p>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-display text-2xl font-medium text-ink-100">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{job.company}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-400">
                    {job.summary}
                  </p>

                  <ul className="mt-6 flex max-w-2xl flex-col gap-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-300">
                        <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ink-700/80 px-3 py-1 font-mono text-xs text-ink-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
