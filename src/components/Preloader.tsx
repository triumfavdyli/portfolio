import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1500);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      aria-hidden
    >
      <div className="flex flex-col items-center gap-5">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl font-semibold tracking-tight text-ink-100"
        >
          Triumf Avdyli<span className="text-accent">.</span>
        </motion.span>
        <div className="h-px w-28 overflow-hidden bg-ink-800">
          <motion.div
            className="h-full bg-accent"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.15, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
