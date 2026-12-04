/** Route paths, defined once so links and the router stay in sync. */
export const ROUTES = {
  dashboard: '/dashboard',
  dashboardDemographics: '/dashboard/demographics',
  dashboardDuringTyphoon: '/dashboard/during-typhoon',
  dashboardBarangayMap: '/dashboard/barangay-map',
  evacuation: '/evacuation-plans',
  records: '/historical-records',
  incidentReport: '/incident-report',
  trackStatus: '/incident-report/track-status',
  hotlines: '/hotlines',
  infoCenter: '/info-center',
  queue: '/queue',
} as const;

export type HotlineAgency = 'police' | 'medical' | 'fire' | 'rescue' | 'barangay';

/** /hotlines/police, /hotlines/medical, ... */
export const hotlinesPath = (agency: HotlineAgency) => `${ROUTES.hotlines}/${agency}`;
