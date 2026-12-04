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
  infoCenter: '/information-center',
  queue: '/queue',
} as const;

export type HotlineAgency = 'police' | 'medical' | 'fire' | 'rescue' | 'barangay';

/** /hotlines/police, /hotlines/medical, ... */
export const hotlinesPath = (agency: HotlineAgency) => `${ROUTES.hotlines}/${agency}`;

export type InfoTopic = 'typhoon' | 'volcanic' | 'landslide' | 'flood' | 'earthquake' | 'fire';

/** /information-center/typhoon, /information-center/flood, ... */
export const infoGuidePath = (topic: InfoTopic) => `${ROUTES.infoCenter}/${topic}`;

export type FirstAidId = 'wounded-bleeding' | 'hands-only-cpr' | 'choking' | 'bone-fracture-sprains' | 'thermal-burns';

/** /information-center/first-aid/choking, ... */
export const firstAidPath = (id: FirstAidId) => `${ROUTES.infoCenter}/first-aid/${id}`;
