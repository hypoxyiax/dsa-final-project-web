import homeIcon from '../assets/sidebar/home.png';
import evacuationIcon from '../assets/sidebar/evacuation.png';
import recordsIcon from '../assets/sidebar/records.png';
import incidentReportIcon from '../assets/sidebar/incident-report.png';
import infoCenterIcon from '../assets/sidebar/info-center.png';
import { ROUTES } from '../routes';

export interface NavItem {
  label: string;
  to: string;
  icon: string;
  /** Match only the exact path (used for the dashboard at "/"). */
  end?: boolean;
}

/** Sidebar items in Figma order (Sidebar component set, node 580:1038). */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: ROUTES.dashboard, icon: homeIcon, end: true },
  { label: 'Evacuation Plans', to: ROUTES.evacuation, icon: evacuationIcon },
  { label: 'Historical Records', to: ROUTES.records, icon: recordsIcon },
  { label: 'Incident Report', to: ROUTES.incidentReport, icon: incidentReportIcon },
  { label: 'Information Center', to: ROUTES.infoCenter, icon: infoCenterIcon },
];
