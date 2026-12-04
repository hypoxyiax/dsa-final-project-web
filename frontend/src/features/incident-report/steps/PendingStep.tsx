import { useState } from 'react';
import { useNavigate } from 'react-router';
import { StepCard } from '../components/StepCard';
import { StepFooter } from '../components/StepFooter';
import { SubmittedReportModal } from '../components/SubmittedReportModal';
import { nextStep, previousStep, reportStepPath } from '../steps';
import type { IncidentPriority, ReportStepId } from '../types';

const TITLES: Partial<Record<ReportStepId, string>> = {
  '3-1': 'Authorities / Hotline Prompt',
  '3-2': 'Location, Date and Time',
  '3-3': 'Details and Hazards',
  '3-4': 'Photo / Video Evidence',
};

interface PendingStepProps {
  step: ReportStepId;
  /** Opens the Submitted popup with this priority on load (preview route only). */
  previewPriority?: IncidentPriority;
}

/** Stand-in for steps 03.1-03.4 until their Figma frames are built. Back/Continue follow the intended order. */
export function PendingStep({ step, previewPriority }: PendingStepProps) {
  const navigate = useNavigate();
  const [popupPriority, setPopupPriority] = useState<IncidentPriority | null>(previewPriority ?? null);
  const previous = previousStep(step);
  const next = nextStep(step);

  const handleContinue = () => {
    if (next) void navigate(reportStepPath(next));
    // Submit on 03.4 always opens the Critical variant for now.
    else setPopupPriority('critical');
  };

  return (
    <>
      <StepCard
        stage={3}
        title={TITLES[step] ?? 'Location & Details'}
        description={`Step ${step.replace('-', '.')} is built in the next part.`}
        footer={
          <StepFooter
            onBack={previous ? () => void navigate(reportStepPath(previous)) : undefined}
            onContinue={handleContinue}
            continueLabel={next ? 'Continue' : 'Submit'}
          />
        }
      >
        {null}
      </StepCard>
      {popupPriority && <SubmittedReportModal priority={popupPriority} onClose={() => setPopupPriority(null)} />}
    </>
  );
}
