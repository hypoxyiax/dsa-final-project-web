import { Card } from '../../../components/Card';
import { NEAREST_EVACUATION } from '../../../data/dashboard';

export function NearestEvacuation() {
  return (
    <Card title="Nearest evacuation" className="h-evac-panel" bodyClassName="px-5 pt-3.5">
      <ul className="grid grid-cols-2 gap-x-2.75 gap-y-1.25">
        {NEAREST_EVACUATION.map((center) => (
          <li
            key={center.id}
            className="flex h-11 items-center justify-between rounded-tile border border-black/4 bg-surface pr-4.5 pl-2.5 shadow-inset-sm"
          >
            <span className="flex flex-col">
              <span className="text-xs leading-[18.2px] font-bold text-ink-soft">{center.name}</span>
              <span className="text-2xs text-muted">{center.address}</span>
            </span>
            <span className="text-base font-bold text-primary">{center.distanceKm} km</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
