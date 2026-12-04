import { useNavigate } from 'react-router';
import { StepCard } from '../components/StepCard';
import { StepFooter } from '../components/StepFooter';
import { nextStep, previousStep, reportStepPath } from '../steps';
import type { ReportStepId } from '../types';

const TITLES: Partial<Record<ReportStepId, string>> = {
  '3-1': 'Authorities / Hotline Prompt',
  '3-2': 'Location, Date and Time',
  '3-3': 'Details and Hazards',
  '3-4': 'Photo / Video Evidence',
};

/** Stand-in for steps 03.1-03.4 until their Figma frames are built (part 2). Back/Continue already follow the intended order. */
export function PendingStep({ step }: { step: ReportStepId }) {
  const navigate = useNavigate();
  const previous = previousStep(step);
  const next = nextStep(step);

  const handleContinue = () => {
    if (next) void navigate(reportStepPath(next));
    // TODO(part 2): Submit on 03.4 opens the confirmation popup that matches the chosen priority.
  };

  return (
    <StepCard
      stage={3}
      title={TITLES[step] ?? 'Location & Details'}
      description={`Step ${step.replace('-', '.')} is built in the next part.`}
      footer={
        <StepFooter
          onBack={previous ? () => navigate(reportStepPath(previous)) : undefined}
          onContinue={handleContinue}
          continueLabel={next ? 'Continue' : 'Submit'}
        />
      }
    >
      {null}
    </StepCard>
  );
}
