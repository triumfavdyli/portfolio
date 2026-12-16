import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';

const fade = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[83svh] flex-col justify-start overflow-hidden md:min-h-screen md:justify-end"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/[0.05] blur-[120px]" />
        <div className="absolute bottom-0 right-[-10%] h-[28rem] w-[40rem] rounded-full bg-accent/[0.04] blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 90% 70% at 50% 40%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 40%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="container-px relative mx-auto w-full max-w-6xl pb-8 pt-16 md:pb-28 md:pt-36">
        <motion.div
          initial={reduce ? false : fade.initial}
          animate={fade.animate}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-ink-700/80 bg-ink-900/60 px-4 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success/60 animate-pulse-dot" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <span className="font-mono text-xs tracking-wide text-ink-300">
            Available for new opportunities
          </span>
        </motion.div>

        <h1 className="font-display text-display-xl text-ink-100">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              Triumf
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block text-ink-500"
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              Avdyli<span className="text-accent">.</span>
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={reduce ? false : fade.initial}
            animate={fade.animate}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {profile.title} — {profile.location}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-300 md:text-xl">
              I build complete web applications — from the interface a user touches to the
              API and database behind it. React and TypeScript on the front, Node.js and
              SQL on the back, and the details in between taken seriously.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
              >
                View projects
                <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink-600 px-6 py-3 text-sm text-ink-100 transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Contact me
              </a>
              <div className="ml-1 flex items-center gap-2">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <Github size={17} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-ink-300 transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  <Linkedin size={17} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : fade.initial}
            animate={fade.animate}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="hidden shrink-0 items-center gap-2 font-mono text-xs text-ink-400 md:flex"
          >
            <MapPin size={13} className="text-accent" />
            <span>Kosovo · Working worldwide</span>
            <ArrowUpRight size={13} className="text-ink-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
