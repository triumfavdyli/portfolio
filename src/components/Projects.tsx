import { ArrowUpRight, Check, ExternalLink, Github,} from 'lucide-react';
import { projects } from '@/data/portfolio';
import { Reveal, SectionHeading } from './shared';
import soundwave from '../assets/soundwave.png';

function MusicVisual() {
  return (
    <div className="relative w-full overflow-hidden rounded-t-2xl border-b border-ink-800/70 bg-[#252538]">
      <img
        src={soundwave}
        alt="SoundWave music application preview"
        className="block w-full h-auto object-contain"
      />
    </div>
  );
}

function FeaturedProject() {
  const project = projects.find((p) => p.featured)!;
  return (
    <Reveal>
      <article className="group relative overflow-hidden rounded-2xl border border-ink-800/80 bg-ink-900/40 transition-all duration-300 hover:border-accent/30 hover:shadow-[0_0_80px_rgba(232,255,120,0.05)]">
        <MusicVisual />
        <div className="grid gap-8 p-8 md:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              Featured project
            </span>
            <h3 className="mt-3 font-display text-display-md text-ink-100">{project.title}</h3>
            <p className="mt-1 text-sm text-ink-400">{project.tagline}</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-300 md:text-base">
              {project.description}
            </p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-ink-200">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/40 text-accent">
                    <Check size={11} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Github size={16} />
                View source
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-5 py-2.5 text-sm text-ink-100 transition-colors hover:border-accent hover:text-accent"
                >
                  <ExternalLink size={15} />
                  Live demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-ink-800 px-5 py-2.5 text-sm text-ink-500">
                  Live demo coming soon
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-500">
              Technology stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-ink-700/80 bg-ink-950/60 px-3 py-1.5 font-mono text-xs text-ink-300 transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-1 flex-col justify-end border-t border-ink-800/70 pt-6">
              <p className="text-sm leading-relaxed text-ink-400">
                Built end to end: the React + TypeScript interface, the Express API, the
                Sequelize data layer, and the authentication that ties them together.
              </p>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function MoreOnGitHub() {
  return (
    <Reveal delay={0.05}>
      <a
        href="https://github.com/triumfavdyli"
        target="_blank"
        rel="noreferrer noopener"
        className="group flex h-full min-h-[16rem] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-ink-700/80 bg-ink-900/20 p-10 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-ink-900/40"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
          <Github size={22} />
        </span>
        <div>
          <h3 className="font-display text-xl font-medium text-ink-100">More on GitHub</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-400">
            More experiments, coursework and work in progress live on my GitHub —
            take a look at the full list of repositories.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 text-sm text-ink-300 transition-colors group-hover:text-accent">
          github.com/triumfavdyli
          <ArrowUpRight
            size={15}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </a>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-border relative">
      <div className="container-px mx-auto max-w-6xl py-24 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading index="04" title="Featured projects" />
          <Reveal delay={0.1}>
            <a
              href="https://github.com/triumfavdyli"
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-2 text-sm text-ink-400 transition-colors hover:text-accent"
            >
              All repositories on GitHub
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-8">
          <FeaturedProject />
          <MoreOnGitHub />
        </div>
      </div>
    </section>
  );
}
