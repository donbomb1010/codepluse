import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';

interface FooterProps {
  trackCount?: number;
}

export const Footer: React.FC<FooterProps> = ({ trackCount = 68 }) => {
  const currentYear = 2026;

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white pb-20 pt-10 lg:pb-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        {/* Brand */}
        <div className="space-y-3 lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white shadow-xs">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Code<span className="text-sky-600 dark:text-sky-400">Pulse</span>
            </span>
          </Link>
          <p className="max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Production-ready interactive coding platform across {trackCount} programming tracks,
            built around deliberate 3-rep Ghost-Code typing, live browser &amp; mobile previews,
            SQL query tables, and judged exercises.
          </p>
          <div className="flex items-center gap-3 pt-1 text-xs">
            <a
              href="https://github.com/donbomb1010/codepluse"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:border-sky-300 hover:text-sky-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              GitHub Repository
            </a>
          </div>
        </div>

        {/* Popular Tracks */}
        <div className="space-y-2.5 text-xs">
          <div className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Tracks
          </div>
          <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
            <li>
              <Link to="/tracks" className="hover:text-sky-600 dark:hover:text-sky-400">
                All {trackCount} Tracks
              </Link>
            </li>
            <li>
              <Link to="/tracks/dsa" className="hover:text-sky-600 dark:hover:text-sky-400">
                Data Structures &amp; Algorithms
              </Link>
            </li>
            <li>
              <Link to="/tracks/python" className="hover:text-sky-600 dark:hover:text-sky-400">
                Python Programming
              </Link>
            </li>
            <li>
              <Link to="/tracks/javascript" className="hover:text-sky-600 dark:hover:text-sky-400">
                JavaScript ES6+
              </Link>
            </li>
            <li>
              <Link to="/tracks/flutter" className="hover:text-sky-600 dark:hover:text-sky-400">
                Flutter &amp; Dart
              </Link>
            </li>
            <li>
              <Link to="/tracks/sql" className="hover:text-sky-600 dark:hover:text-sky-400">
                SQL Databases
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="space-y-2.5 text-xs">
          <div className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Resources
          </div>
          <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
            <li>
              <Link to="/roadmaps" className="hover:text-sky-600 dark:hover:text-sky-400">
                Learning Roadmaps
              </Link>
            </li>
            <li>
              <Link to="/practice" className="hover:text-sky-600 dark:hover:text-sky-400">
                Practice Problem Bank
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-sky-600 dark:hover:text-sky-400">
                Capstone Projects
              </Link>
            </li>
            <li>
              <Link to="/community" className="hover:text-sky-600 dark:hover:text-sky-400">
                Community Q&amp;A
              </Link>
            </li>
            <li>
              <Link to="/verify" className="hover:text-sky-600 dark:hover:text-sky-400">
                Verify Certificate
              </Link>
            </li>
          </ul>
        </div>

        {/* Company & Legal */}
        <div className="space-y-2.5 text-xs">
          <div className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Company &amp; Legal
          </div>
          <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
            <li>
              <Link to="/about" className="hover:text-sky-600 dark:hover:text-sky-400">
                About CodePulse
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-sky-600 dark:hover:text-sky-400">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/help" className="hover:text-sky-600 dark:hover:text-sky-400">
                Help &amp; Shortcuts
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-sky-600 dark:hover:text-sky-400">
                Contact Support
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-sky-600 dark:hover:text-sky-400">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-sky-600 dark:hover:text-sky-400">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-slate-100 px-4 pt-6 text-xs text-slate-500 sm:flex-row sm:px-6 dark:border-slate-900 dark:text-slate-400">
        <div>&copy; {currentYear} CodePulse. Built for focused programming mastery.</div>
        <div>{trackCount} interactive language &amp; CS tracks &bull; Verified curriculum</div>
      </div>
    </footer>
  );
};
