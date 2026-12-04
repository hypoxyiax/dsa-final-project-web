import type { ReportForm, ReportFormAction } from '../types';

export const INITIAL_REPORT_FORM: ReportForm = {
  reporter: { fullName: '', affiliation: '', mobile: '', confidential: false },
  incident: { category: null, priority: null },
  authoritiesNotified: false,
  location: { landmark: '', date: '', time: '' },
  hazards: [],
  description: '',
  evidence: [],
};

/** Quick-add: put the tag on its own line at the end of the description. */
const appendLine = (text: string, line: string) => (text.trim() ? `${text.trimEnd()}\n${line}` : line);

export function reportFormReducer(state: ReportForm, action: ReportFormAction): ReportForm {
  switch (action.type) {
    case 'updateReporter':
      return { ...state, reporter: { ...state.reporter, ...action.changes } };
    case 'setCategory':
      return { ...state, incident: { ...state.incident, category: action.category } };
    case 'setPriority':
      return { ...state, incident: { ...state.incident, priority: action.priority } };
    case 'setAuthoritiesNotified':
      return { ...state, authoritiesNotified: action.notified };
    case 'updateLocation':
      return { ...state, location: { ...state.location, ...action.changes } };
    case 'addHazard':
      if (state.hazards.includes(action.hazard)) return state;
      return {
        ...state,
        hazards: [...state.hazards, action.hazard],
        description: appendLine(state.description, `${action.label}: `),
      };
    case 'setDescription':
      return { ...state, description: action.description };
    case 'setEvidence':
      return { ...state, evidence: action.evidence };
    case 'reset':
      return INITIAL_REPORT_FORM;
  }
}
