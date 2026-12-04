import { Navigate, useParams } from 'react-router';
import { StepProgress } from './components/StepProgress';
import { reportStepPath } from './steps';
import { PendingStep } from './steps/PendingStep';
import type { IncidentPriority } from './types';

const PRIORITIES: readonly IncidentPriority[] = ['critical', 'high', 'medium', 'low'];
const isPriority = (value: string | undefined): value is IncidentPriority => PRIORITIES.some((p) => p === value);

// TODO(preview): temporary route to check each Submitted popup variant. Remove once Submit uses the chosen priority.
/** /incident-report/popup-preview/:priority shows step 03.4 with that popup open. */
export function PopupPreviewRoute() {
  const { priority } = useParams();
  if (!isPriority(priority)) return <Navigate to={reportStepPath('3-4')} replace />;

  return (
    <>
      <StepProgress current={3} />
      <PendingStep key={priority} step="3-4" previewPriority={priority} />
    </>
  );
}
