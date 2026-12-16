import { motion, useReducedMotion } from 'framer-motion';
import { useScroll, useSpring } from 'framer-motion';

const words = [
  'Frontend',
  'Backend',
  'Full-Stack',
  'Web Apps',
  'API Development',
  'Database Design',
  'Responsive Design',
  'User-Focused Design',
  'Clean Code',
  'Problem Solving',
  'Performance',
  'Accessibility',
];

export default function TechMarquee() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div aria-hidden className="relative py-16 md:py-20">
      <motion.div
        className="absolute inset-x-0 top-0 z-50 h-px origin-left bg-accent"
        style={{ scaleX: reduce ? 1 : scaleX }}
      />
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {words.map((word, i) => (
                <span key={`${copy}-${word}`} className="flex items-center">
                  <span
                    className={`whitespace-nowrap px-6 font-display text-6xl font-semibold uppercase tracking-tight md:text-8xl ${
                      i % 2 === 0 ? 'text-ink-100' : 'text-outline'
                    }`}
                  >
                    {word}
                  </span>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
