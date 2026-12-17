import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { navItems } from './navigation';
import { profile } from '../../data/profile';

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    const matched = navItems.find((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    );
    document.title = matched ? matched.pageTitle : `${profile.fullName} — Academic ePortfolio`;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:border focus:border-zinc-600 focus:bg-zinc-900 focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        Skip to main content
      </a>

      <Sidebar />
      <MobileNav />

      <div className="lg:pl-64">
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14 lg:py-16"
        >
          {children}

          <footer className="mt-20 border-t border-zinc-800/80 pt-6 pb-4">
            <div className="flex flex-col gap-2 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
              <p>
                {profile.fullName} · {profile.university} ({profile.yearLevel} BSIT)
              </p>
              <p>ITC-C506 · Exercise #WW-P1</p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
