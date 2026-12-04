import { Navigate, type RouteObject } from 'react-router';
import { AdminLayout } from '../../layouts/AdminLayout';
import { PagePlaceholder } from '../../components/PagePlaceholder';
import { ADMIN_ROUTES } from '../../routes';
import { AdminDashboardPage } from './dashboard/AdminDashboardPage';
import { InventoryLayout } from './inventory/InventoryLayout';
import { InventoryDashboardPage } from './inventory/InventoryDashboardPage';
import { InventoryItemsPage } from './inventory/InventoryItemsPage';

/** Every admin screen, under /admin with the admin layout. Placeholders are replaced frame by frame. */
export const adminRoutes: RouteObject = {
  path: ADMIN_ROUTES.root,
  element: <AdminLayout />,
  children: [
    { index: true, element: <Navigate to={ADMIN_ROUTES.dashboard} replace /> },
    // One route for every admin dashboard view so the page stays mounted under its overlays.
    { path: `${ADMIN_ROUTES.dashboard}/*`, element: <AdminDashboardPage /> },
    {
      path: ADMIN_ROUTES.evacuation,
      element: <PagePlaceholder title="Evacuation Plans" figmaFrame="Desktop - Admin / Evacuation Plans" />,
    },
    {
      path: ADMIN_ROUTES.records,
      element: <PagePlaceholder title="Historical Records" figmaFrame="Desktop - Admin / Historical Records" />,
    },
    {
      path: ADMIN_ROUTES.incidentReport,
      element: <PagePlaceholder title="Incident Report" figmaFrame="Desktop - Admin / Incident Report" />,
    },
    {
      path: ADMIN_ROUTES.infoCenter,
      element: <PagePlaceholder title="Information Center" figmaFrame="Desktop - Admin / Information Center" />,
    },
    {
      path: ADMIN_ROUTES.inventory,
      element: <InventoryLayout />,
      children: [
        { index: true, element: <Navigate to={ADMIN_ROUTES.inventoryDashboard} replace /> },
        { path: ADMIN_ROUTES.inventoryDashboard, element: <InventoryDashboardPage /> },
        { path: ADMIN_ROUTES.inventoryItems, element: <InventoryItemsPage /> },
        {
          path: ADMIN_ROUTES.inventoryBundles,
          element: <PagePlaceholder title="Bundles" figmaFrame="Desktop - Admin / Inventory - Bundles" />,
        },
        { path: ADMIN_ROUTES.inventoryLog, element: <PagePlaceholder title="Log" figmaFrame="Desktop - Admin / Inventory - Log" /> },
        { path: '*', element: <Navigate to={ADMIN_ROUTES.inventoryDashboard} replace /> },
      ],
    },
    { path: '*', element: <Navigate to={ADMIN_ROUTES.dashboard} replace /> },
  ],
};
