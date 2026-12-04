import { useEffect, useState } from 'react';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import logo from '../assets/sidebar/logo.png';
import { NAV_ITEMS } from '../data/navigation';
import { SidebarItem } from './SidebarItem';

/**
 * Global sidebar (Figma: Sidebar, Size=Collapsed | Expanded).
 * Starts collapsed to icons. Clicking an icon or the toggle expands it;
 * nav items only navigate while expanded (flow doc, section G).
 */
export function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const collapse = () => setExpanded(false);
  const expand = () => setExpanded(true);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const ToggleIcon = expanded ? ChevronsLeft : ChevronsRight;

  return (
    <>
      {expanded && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={collapse}
          className="fixed inset-0 z-30 cursor-default bg-transparent"
        />
      )}
      <nav
        aria-label="Main"
        className={[
          'fixed inset-y-0 left-0 z-40 flex flex-col overflow-hidden bg-navy transition-[width] duration-200',
          expanded ? 'w-sidebar-expanded px-6' : 'w-sidebar px-5',
        ].join(' ')}
      >
        <div className="flex h-34 shrink-0 items-center gap-4 border-b border-card">
          <img src={logo} alt="SINAG" className="-ml-2.5 size-logo shrink-0" />
          {expanded && <span className="font-brand text-brand leading-none text-white">SINAG</span>}
        </div>

        <ul className="mt-14 flex flex-col gap-nav-gap">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <SidebarItem item={item} expanded={expanded} onExpand={expand} onNavigate={collapse} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse menu' : 'Expand menu'}
          className="mt-auto mb-6 flex size-12 cursor-pointer items-center justify-center self-center rounded-nav text-white hover:bg-nav-hover focus-visible:outline-2 focus-visible:outline-white"
        >
          <ToggleIcon className="size-7" aria-hidden />
        </button>
      </nav>
    </>
  );
}
