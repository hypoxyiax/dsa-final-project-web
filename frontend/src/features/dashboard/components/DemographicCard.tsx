import { Link } from 'react-router';
import type { DemographicStat } from '../../../types/dashboard';
import { DEMOGRAPHIC_APPEARANCE } from '../demographicAppearance';

interface DemographicCardProps {
  stat: DemographicStat;
  to: string;
}

/**
 * One demographic card. Every card shares the same height, padding, icon box and type
 * sizes, so labels and numbers line up across the row.
 */
export function DemographicCard({ stat, to }: DemographicCardProps) {
  const look = DEMOGRAPHIC_APPEARANCE[stat.key];
  return (
    <Link
      to={to}
      className={`flex h-stat-card items-center gap-3 rounded-card border border-black/4 py-4 pr-4 pl-3.5 text-card shadow-card transition-[filter] hover:brightness-110 ${look.bg}`}
    >
      <img src={look.icon} alt="" className="size-16 shrink-0 object-contain" />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-base leading-stat font-bold whitespace-nowrap">{stat.label}</span>
        <span className="text-5xl leading-stat font-bold tabular-nums">{stat.value.toLocaleString('en-US')}</span>
      </span>
    </Link>
  );
}
