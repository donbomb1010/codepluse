import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { ALL_TRACKS } from '../data/tracks';
import { LanguageLogo } from './LanguageLogo';

interface SplashScreenProps {
  trackCount?: number;
  onComplete: () => void;
}

const FEATURED_LOGOS = ['dsa', 'python', 'javascript', 'typescript', 'java', 'cpp', 'go', 'rust'];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  trackCount = ALL_TRACKS.length,
  onComplete
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative flex w-full max-w-lg flex-col items-center text-center">
        {/* Clean Brand Mark */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-lg shadow-sky-600/20"
        >
          <Terminal className="h-8 w-8" />
        </motion.div>

        <motion.h1
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
        >
          Code<span className="text-sky-600">Pulse</span> Developer Studio
        </motion.h1>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.35 }}
          className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600"
        >
          Structured programming tracks from Hello World to production architecture,
          complete Data Structures &amp; Algorithms, and interactive mobile &amp; console output.
        </motion.p>

        {/* Official Language Logo Strip */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.35 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          {FEATURED_LOGOS.map((id) => (
            <LanguageLogo key={id} trackId={id} className="h-10 w-10 p-2" />
          ))}
        </motion.div>

        {/* Loading Bar + Instant Enter */}
        <div className="mt-8 w-full max-w-xs">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-sky-600 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Initializing {trackCount} language &amp; CS tracks...</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
          >
            Open Platform
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
