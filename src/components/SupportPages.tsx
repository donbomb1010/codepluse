import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, HelpCircle, Keyboard, LifeBuoy, Search, Terminal } from 'lucide-react';
import { useDocumentMeta } from '../utils/seo';
import { CP_BADGE, CP_BTN, CP_CARD, CP_INPUT } from '../styles/designSystem';

const FAQ_ENTRIES = [
  {
    q: 'How does the 3-Rep Ghost-Code Mastery method work?',
    a: 'Every topic gives you three deliberate typing reps. In Ghost-Code mode you type the working reference code character-by-character (paste is disabled so muscle memory actually forms) while CodePulse tracks WPM and Accuracy. Reaching 3 reps plus reading/quizzing unlocks mastery tracking and spaced-repetition reminders.'
  },
  {
    q: 'Which languages execute directly in the browser vs simulated/preview?',
    a: 'JavaScript, TypeScript/DSA exercises, HTML/CSS live web preview, SQLite/SQL in-browser result tables, and Flutter/React Native interactive mobile phone previews run natively in your browser without server latency. Systems/compiled runtimes (C, C++, Java, Python, Go, Rust) display verified reference outputs and support optional JUDGE0 remote runner configuration.'
  },
  {
    q: 'Are all 68 tracks really free and usable without an account?',
    a: 'Yes. Guest mode stores your progress, bookmarks, notes, streak, and WPM history in your browser right away. Creating a free account merges your guest progress into your profile so you can earn shareable certificates and appear on the leaderboard.'
  },
  {
    q: 'How do certificates and verification IDs work?',
    a: 'Once you complete 100% of the topics in any track, your Learner Dashboard unlocks an official downloadable SVG Certificate stamped with your name, completion date, and a unique CP-... verification ID verifiable on /verify.'
  },
  {
    q: 'How is Admin Studio secured?',
    a: 'Admin Studio is not exposed in public navigation menus. It opens only at /admin after server-verified password authentication configured through environment variables.'
  }
];

export const FaqPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useDocumentMeta({
    title: 'Frequently Asked Questions — CodePulse',
    description:
      'Answers about Ghost-Code mastery reps, browser code execution, all 68 tracks, accounts, and certificates.',
    path: '/faq',
    keywords: 'CodePulse FAQ, Ghost-Code typing reps, browser code runner, programming certificates',
    jsonLd: {
      '@type': 'FAQPage',
      mainEntity: FAQ_ENTRIES.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    }
  });

  const filtered = FAQ_ENTRIES.filter(
    (item) =>
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <div className={`${CP_CARD} p-6 sm:p-8`}>
        <div className={CP_BADGE.brand}>
          <HelpCircle className="h-3.5 w-3.5" />
          FAQ
        </div>
        <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Everything you need to know about practicing, running code, accounts, and certificates on
          CodePulse.
        </p>

        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQ..."
            aria-label="Search FAQ"
            className={`${CP_INPUT} pl-9`}
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className={`${CP_CARD} overflow-hidden`}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const HelpPage: React.FC = () => {
  useDocumentMeta({
    title: 'Help Center & Keyboard Shortcuts — CodePulse',
    description:
      'Quick-start guide, keyboard shortcuts, workspace modes, and contact support for CodePulse.',
    path: '/help'
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <section className={`${CP_CARD} p-6 sm:p-8`}>
        <div className={CP_BADGE.brand}>
          <LifeBuoy className="h-3.5 w-3.5" />
          Help Center
        </div>
        <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          CodePulse Workspace Guide
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Learn faster with keyboard shortcuts, live mobile/SQL previews, and structured mastery
          reps.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className={`${CP_CARD} p-6 space-y-3`}>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <Keyboard className="h-4 w-4 text-sky-600" />
            Keyboard Shortcuts
          </div>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
              <span>Global Command Search</span>
              <kbd className="rounded bg-slate-100 px-2 py-0.5 font-mono font-bold dark:bg-slate-800">
                Ctrl / Cmd + K
              </kbd>
            </li>
            <li className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
              <span>Close Modals / Palette</span>
              <kbd className="rounded bg-slate-100 px-2 py-0.5 font-mono font-bold dark:bg-slate-800">
                Esc
              </kbd>
            </li>
            <li className="flex items-center justify-between">
              <span>2-Space Indent (Free-Code Mode)</span>
              <kbd className="rounded bg-slate-100 px-2 py-0.5 font-mono font-bold dark:bg-slate-800">
                Tab
              </kbd>
            </li>
          </ul>
        </section>

        <section className={`${CP_CARD} p-6 space-y-3`}>
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <Terminal className="h-4 w-4 text-sky-600" />
            Workspace Modes
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Switch between <strong>Ghost-Code Mode</strong> (paste disabled for deliberate WPM &amp;
            accuracy reps) and <strong>Free-Code Mode</strong> (full editor with paste enabled to
            solve exercises or test custom input).
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link to="/tracks" className={`${CP_BTN.primary} py-2 text-xs`}>
              Explore 68 Tracks
            </Link>
            <Link to="/contact" className={`${CP_BTN.secondary} py-2 text-xs`}>
              Contact Support
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
