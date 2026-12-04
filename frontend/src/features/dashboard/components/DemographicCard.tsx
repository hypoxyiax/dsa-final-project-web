import { Link } from 'react-router';
import type { DemographicKey, DemographicStat } from '../../../types/dashboard';
import populationIcon from '../../../assets/dashboard/population.svg';
import seniorIcon from '../../../assets/dashboard/senior.svg';
import pwdIcon from '../../../assets/dashboard/pwd.svg';
import pregnantIcon from '../../../assets/dashboard/pregnant.svg';

const APPEARANCE: Record<DemographicKey, { bg: string; icon: string; iconClass: string }> = {
  population: { bg: 'bg-navy', icon: populationIcon, iconClass: 'size-15' },
  senior: { bg: 'bg-success', icon: seniorIcon, iconClass: 'size-15' },
  pwd: { bg: 'bg-primary', icon: pwdIcon, iconClass: 'size-12.5 mx-1.25' },
  pregnant: { bg: 'bg-danger', icon: pregnantIcon, iconClass: 'size-15' },
};

interface DemographicCardProps {
  stat: DemographicStat;
  to: string;
}

export function DemographicCard({ stat, to }: DemographicCardProps) {
  const look = APPEARANCE[stat.key];
  return (
    <Link
      to={to}
      className={`flex h-stat-card items-center gap-5.5 rounded-card border border-black/4 pr-4 pl-5 text-card shadow-card transition-[filter] hover:brightness-110 ${look.bg}`}
    >
      <img src={look.icon} alt="" className={`shrink-0 ${look.iconClass}`} />
      <span className="flex min-w-0 flex-col gap-2.5">
        <span className="text-xl leading-4.5 font-bold">{stat.label}</span>
        <span className="text-5xl leading-none font-bold tabular-nums">{stat.value}</span>
      </span>
    </Link>
  );
}
