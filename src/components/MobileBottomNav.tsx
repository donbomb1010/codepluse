import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, FolderGit2, Home, LayoutDashboard, Terminal } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();

  // Keep mobile lesson workspaces focused without bottom bar crowding editor/preview panes
  const isLessonWorkspace = /^\/tracks\/[^/]+\/[^/]+/.test(pathname);
  if (isLessonWorkspace || pathname.startsWith('/admin')) {
    return null;
  }

  const items = [
    { to: '/', label: 'Home', icon: Home, active: pathname === '/' },
    {
      to: '/tracks',
      label: 'Tracks',
      icon: BookOpen,
      active: pathname.startsWith('/tracks') || pathname.startsWith('/roadmaps')
    },
    {
      to: '/practice',
      label: 'Practice',
      icon: Terminal,
      active: pathname.startsWith('/practice')
    },
    {
      to: '/projects',
      label: 'Projects',
      icon: FolderGit2,
      active: pathname.startsWith('/projects')
    },
    {
      to: '/dashboard',
      label: 'Learning',
      icon: LayoutDashboard,
      active: pathname.startsWith('/dashboard')
    }
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-950/95"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold transition ${
              item.active
                ? 'text-sky-600 dark:text-sky-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
