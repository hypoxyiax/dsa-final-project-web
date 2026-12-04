import { BarangayMap } from './components/BarangayMap';
import { DemographicCards } from './components/DemographicCards';
import { HotlinesPanel } from './components/HotlinesPanel';
import { IncidentsPanel } from './components/IncidentsPanel';
import { NearestEvacuation } from './components/NearestEvacuation';
import { WeatherCard } from './components/WeatherCard';

/**
 * Main Dashboard (Figma node 413:354). One page for every dashboard view:
 * /dashboard and its sub-routes render this same layout, so the widgets stay mounted.
 * The variant states (Demographics, During Typhoon, Open Barangay Map, After Typhoon)
 * are added later as props or state on these widgets.
 */
export function DashboardPage() {
  return (
    <div className="flex flex-col gap-4.5 px-page-x pt-8.5 pb-8">
      <DemographicCards />
      <WeatherCard />
      <div className="grid grid-cols-[400fr_290fr_504fr] grid-rows-[auto_auto] gap-x-5.5 gap-y-4.5">
        <HotlinesPanel />
        <IncidentsPanel />
        <BarangayMap className="row-span-2" />
        <div className="col-span-2">
          <NearestEvacuation />
        </div>
      </div>
    </div>
  );
}
