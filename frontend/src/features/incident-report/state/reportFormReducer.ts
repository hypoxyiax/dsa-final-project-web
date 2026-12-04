import type { ReportForm, ReportFormAction } from '../types';

export const INITIAL_REPORT_FORM: ReportForm = {
  reporter: { fullName: '', affiliation: '', mobile: '', confidential: false },
  incident: { category: null, priority: null },
};

export function reportFormReducer(state: ReportForm, action: ReportFormAction): ReportForm {
  switch (action.type) {
    case 'updateReporter':
      return { ...state, reporter: { ...state.reporter, ...action.changes } };
    case 'setCategory':
      return { ...state, incident: { ...state.incident, category: action.category } };
    case 'setPriority':
      return { ...state, incident: { ...state.incident, priority: action.priority } };
    case 'reset':
      return INITIAL_REPORT_FORM;
  }
}
