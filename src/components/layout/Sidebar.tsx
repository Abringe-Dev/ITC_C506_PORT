import { NavLink, Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { navItems, type NavItem } from './navigation';
import { profile } from '../../data/profile';

function SidebarLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const Icon = item.icon;
  const isCourse = item.group === 'course';

  return (
    <NavLink
      to={item.to}
      end={item.to === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          'group flex items-center gap-3 rounded-sm px-2.5 py-2 font-mono text-[13px] transition-colors duration-150',
          isCourse
            ? isActive
              ? 'border border-zinc-700 bg-zinc-900/90 text-zinc-100'
              : 'border border-zinc-800/80 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/60 hover:text-zinc-100'
            : isActive
              ? 'bg-zinc-900/80 text-zinc-100'
              : 'text-zinc-400 hover:bg-zinc-900/40 hover:text-zinc-100',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={15}
            strokeWidth={1.6}
            aria-hidden="true"
            className={
              isActive
                ? 'shrink-0 text-zinc-100'
                : 'shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-300'
            }
          />
          <span className="flex min-w-0 flex-col">
            <span className="truncate">{item.label}</span>
            {item.sublabel && (
              <span className="truncate text-[11px] text-zinc-500 group-hover:text-zinc-400">
                {item.sublabel}
              </span>
            )}
          </span>
          {isActive && (
            <span
              aria-hidden="true"
              className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-200"
            />
          )}
        </>
      )}
    </NavLink>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const primaryItems = navItems.filter((item) => item.group === 'primary');
  const courseItems = navItems.filter((item) => item.group === 'course');
  const secondaryItems = navItems.filter((item) => item.group === 'secondary');
  const termItems = navItems.filter((item) => item.group === 'terms');

  return (
    <div className="flex h-full flex-col justify-between px-5 py-6">
      <div>
        <div className="mb-5">
          <Link
            to="/"
            onClick={onNavigate}
            className="inline-block font-mono text-sm font-medium tracking-tight text-zinc-100 transition-colors hover:text-white"
          >
            {profile.fullName}
          </Link>
          <p className="mt-1 font-mono text-[11px] text-zinc-500">
            BSIT · Jose Rizal University
          </p>
        </div>

        <hr className="mb-4 border-zinc-800/80" />

        <nav aria-label="Primary ePortfolio navigation" className="space-y-5">
          <ul className="space-y-1">
            {primaryItems.map((item) => (
              <li key={item.to}>
                <SidebarLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>

          <div>
            <p className="mb-2 px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              Featured Course
            </p>
            <ul className="space-y-1">
              {courseItems.map((item) => (
                <li key={item.to}>
                  <SidebarLink item={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-zinc-800/80" />

          <ul className="space-y-1">
            {secondaryItems.map((item) => (
              <li key={item.to}>
                <SidebarLink item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>

          <hr className="border-zinc-800/80" />

          <div>
            <p className="mb-2 px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              Academic Terms
            </p>
            <ul className="space-y-1">
              {termItems.map((item) => (
                <li key={item.to}>
                  <SidebarLink item={item} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      <div className="mt-8 border-t border-zinc-800/80 pt-4">
        <p className="text-[11px] leading-relaxed text-zinc-500">
          For academic inquiries &amp; collaboration, reach me at
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-2 inline-flex items-center gap-2 font-mono text-[11.5px] text-zinc-300 transition-colors hover:text-white"
        >
          <Mail size={13} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-zinc-500" />
          <span className="truncate">{profile.email}</span>
        </a>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside
      aria-label="Sidebar navigation"
      className="fixed inset-y-0 left-0 z-30 hidden w-64 overflow-y-auto border-r border-zinc-800/80 bg-[#0a0a0a] lg:block"
    >
      <SidebarContent />
    </aside>
  );
}
