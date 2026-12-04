import { DEMOGRAPHICS } from '../../../data/demographics';
import { ROUTES } from '../../../routes';
import { DemographicCard } from './DemographicCard';

/** Row of four demographic cards. Each opens Main Dashboard - Demographics on its own tab. */
export function DemographicCards() {
  return (
    <div className="grid grid-cols-4 gap-5.5">
      {DEMOGRAPHICS.map((stat) => (
        <DemographicCard key={stat.key} stat={stat} to={`${ROUTES.dashboardDemographics}?view=${stat.key}`} />
      ))}
    </div>
  );
}
