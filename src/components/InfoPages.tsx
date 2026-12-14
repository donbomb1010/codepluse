import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, Send, ShieldCheck, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../utils/seo';

export const AboutPage: React.FC<{ trackCount: number; topicCount: number }> = ({
  trackCount,
  topicCount
}) => {
  useDocumentMeta({
    title: 'About CodePulse',
    description:
      'Learn how CodePulse combines 3-repetition coding practice, interactive visualizers, and browser execution across 68 developer tracks.',
    path: '/about'
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          <Terminal className="h-3.5 w-3.5" />
          About CodePulse
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
          Built for Muscle Memory, Clear Concept Depth, and Real Practice
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          CodePulse is an interactive programming practice platform spanning {trackCount} languages,
          frameworks, databases, and computer science tracks ({topicCount} structured topics). Every lesson pairs
          clear conceptual explanations with a 3-repetition Ghost-Code &amp; Free-Code workflow, topic quizzes,
          coding exercises, and live browser output previews.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="text-lg font-extrabold text-sky-600 dark:text-sky-400">3 Reps</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Guided Ghost-Code typing followed by unassisted recall and PASS/FAIL output checks.
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="text-lg font-extrabold text-sky-600 dark:text-sky-400">Live UI &amp; SQL</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Interactive Flutter/React Native phone simulators, DSA algorithm visualizers, and live browser SQL tables.
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="text-lg font-extrabold text-sky-600 dark:text-sky-400">Honest Labels</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Every track displays accurate Starter, In Progress, or Complete counts verified from curriculum data.
            </div>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/tracks"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Explore All Tracks
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useDocumentMeta({
    title: 'Contact CodePulse',
    description: 'Send feedback, bug reports, or curriculum suggestions to the CodePulse team.',
    path: '/contact'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[CodePulse Feedback] from ${name || 'Learner'}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          <Mail className="h-3.5 w-3.5" />
          Contact &amp; Feedback
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 dark:text-white">
          Get in Touch
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Found a bug in a lesson, test case, or compiler output? Send a note below or email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-semibold text-sky-600 hover:underline dark:text-sky-400"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>

        {submitted && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Your email draft opened in your mail client. Thank you for helping improve CodePulse!
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Sharma"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label htmlFor="contact-msg" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              Message
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share which track/topic needs help or your suggestion..."
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Send via Email
          </button>
        </form>
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => {
  useDocumentMeta({
    title: 'Privacy Policy',
    description: 'How CodePulse handles local browser storage, optional account sync, and theme preferences.',
    path: '/privacy'
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy Policy
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          CodePulse respects learner privacy. Guest learning progress, bookmarks, notes, quiz scores, and dark-mode
          preferences are stored locally in your browser via <code className="text-sky-600">localStorage</code>.
        </p>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Data Stored</h2>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          If you create a learner account, your display name, email, study streak, XP, completed lessons, notes, and
          certificates are saved so your progress stays synced. When cloud sync (Supabase) is connected by the site
          owner, data is stored securely in your authenticated account record.
        </p>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">2. No Pop-Under Ad Scripts</h2>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          CodePulse does not run pop-under scripts, click-hijacking layers, or third-party behavioral ad trackers.
        </p>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Terms of Service',
    description: 'Terms governing use of CodePulse curriculum, interactive workspaces, and certificates.',
    path: '/terms'
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Terms of Service</h1>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          By accessing CodePulse, you agree to use the interactive coding environment, curriculum materials, and
          community lesson discussions responsibly.
        </p>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Educational Content</h2>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Lessons, syntax references, examples, and test cases are provided for personal and classroom learning.
          Browser code execution runs in a sandboxed JavaScript/SQL context; please avoid executing untrusted scripts.
        </p>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Community Discussions</h2>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Questions and replies posted under lessons must stay respectful and relevant to the topic. Administrators may
          remove spam or off-topic posts.
        </p>
      </div>
    </div>
  );
};
