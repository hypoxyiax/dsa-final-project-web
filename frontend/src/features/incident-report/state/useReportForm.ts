import { useContext } from 'react';
import { ReportFormContext, type ReportFormContextValue } from './reportFormContext';

export function useReportForm(): ReportFormContextValue {
  const context = useContext(ReportFormContext);
  if (!context) throw new Error('useReportForm must be used inside <ReportFormProvider>');
  return context;
}
