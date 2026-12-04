import { useNavigate } from 'react-router';
import pinIcon from '../../../assets/incident-report/pin.png';
import calendarIcon from '../../../assets/incident-report/calendar.png';
import timeIcon from '../../../assets/incident-report/time.png';
import { TextField } from '../../../components/TextField';
import { AuthoritiesPrompt } from '../components/AuthoritiesPrompt';
import { LocationDetailsCard } from '../components/LocationDetailsCard';
import { NotifiedBanner } from '../components/NotifiedBanner';
import { SectionHeading } from '../components/SectionHeading';
import { useReportForm } from '../state/useReportForm';
import { reportStepPath } from '../steps';
import type { IncidentLocation } from '../types';

const fieldId = (field: keyof IncidentLocation) => `report-${field}`;

/** Step 03.2: Location, Date and Time (flow screen 10). */
export function LocationStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();
  const { location, authoritiesNotified } = form;

  const update = (changes: Partial<IncidentLocation>) => dispatch({ type: 'updateLocation', changes });

  const handleAnswer = (notified: boolean) => {
    dispatch({ type: 'setAuthoritiesNotified', notified });
    // Figma: NO goes back to 03.1, which lists the hotlines to call.
    if (!notified) void navigate(reportStepPath('3-1'));
  };

  // UI only for now: no required-field checks, Continue always moves on.
  return (
    <LocationDetailsCard
      onBack={() => void navigate(reportStepPath('3-1'))}
      onContinue={() => void navigate(reportStepPath('3-3'))}
    >
      <SectionHeading title="Location" className="mt-3.5" />
      <div className="mt-3.5 mr-7 ml-7.5">
        <TextField
          id={fieldId('landmark')}
          variant="raised"
          boxClass="h-15.25 rounded-aid pl-4"
          label="Purok / Street / Nearest Landmark"
          required
          icon={pinIcon}
          iconClass="size-8.25"
          placeholder="ex. Purok 5, Rizal Street, Red Gate"
          value={location.landmark}
          onChange={(event) => update({ landmark: event.target.value })}
        />
        <div className="mt-3.5 grid grid-cols-2 gap-1.25">
          <TextField
            id={fieldId('date')}
            variant="raised"
            label="Date Observed"
            icon={calendarIcon}
            placeholder="ex. November 18, 2026"
            value={location.date}
            onChange={(event) => update({ date: event.target.value })}
          />
          <TextField
            id={fieldId('time')}
            variant="raised"
            label="Time Observed"
            icon={timeIcon}
            placeholder="ex. 8:59 PM"
            value={location.time}
            onChange={(event) => update({ time: event.target.value })}
          />
        </div>
      </div>
      <div className="mt-2.5 rounded-slide border border-field-border bg-white pt-3.25 pr-10 pb-1.75 pl-8.75 shadow-raised">
        <AuthoritiesPrompt notified={authoritiesNotified} onChange={handleAnswer} />
        {authoritiesNotified && (
          <>
            <hr className="mt-3.75 -ml-0.75 border-panel-grey" />
            <div className="mt-1.75 -ml-0.75">
              <NotifiedBanner />
            </div>
          </>
        )}
      </div>
    </LocationDetailsCard>
  );
}
