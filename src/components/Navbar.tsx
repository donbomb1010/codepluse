import React, { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  Bell,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  Terminal,
  User,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import type { ConceptLesson, Track, UserProgress } from '../types/curriculum';

interface NavbarProps {
  tracks: Track[];
  currentTrack?: Track;
  currentLesson?: ConceptLesson;
  progress: UserProgress;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  tracks,
  currentTrack,
  currentLesson,
  progress,
  onOpenCommandPalette
}) => {
  const { theme, toggleTheme } = useTheme();
  const { user, openAuthModal, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const reviewDueItems = useMemo(() => {
    const list: Array<{ trackId: string; lessonId: string; title: string; nextRep: number }> = [];
    for (const track of tracks) {
      for (const mod of track.modules) {
        for (const lesson of mod.lessons) {
          const reps = progress.repsByLesson[lesson.id] || 0;
          if (reps >= 1 && reps < 3) {
            list.push({
              trackId: track.id,
              lessonId: lesson.id,
              title: `${track.shortName}: ${lesson.title}`,
              nextRep: reps + 1
            });
          }
        }
      }
    }
    return list.slice(0, 5);
  }, [tracks, progress.repsByLesson]);

  const navLinks = [
    { to: '/tracks', label: 'Tracks' },
    { to: '/roadmaps', label: 'Roadmaps' },
    { to: '/practice', label: 'Practice' },
    { to: '/projects', label: 'Projects' },
    { to: '/community', label: 'Community' }
  ];

  const isActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const initials = (user?.displayName || 'U')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 sm:gap-2 sm:px-6">
        {/* Left: Brand & Optional Lesson Breadcrumb */}
        <div className="flex min-w-0 shrink-0 items-center gap-2">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center gap-2 rounded-lg pr-1 text-left transition hover:opacity-90"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white shadow-xs">
              <Terminal className="h-4 w-4" />
            </div>
            <div className="whitespace-nowrap">
              <div className="text-sm font-extrabold tracking-tight text-slate-900 leading-none dark:text-white">
                Code<span className="text-sky-600 dark:text-sky-400">Pulse</span>
              </div>
              <div className="mt-0.5 hidden text-[10px] font-medium text-slate-500 xl:block dark:text-slate-400">
                Developer Mastery Platform
              </div>
            </div>
          </Link>

          {currentTrack && (
            <div className="hidden md:flex shrink-0 items-center gap-1.5 text-slate-400">
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <Link
                to={`/tracks/${currentTrack.id}`}
                className="whitespace-nowrap rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 transition hover:bg-sky-50 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {currentTrack.shortName}
              </Link>
            </div>
          )}

          {currentLesson && (
            <div className="hidden xl:flex min-w-0 items-center gap-1.5 text-slate-400">
              <ChevronRight className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[190px] truncate rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                {currentLesson.stepNumber}. {currentLesson.title}
              </span>
            </div>
          )}
        </div>

        {/* Center: Primary Navigation */}
        {!currentLesson && (
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                  isActive(item.to)
                    ? 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right: Search, XP/Streak, Notifications, Theme, Auth */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search tracks and topics (Ctrl+K)"
            title="Search tracks, topics & projects (Ctrl+K)"
            className="inline-flex h-8 w-8 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-600 transition hover:border-sky-300 hover:bg-white sm:h-8.5 sm:w-auto sm:px-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-sky-600" />
            <span className="hidden sm:inline text-slate-500 dark:text-slate-400">Search</span>
            <kbd className="hidden md:inline rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-950">
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/dashboard"
            className="hidden sm:inline-flex h-8.5 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            title="Daily streak & XP"
          >
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
              <Flame className="h-3.5 w-3.5" />
              {progress.streakDays || 0}d
            </span>
            <span className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />
            <span className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400">
              <Sparkles className="h-3 w-3" />
              {progress.xp} XP
            </span>
          </Link>

          {/* Notifications Bell */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                setProfileOpen(false);
              }}
              aria-label="Open notifications"
              aria-expanded={notifOpen}
              className="relative inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              {reviewDueItems.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[9px] font-extrabold text-white">
                  {reviewDueItems.length}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Study Reminders
                  </span>
                  <Link
                    to="/dashboard"
                    onClick={() => setNotifOpen(false)}
                    className="text-[11px] font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    Dashboard
                  </Link>
                </div>
                {reviewDueItems.length === 0 ? (
                  <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    No pending Rep 2/3 reviews. Practice any topic to build your review queue!
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {reviewDueItems.map((item) => (
                      <li key={item.lessonId}>
                        <Link
                          to={`/tracks/${item.trackId}/${item.lessonId}`}
                          onClick={() => setNotifOpen(false)}
                          className="block rounded-lg bg-slate-50 px-2.5 py-2 text-xs hover:bg-sky-50 dark:bg-slate-800/70 dark:hover:bg-sky-950/60"
                        >
                          <div className="font-semibold text-slate-900 truncate dark:text-slate-100">
                            {item.title}
                          </div>
                          <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                            Rep {item.nextRep} ready for spaced recall
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 sm:h-8.5 sm:w-8.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2 text-xs font-bold text-sky-700 transition hover:bg-sky-100 sm:h-8.5 sm:gap-1.5 sm:px-2.5 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300 cursor-pointer"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-600 text-[10px] font-extrabold text-white">
                  {initials || <User className="h-3 w-3" />}
                </span>
                <span className="hidden sm:inline max-w-[90px] truncate">{user.displayName}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                    <div className="truncate text-xs font-extrabold text-slate-900 dark:text-white">
                      {user.displayName}
                    </div>
                    <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {user.email}
                    </div>
                  </div>
                  <div className="mt-1 space-y-0.5 text-xs font-semibold">
                    <Link
                      to="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5 text-sky-600" />
                      My Learning Dashboard
                    </Link>
                    <Link
                      to={`/u/${user.username}`}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <User className="h-3.5 w-3.5 text-sky-600" />
                      Public Profile
                    </Link>
                    <Link
                      to="/dashboard#bookmarks"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Bookmark className="h-3.5 w-3.5 text-amber-500" />
                      Bookmarks &amp; Notes
                    </Link>
                    <Link
                      to="/dashboard#certificates"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Award className="h-3.5 w-3.5 text-emerald-600" />
                      Certificates
                    </Link>
                    <Link
                      to="/dashboard#settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Settings className="h-3.5 w-3.5 text-slate-500" />
                      Account Settings
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 cursor-pointer"
              >
                Sign Up
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 sm:h-8.5 sm:w-8.5 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="grid gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                location.pathname === '/'
                  ? 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              Home
            </Link>
            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  isActive(item.to)
                    ? 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                isActive('/dashboard')
                  ? 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              My Learning ({progress.streakDays || 0}d &bull; {progress.xp} XP)
            </Link>

            {!user && (
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('login');
                  }}
                  className="rounded-xl border border-slate-200 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuthModal('signup');
                  }}
                  className="rounded-xl bg-sky-600 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};
