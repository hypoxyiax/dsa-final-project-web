import { Navigate, useParams } from 'react-router';
import { StepProgress } from './components/StepProgress';
import { useReportForm } from './state/useReportForm';
import { isReportStepId, progressStageOf, reportStepPath } from './steps';
import { IncidentPriorityStep } from './steps/IncidentPriorityStep';
import { PendingStep } from './steps/PendingStep';
import { ReporterInfoStep } from './steps/ReporterInfoStep';
import type { ReportStepId } from './types';
import { firstIncompleteStepBefore } from './validation';

function StepContent({ step }: { step: ReportStepId }) {
  switch (step) {
    case '1':
      return <ReporterInfoStep />;
    case '2':
      return <IncidentPriorityStep />;
    default:
      return <PendingStep step={step} />;
  }
}

/** /incident-report/:step. Unknown steps go to 01; skipped steps go to the first incomplete one. */
export function ReportStepRoute() {
  const { step } = useParams();
  const { form } = useReportForm();

  if (!isReportStepId(step)) return <Navigate to={reportStepPath('1')} replace />;

  const blocker = firstIncompleteStepBefore(step, form);
  if (blocker) return <Navigate to={reportStepPath(blocker)} replace />;

  return (
    <>
      <StepProgress current={progressStageOf(step)} />
      <StepContent key={step} step={step} />
    </>
  );
}
