import { useState } from 'react';
import logo from '../assets/sidebar/logo.png';
import { NAV_ITEMS } from '../data/navigation';
import { SidebarItem } from './SidebarItem';

/**
 * Global sidebar (Figma: Sidebar, Size=Collapsed | Expanded).
 * Collapsed to icons by default; expands over the page on hover or keyboard focus.
 */
export function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      aria-label="Main"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      className={[
        'fixed inset-y-0 left-0 z-40 flex flex-col overflow-hidden bg-navy transition-[width] duration-200',
        expanded ? 'w-sidebar-expanded px-6' : 'w-sidebar px-5',
      ].join(' ')}
    >
      <div className="flex h-34 shrink-0 items-center gap-4 border-b border-card">
        <img src={logo} alt="SINAG" className="-ml-2.5 size-logo shrink-0" />
        {expanded && (
          <span className="font-brand text-brand leading-none text-white">SINAG</span>
        )}
      </div>

      <ul className="mt-14 flex flex-col gap-nav-gap">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <SidebarItem item={item} expanded={expanded} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
