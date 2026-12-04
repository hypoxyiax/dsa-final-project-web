import { createContext, type Dispatch } from 'react';
import type { ReportForm, ReportFormAction } from '../types';

export interface ReportFormContextValue {
  form: ReportForm;
  dispatch: Dispatch<ReportFormAction>;
}

export const ReportFormContext = createContext<ReportFormContextValue | null>(null);
