import { Link } from 'react-router';
import type { DemographicKey, DemographicStat } from '../../../types/dashboard';
import { DEMOGRAPHIC_APPEARANCE } from '../demographicAppearance';

const ICON_CLASS: Record<DemographicKey, string> = {
  population: 'size-15',
  senior: 'size-15',
  pwd: 'size-12.5 mx-1.25',
  pregnant: 'size-15',
};

interface DemographicCardProps {
  stat: DemographicStat;
  to: string;
}

export function DemographicCard({ stat, to }: DemographicCardProps) {
  const look = DEMOGRAPHIC_APPEARANCE[stat.key];
  return (
    <Link
      to={to}
      className={`flex h-stat-card items-center justify-center gap-3.5 rounded-card border border-black/4 px-5 text-card shadow-card transition-[filter] hover:brightness-110 ${look.bg}`}
    >
      <img src={look.icon} alt="" className={`shrink-0 ${ICON_CLASS[stat.key]}`} />
      <span className="flex min-w-0 flex-col gap-2.5">
        <span className="text-xl leading-4.5 font-bold">{stat.label}</span>
        <span className="text-5xl leading-none font-bold tabular-nums">{stat.value.toLocaleString('en-US')}</span>
      </span>
    </Link>
  );
}
