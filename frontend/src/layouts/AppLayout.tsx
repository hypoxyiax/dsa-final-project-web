import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';

/** Shared shell: the global sidebar plus the routed screen. */
export function AppLayout() {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <main className="pl-sidebar">
        <Outlet />
      </main>
    </div>
  );
}
