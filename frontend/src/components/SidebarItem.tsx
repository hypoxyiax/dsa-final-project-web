import { NavLink } from 'react-router';
import type { NavItem } from '../data/navigation';

interface SidebarItemProps {
  item: NavItem;
  expanded: boolean;
}

export function SidebarItem({ item, expanded }: SidebarItemProps) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      aria-label={expanded ? undefined : item.label}
      title={expanded ? undefined : item.label}
      className={({ isActive }) =>
        [
          'flex h-nav-item shrink-0 items-center rounded-nav text-white transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
          expanded ? 'w-full' : 'w-nav-item',
          isActive ? 'bg-nav-active' : 'hover:bg-nav-hover',
        ].join(' ')
      }
    >
      <img src={item.icon} alt="" className="size-nav-item shrink-0" />
      {expanded && (
        <span className="font-display text-nav font-bold whitespace-nowrap">{item.label}</span>
      )}
    </NavLink>
  );
}
