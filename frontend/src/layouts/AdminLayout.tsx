import { Outlet } from 'react-router';
import { AdminSidebar } from '../components/AdminSidebar';
import { useFitScale } from './useFitScale';

/**
 * Admin shell: the admin sidebar plus the routed /admin screen.
 * Same fit-to-window scaling as AppLayout: drawn at the Figma frame size and scaled
 * with CSS zoom, with the canvas widened to the window's aspect ratio.
 */
export function AdminLayout() {
  const scale = useFitScale();

  return (
    <div className="h-dvh w-dvw overflow-hidden bg-surface">
      <div
        className="relative overflow-hidden"
        style={{ zoom: scale, width: `calc(100dvw / ${scale})`, height: `calc(100dvh / ${scale})` }}
      >
        <AdminSidebar />
        {/* isolate keeps page layers below the sidebar. */}
        <main className="absolute inset-y-0 right-0 left-sidebar isolate overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
