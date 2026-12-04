import { useMemo, useReducer, type ReactNode } from 'react';
import { ReportFormContext } from './reportFormContext';
import { INITIAL_REPORT_FORM, reportFormReducer } from './reportFormReducer';

/** Holds the incident report answers for every step. Mounted above the router so answers survive navigation. */
export function ReportFormProvider({ children }: { children: ReactNode }) {
  const [form, dispatch] = useReducer(reportFormReducer, INITIAL_REPORT_FORM);
  const value = useMemo(() => ({ form, dispatch }), [form]);
  return <ReportFormContext value={value}>{children}</ReportFormContext>;
}
