import type { HazardTag } from '../features/incident-report/types';

export interface SuggestedHotline {
  id: string;
  name: string;
  numbers: string;
  appliesTo: string;
}

/** "Suggested Emergency Hotlines (Legazpi City & National)" on step 03.1. The last one spans the full row. */
export const SUGGESTED_HOTLINES: readonly SuggestedHotline[] = [
  {
    id: 'national',
    name: 'National Emergency Hotline',
    numbers: '911',
    appliesTo: 'Applicable for all life-threatening emergencies, urgent medical crises, and multi-agency rescues.',
  },
  {
    id: 'drrmo',
    name: 'Legazpi City DRRMO / Rescue',
    numbers: '0920-555-0102 / (052) 480-1234',
    appliesTo: 'Applicable for typhoons, flooding, landslides, earthquakes, and search-and-rescue operations.',
  },
  {
    id: 'pnp',
    name: 'Legazpi City Police (PNP)',
    numbers: '(052) 480-2222 / 0998-598-5952',
    appliesTo: 'Applicable for crimes in progress, physical threats, theft, disturbances, and traffic accidents.',
  },
  {
    id: 'bfp',
    name: 'Bureau of Fire Protection (BFP)',
    numbers: '(052) 480-3333 / 0917-123-4567',
    appliesTo: 'Applicable for structural fires, grass/brush fires, gas leaks, and hazardous chemical spills.',
  },
  {
    id: 'barangay',
    name: 'Barangay Action Desk (Direct Line)',
    numbers: '(052) 481-0005',
    appliesTo:
      'Applicable for neighborhood disputes, clogged drainage, downed branches, streetlights, and local barangay assistance.',
  },
];

/** Quick-add tags on step 03.3. */
export const HAZARD_TAGS: readonly { value: HazardTag; label: string }[] = [
  { value: 'trapped', label: 'Trapped Individuals' },
  { value: 'blocked-road', label: 'Blocked Road' },
  { value: 'power-line', label: 'Downed Power Line' },
  { value: 'flood-water', label: 'Rising Flood Water' },
  { value: 'fire-smoke', label: 'Active fire/smoke' },
];
