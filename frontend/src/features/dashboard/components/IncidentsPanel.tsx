import { Card } from '../../../components/Card';
import { Tile } from '../../../components/Tile';
import { INCIDENTS } from '../../../data/dashboard';

export function IncidentsPanel() {
  const handleSubmitReport = () => {
    // TODO(unconnected): "Submit an Incident Report" has no prototype action. Use the global Incident Report nav.
  };

  return (
    <Card title="Incidents" className="h-panel" bodyClassName="flex flex-col px-5 pt-3">
      <ul className="flex flex-col gap-1.25">
        {INCIDENTS.map((incident) => (
          <li key={incident.id}>
            <Tile className="h-tile justify-between rounded-tile pr-5 pl-4 text-xl font-bold">
              <span>{incident.label}</span>
              <span className="text-xl tabular-nums">{incident.count}</span>
            </Tile>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={handleSubmitReport}
        className="mt-3 flex h-13.75 cursor-pointer items-center justify-center rounded-tile border border-black/4 bg-navy text-xl font-bold tracking-tight whitespace-nowrap text-white shadow-inset hover:brightness-125"
      >
        Submit an Incident Report
      </button>
    </Card>
  );
}
