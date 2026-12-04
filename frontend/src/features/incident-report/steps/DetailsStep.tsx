import { useNavigate } from 'react-router';
import { HAZARD_TAGS } from '../../../data/reportStepThree';
import { HazardTagButton } from '../components/HazardTagButton';
import { LocationDetailsCard } from '../components/LocationDetailsCard';
import { SectionHeading } from '../components/SectionHeading';
import { useReportForm } from '../state/useReportForm';
import { reportStepPath } from '../steps';

/** Step 03.3: Details and Hazards (flow screen 11). */
export function DetailsStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();

  return (
    <LocationDetailsCard
      onBack={() => void navigate(reportStepPath('3-2'))}
      onContinue={() => void navigate(reportStepPath('3-4'))}
    >
      <SectionHeading
        title="Incident Details & Hazards"
        aside={<span className="text-xs text-placeholder">Tap tags to quick-add</span>}
        className="mt-5"
      />
      <div className="mt-4 ml-3.25 flex flex-wrap gap-x-5.25 gap-y-3">
        {HAZARD_TAGS.map((tag) => (
          <HazardTagButton
            key={tag.value}
            label={tag.label}
            added={form.hazards.includes(tag.value)}
            onAdd={() => dispatch({ type: 'addHazard', hazard: tag.value, label: tag.label })}
          />
        ))}
      </div>
      <label htmlFor="report-description" className="sr-only">
        Incident description
      </label>
      <textarea
        id="report-description"
        className="mt-5.25 h-hazard-notes w-full resize-none rounded-search border border-outline bg-card px-6 py-5 text-label text-ink shadow-raised outline-none placeholder:text-placeholder focus:border-primary"
        placeholder="Describe what happened, visible hazards, and estimated number of people affected."
        value={form.description}
        onChange={(event) => dispatch({ type: 'setDescription', description: event.target.value })}
      />
    </LocationDetailsCard>
  );
}
