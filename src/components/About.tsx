import { Reveal, SectionHeading } from './shared';

const principles = [
  {
    title: 'Full stack by default',
    body: 'I work across frontend and backend. A feature isn\u2019t done when the UI looks right — it\u2019s done when the API, the data layer, and the validation behind it all hold up too.',
  },
  {
    title: 'Real problems first',
    body: 'I enjoy solving real-world problems: figuring out what actually needs to be built, then building it in a way that stays maintainable after the first release.',
  },
  {
    title: 'Details compound',
    body: 'Small things add up — clean data handling, sensible structure, interfaces that respond quickly. Careful work at every layer is what makes software feel solid.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-border relative">
      <div className="container-px mx-auto max-w-6xl py-24 md:py-36">
        <SectionHeading index="01" title="About" />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <p className="font-display text-2xl font-medium leading-snug text-ink-200 text-balance md:text-[2rem]">
                I'm a full stack developer from Kosovo. I build complete web applications
                — the interface on the screen, the API behind it, and the database under
                both.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-400">
                That full range is the part of the work I care about most. Designing how a
                screen feels, defining how an endpoint behaves, modeling how data is stored
                — each decision shapes the others, and the best results come from holding
                all of them at once.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-400">
                I've done this in production: developing features, fixing bugs across every
                layer, and improving how applications validate and handle data. The goal is
                always the same — software that works properly and stays that way.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={0.08 * i}>
                  <div className="border-t border-ink-800/70 py-7">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-lg font-medium text-ink-100">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
