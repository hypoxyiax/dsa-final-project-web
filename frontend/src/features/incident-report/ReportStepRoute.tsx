import { Navigate, useParams } from 'react-router';
import { StepProgress } from './components/StepProgress';
import { isReportStepId, progressStageOf, reportStepPath } from './steps';
import { IncidentPriorityStep } from './steps/IncidentPriorityStep';
import { PendingStep } from './steps/PendingStep';
import { ReporterInfoStep } from './steps/ReporterInfoStep';
import type { ReportStepId } from './types';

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

/** /incident-report/:step. Unknown steps go to 01. UI only for now, so any step can be opened directly. */
export function ReportStepRoute() {
  const { step } = useParams();

  if (!isReportStepId(step)) return <Navigate to={reportStepPath('1')} replace />;

  return (
    <>
      <StepProgress current={progressStageOf(step)} />
      <StepContent key={step} step={step} />
    </>
  );
}
