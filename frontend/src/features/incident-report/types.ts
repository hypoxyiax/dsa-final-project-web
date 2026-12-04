/** Shared types for the multi-step incident report. */

export type IncidentCategory = 'fire' | 'crime' | 'medical' | 'rescue' | 'utility' | 'other';

export type IncidentPriority = 'critical' | 'high' | 'medium' | 'low';

/** Route segment for each form step: /incident-report/<StepId>. */
export type ReportStepId = '1' | '2' | '3-1' | '3-2' | '3-3' | '3-4';

/** Position in the three-part progress bar (03.1 to 03.4 all sit under part 3). */
export type ProgressStage = 1 | 2 | 3;

export interface ReporterInfo {
  fullName: string;
  affiliation: string;
  mobile: string;
  /** "Keep my name confidential on public community logs". */
  confidential: boolean;
}

export interface IncidentDetails {
  category: IncidentCategory | null;
  priority: IncidentPriority | null;
}

export interface IncidentLocation {
  landmark: string;
  date: string;
  time: string;
}

export type HazardTag = 'trapped' | 'blocked-road' | 'power-line' | 'flood-water' | 'fire-smoke';

export interface ReportForm {
  reporter: ReporterInfo;
  incident: IncidentDetails;
  /** Answer to "Authorities Notified" on steps 03.1 and 03.2. */
  authoritiesNotified: boolean;
  location: IncidentLocation;
  hazards: HazardTag[];
  description: string;
  /** Names of the photos and videos picked on step 03.4 (UI only, nothing is uploaded). */
  evidence: string[];
}

export type ReportFormAction =
  | { type: 'updateReporter'; changes: Partial<ReporterInfo> }
  | { type: 'setCategory'; category: IncidentCategory }
  | { type: 'setPriority'; priority: IncidentPriority }
  | { type: 'setAuthoritiesNotified'; notified: boolean }
  | { type: 'updateLocation'; changes: Partial<IncidentLocation> }
  | { type: 'addHazard'; hazard: HazardTag; label: string }
  | { type: 'setDescription'; description: string }
  | { type: 'setEvidence'; evidence: string[] }
  | { type: 'reset' };
