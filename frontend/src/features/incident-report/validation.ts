import { STEP_ORDER } from './steps';
import type { FieldErrors, IncidentDetails, ReportForm, ReportStepId, ReporterInfo } from './types';

const NAME_PATTERN = /^[\p{L} .'-]+$/u;
/** 09XXXXXXXXX or +639XXXXXXXXX once spaces and dashes are removed. */
const PH_MOBILE_PATTERN = /^(09\d{9}|\+639\d{9})$/;

export const AFFILIATION_MAX_LENGTH = 60;

export function validateReporter(reporter: ReporterInfo): FieldErrors<ReporterInfo> {
  const errors: FieldErrors<ReporterInfo> = {};

  const name = reporter.fullName.trim();
  if (name.length === 0) errors.fullName = 'Enter your full name.';
  else if (name.length < 2) errors.fullName = 'Name must be at least 2 characters.';
  else if (!NAME_PATTERN.test(name)) errors.fullName = 'Use letters, spaces, periods, hyphens or apostrophes only.';

  const affiliation = reporter.affiliation.trim();
  if (affiliation.length === 0) errors.affiliation = 'Enter your affiliation or role.';
  else if (affiliation.length > AFFILIATION_MAX_LENGTH)
    errors.affiliation = `Keep this under ${AFFILIATION_MAX_LENGTH} characters.`;

  const mobile = reporter.mobile.replace(/[\s-]/g, '');
  if (mobile.length === 0) errors.mobile = 'Enter your mobile number.';
  else if (!PH_MOBILE_PATTERN.test(mobile)) errors.mobile = 'Use a PH mobile number, like 0998-598-5935.';

  return errors;
}

export function validateIncident(incident: IncidentDetails): FieldErrors<IncidentDetails> {
  const errors: FieldErrors<IncidentDetails> = {};
  if (incident.category === null) errors.category = 'Choose an incident category.';
  if (incident.priority === null) errors.priority = 'Choose a priority level.';
  return errors;
}

export const hasErrors = <T>(errors: FieldErrors<T>) => Object.keys(errors).length > 0;

/** Whether a step's required fields are all valid. */
export function isStepComplete(step: ReportStepId, form: ReportForm): boolean {
  switch (step) {
    case '1':
      return !hasErrors(validateReporter(form.reporter));
    case '2':
      return !hasErrors(validateIncident(form.incident));
    default:
      // Steps 03.1 to 03.4 get their rules when they are built (part 2).
      return true;
  }
}

/** First step before `target` that is not complete, or null when `target` may be shown. */
export function firstIncompleteStepBefore(target: ReportStepId, form: ReportForm): ReportStepId | null {
  for (const step of STEP_ORDER.slice(0, STEP_ORDER.indexOf(target))) {
    if (!isStepComplete(step, form)) return step;
  }
  return null;
}
