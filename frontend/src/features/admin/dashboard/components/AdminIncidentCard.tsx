import type { IncidentReportSummary } from '../../../../data/admin/dashboard';
import { IncidentChip } from './IncidentChip';

interface AdminIncidentCardProps {
  incident: IncidentReportSummary;
}

/** One reported incident: type chip, time, reporter, location and a one-line preview. */
export function AdminIncidentCard({ incident }: AdminIncidentCardProps) {
  return (
    <article className="flex h-29.75 flex-col rounded-tile border border-black/4 bg-surface pt-4.25 pr-5 pl-5 text-ink shadow-chip-sm">
      <div className="flex items-center justify-between">
        <IncidentChip type={incident.type} />
        <span className="text-sm leading-4.5">{incident.timeAgo}</span>
      </div>
      <div className="mt-1.25 pl-1.75">
        <p className="text-base leading-4.5 font-bold">{incident.reporter}</p>
        <p className="text-sm leading-4.5 font-medium">{incident.location}</p>
        <p className="mt-1.25 truncate text-sm leading-4.5 font-medium">{incident.preview}</p>
      </div>
    </article>
  );
}
