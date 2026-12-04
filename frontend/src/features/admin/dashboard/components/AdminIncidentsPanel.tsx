import { Card } from '../../../../components/Card';
import { RECENT_INCIDENTS } from '../../../../data/admin/dashboard';
import { AdminIncidentCard } from './AdminIncidentCard';

/** Latest incident reports (Figma: INCIDENTS, admin variant). Cards have no detail screen yet. */
export function AdminIncidentsPanel() {
  return (
    <Card title="Incidents" variant="admin" className="h-full bg-card" bodyClassName="px-7.75 pt-7.25">
      <ul className="flex flex-col gap-3.25">
        {RECENT_INCIDENTS.map((incident) => (
          <li key={incident.id}>
            <AdminIncidentCard incident={incident} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
