import { DEMOGRAPHICS } from '../../../data/dashboard';
import { ROUTES } from '../../../routes';
import { DemographicCard } from './DemographicCard';

/** Row of four demographic cards. Each opens Main Dashboard - Demographics. */
export function DemographicCards() {
  return (
    <div className="grid grid-cols-4 gap-5.5">
      {DEMOGRAPHICS.map((stat) => (
        <DemographicCard key={stat.key} stat={stat} to={ROUTES.dashboardDemographics} />
      ))}
    </div>
  );
}
