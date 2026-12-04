import { DemographicCards } from '../../dashboard/components/DemographicCards';
import { WeatherCard } from '../../dashboard/components/WeatherCard';
import { INVENTORY_STATS } from '../../../data/admin/dashboard';
import { ADMIN_ROUTES } from '../../../routes';
import { AdminIncidentsPanel } from './components/AdminIncidentsPanel';
import { InventoryStatCard } from './components/InventoryStatCard';
import { StockDistributionPanel } from './components/StockDistributionPanel';

/**
 * Admin Dashboard (Figma Desktop - Admin: Admin Dashboard - During Typhoon, 895:17480).
 * Reuses the public demographic cards and weather carousel; adds inventory stats,
 * detailed incidents and stock distribution in place of hotlines, map and evacuation.
 */
export function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-5 px-page-x pt-9.25 pb-4.5">
      <DemographicCards base={ADMIN_ROUTES.dashboard} />
      <WeatherCard weatherTo={`${ADMIN_ROUTES.dashboard}/during-typhoon`} heightClass="h-weather" />
      <div className="grid grid-cols-4 gap-5.5">
        {INVENTORY_STATS.map((stat) => (
          <InventoryStatCard key={stat.key} stat={stat} />
        ))}
      </div>
      <div className="grid h-123.25 grid-cols-[443fr_777fr] gap-5.75">
        <AdminIncidentsPanel />
        <StockDistributionPanel />
      </div>
    </div>
  );
}
