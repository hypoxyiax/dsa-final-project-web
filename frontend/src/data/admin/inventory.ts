import totalItemsIllustration from '../../assets/admin/dashboard/total-items.svg';
import readyBundlesIllustration from '../../assets/admin/dashboard/ready-bundles.svg';
import lowStockIllustration from '../../assets/admin/dashboard/low-stock.svg';
import deployedIllustration from '../../assets/admin/dashboard/deployed.svg';
import dashboardIcon from '../../assets/admin/inventory/tab-dashboard.svg';
import itemsIcon from '../../assets/admin/inventory/tab-items.svg';
import bundlesIcon from '../../assets/admin/inventory/tab-bundles.svg';
import logIcon from '../../assets/admin/inventory/tab-log.svg';
import { ADMIN_ROUTES } from '../../routes';
import type { StockActivity, StockCategory } from './dashboard';
import { LIVE_ACTIVITY, LOW_STOCK_ALERT } from './dashboard';

/** Mock data for the admin Inventory screens (Figma Desktop - Admin, Inventory frames). */

export interface InventoryTab {
  label: string;
  to: string;
  icon: string;
}

/** Tabs shared by every Inventory page. */
export const INVENTORY_TABS: readonly InventoryTab[] = [
  { label: 'Dashboard', to: ADMIN_ROUTES.inventoryDashboard, icon: dashboardIcon },
  { label: 'Items', to: ADMIN_ROUTES.inventoryItems, icon: itemsIcon },
  { label: 'Bundles', to: ADMIN_ROUTES.inventoryBundles, icon: bundlesIcon },
  { label: 'Log', to: ADMIN_ROUTES.inventoryLog, icon: logIcon },
];

export interface OverviewStat {
  key: 'total' | 'ready' | 'low-stock' | 'deployed';
  label: string;
  value: number;
  note: string;
  /** Text color class of the note under the number. */
  noteClass: string;
  /** Show an up arrow before the note (month-over-month change). */
  trendUp?: boolean;
  illustration: string;
  /** Size of the illustration, from the Figma frame. */
  illustrationClass: string;
}

/** Inventory Dashboard overview cards (Figma 895:17680). */
export const OVERVIEW_STATS: readonly OverviewStat[] = [
  {
    key: 'total',
    label: 'Total Items',
    value: 46,
    note: '5% this month',
    noteClass: 'text-trend-up',
    trendUp: true,
    illustration: totalItemsIllustration,
    illustrationClass: 'h-21.75 w-25',
  },
  {
    key: 'ready',
    label: 'Ready Bundles',
    value: 2,
    note: 'For deployment',
    noteClass: 'text-ready-ink',
    illustration: readyBundlesIllustration,
    illustrationClass: 'h-17.5 w-22',
  },
  {
    key: 'low-stock',
    label: 'Low Stock Alert',
    value: 1,
    note: 'Needs attention',
    noteClass: 'text-attention-ink',
    illustration: lowStockIllustration,
    illustrationClass: 'h-15.5 w-20',
  },
  {
    key: 'deployed',
    label: 'Deployed',
    value: 10,
    note: 'Active locations',
    noteClass: 'text-deployed-ink',
    illustration: deployedIllustration,
    illustrationClass: 'h-20.5 w-24.25',
  },
];

export interface StockShare extends StockCategory {
  percent: number;
}

/** Stock levels by category, with the bar widths from the design (442 / 139 / 343 / 187 px). */
export const INVENTORY_STOCK: readonly StockShare[] = [
  { key: 'food', label: 'Food & Water', share: 442, percent: 40 },
  { key: 'medical', label: 'Medical', share: 139, percent: 30 },
  { key: 'rescue', label: 'Rescue Gear', share: 343, percent: 15 },
  { key: 'other', label: 'Others', share: 187, percent: 15 },
];

export const INVENTORY_ALERT = LOW_STOCK_ALERT;

export const INVENTORY_ACTIVITY: readonly StockActivity[] = LIVE_ACTIVITY;
