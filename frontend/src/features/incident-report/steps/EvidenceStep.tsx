import { useState } from 'react';
import { useNavigate } from 'react-router';
import { EvidenceDropzone } from '../components/EvidenceDropzone';
import { LocationDetailsCard } from '../components/LocationDetailsCard';
import { SectionHeading } from '../components/SectionHeading';
import { SubmittedReportModal } from '../components/SubmittedReportModal';
import { useReportForm } from '../state/useReportForm';
import { reportStepPath } from '../steps';
import type { IncidentPriority } from '../types';

/** Step 03.4: Photo / Video Evidence (flow screen 12). Submit opens the popup for the chosen priority. */
export function EvidenceStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();
  const [submitted, setSubmitted] = useState<IncidentPriority | null>(null);

  const handleLoadSample = () => {
    // TODO(unconnected): "+ Load Sample Media" has no prototype action.
  };

  return (
    <>
      <LocationDetailsCard
        onBack={() => void navigate(reportStepPath('3-3'))}
        // No priority picked on step 02 falls back to Critical, the variant the prototype opens.
        onContinue={() => setSubmitted(form.incident.priority ?? 'critical')}
        continueLabel="Submit"
      >
        <SectionHeading
          title="Photo / Video Evidence"
          note="(Optional)"
          aside={
            <button
              type="button"
              onClick={handleLoadSample}
              className="cursor-pointer text-layer font-semibold text-primary hover:underline"
            >
              + Load Sample Media
            </button>
          }
          className="mt-5"
        />
        <div className="mt-5.5">
          <EvidenceDropzone
            files={form.evidence}
            onChange={(evidence) => dispatch({ type: 'setEvidence', evidence })}
          />
        </div>
        <hr className="mt-8 border-panel-grey" />
      </LocationDetailsCard>
      {submitted && <SubmittedReportModal priority={submitted} onClose={() => setSubmitted(null)} />}
    </>
  );
}
