import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Reveal } from './shared';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-border relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-60%] left-1/2 h-[24rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/[0.04] blur-[110px]"
      />
      <div className="container-px relative mx-auto max-w-6xl pt-20 pb-10">
        <Reveal>
          <p className="text-center font-display text-[clamp(2.5rem,8vw,6rem)] font-semibold leading-none tracking-tight text-ink-800 select-none">
            Let's work together
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
            >
              Start a conversation
              <ArrowUp
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-ink-800/70 pt-8 sm:flex-row">
          <p className="font-display text-sm font-medium text-ink-200">
            Triumf Avdyli<span className="text-accent">.</span>
            <span className="ml-3 font-sans text-xs text-ink-500">© {year}</span>
          </p>

          <div className="flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-800 text-ink-400 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Github size={15} />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-800 text-ink-400 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-800 text-ink-400 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
