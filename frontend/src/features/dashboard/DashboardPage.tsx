import { useCallback } from 'react';
import { useMatch, useNavigate } from 'react-router';
import { ROUTES } from '../../routes';
import { BarangayMap } from './components/BarangayMap';
import { BarangayMapModal } from './components/BarangayMapModal';
import { DemographicCards } from './components/DemographicCards';
import { HotlinesPanel } from './components/HotlinesPanel';
import { IncidentsPanel } from './components/IncidentsPanel';
import { NearestEvacuation } from './components/NearestEvacuation';
import { WeatherCard } from './components/WeatherCard';
import { WeatherDetailsModal } from './components/weather/WeatherDetailsModal';

/**
 * Main Dashboard (Figma node 413:354). One page for every dashboard view:
 * /dashboard and its sub-routes render this same layout, so the widgets stay mounted.
 * Variants:
 * - /dashboard/during-typhoon: the weather details panel opens as a modal over this page.
 * - /dashboard/barangay-map: the barangay map opens enlarged as a modal (no backdrop blur).
 * Demographics and After Typhoon are added later as props or state.
 */
export function DashboardPage() {
  const navigate = useNavigate();
  const duringTyphoon = useMatch(ROUTES.dashboardDuringTyphoon) !== null;
  const barangayMapOpen = useMatch(ROUTES.dashboardBarangayMap) !== null;
  const exitToDashboard = useCallback(() => navigate(ROUTES.dashboard), [navigate]);

  return (
    <>
      <div className="isolate flex flex-col gap-4.5 px-page-x pt-8.5 pb-8">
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
      {duringTyphoon && <WeatherDetailsModal onExit={exitToDashboard} />}
      {barangayMapOpen && <BarangayMapModal onExit={exitToDashboard} />}
    </>
  );
}
