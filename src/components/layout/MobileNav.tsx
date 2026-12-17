import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SidebarContent } from './Sidebar';
import { navItems } from './navigation';
import { profile } from '../../data/profile';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const currentNav =
    navItems.find((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    ) ?? navItems[0];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a0a]/95 backdrop-blur lg:hidden">
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            className="truncate font-mono text-sm font-medium text-zinc-100 hover:text-white"
          >
            {profile.shortName}
          </Link>
          <span aria-hidden="true" className="text-zinc-700">
            /
          </span>
          <span className="truncate font-mono text-xs text-zinc-400">{currentNav.label}</span>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-navigation-drawer"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
        >
          {open ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-14 z-50 flex">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-14 bg-black/75"
          />
          <div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="relative z-10 h-[calc(100vh-3.5rem)] w-72 max-w-[85vw] overflow-y-auto border-r border-zinc-800 bg-[#0a0a0a]"
          >
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
