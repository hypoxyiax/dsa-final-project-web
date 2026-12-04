import { DASHBOARD_VARIANT } from '../../config';
import { AfterTyphoonDashboard } from './AfterTyphoonDashboard';
import { MainDashboard } from './MainDashboard';

/** Entry screen. The variant is chosen in src/config.ts. */
export function DashboardPage() {
  return DASHBOARD_VARIANT === 'after-typhoon' ? <AfterTyphoonDashboard /> : <MainDashboard />;
}
