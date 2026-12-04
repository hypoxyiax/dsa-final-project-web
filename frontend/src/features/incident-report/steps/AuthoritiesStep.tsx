import { useNavigate } from 'react-router';
import { AuthoritiesPrompt } from '../components/AuthoritiesPrompt';
import { LocationDetailsCard } from '../components/LocationDetailsCard';
import { NotifiedBanner } from '../components/NotifiedBanner';
import { SuggestedHotlines } from '../components/SuggestedHotlines';
import { useReportForm } from '../state/useReportForm';
import { reportStepPath } from '../steps';

/** Step 03.1: Authorities / Hotline Prompt (flow screen 9). */
export function AuthoritiesStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();
  const toLocation = () => void navigate(reportStepPath('3-2'));

  const handleAnswer = (notified: boolean) => {
    dispatch({ type: 'setAuthoritiesNotified', notified });
    // Figma: YES opens 03.2. NO stays here with the suggested hotlines.
    if (notified) toLocation();
  };

  return (
    <LocationDetailsCard onBack={() => void navigate(reportStepPath('2'))} onContinue={toLocation}>
      <div className="mt-2 pl-2">
        <AuthoritiesPrompt notified={form.authoritiesNotified} onChange={handleAnswer} />
      </div>
      <hr className="mt-3 mb-1.5 border-panel-grey" />
      {form.authoritiesNotified ? <NotifiedBanner /> : <SuggestedHotlines />}
    </LocationDetailsCard>
  );
}
