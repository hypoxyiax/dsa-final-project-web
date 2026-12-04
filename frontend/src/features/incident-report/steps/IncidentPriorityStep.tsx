import { useNavigate } from 'react-router';
import { INCIDENT_CATEGORIES, INCIDENT_PRIORITIES } from '../../../data/incidentReport';
import { CategoryOption } from '../components/CategoryOption';
import { ChoiceGroup } from '../components/ChoiceGroup';
import { PriorityOption } from '../components/PriorityOption';
import { SlaChip } from '../components/SlaChip';
import { StepCard } from '../components/StepCard';
import { StepFooter } from '../components/StepFooter';
import { useReportForm } from '../state/useReportForm';
import { reportStepPath } from '../steps';
import type { IncidentDetails } from '../types';

const fieldId = (field: keyof IncidentDetails) => `report-${field}`;

/** Step 02: Incident & Priority (flow screen 8). */
export function IncidentPriorityStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();
  const { incident } = form;

  // UI only for now: no required-field checks, Continue always moves on.
  const handleContinue = () => void navigate(reportStepPath('3-1'));

  return (
    <StepCard
      stage={2}
      title="Incident & Priority"
      description="Select the category that best describes the emergency and assign its urgency level."
      footer={<StepFooter onBack={() => navigate(reportStepPath('1'))} onContinue={handleContinue} />}
    >
      <ChoiceGroup id={fieldId('category')} label="Select Incident Category" className="mt-4.75">
        <div className="mx-5.75 mt-3 grid grid-cols-3 gap-x-2.25 gap-y-1.5">
          {INCIDENT_CATEGORIES.map((choice) => (
            <CategoryOption
              key={choice.value}
              choice={choice}
              checked={incident.category === choice.value}
              onSelect={() => dispatch({ type: 'setCategory', category: choice.value })}
            />
          ))}
        </div>
      </ChoiceGroup>
      <ChoiceGroup
        id={fieldId('priority')}
        label="Urgency / Priority Level"
       
        aside={<SlaChip />}
        className="mt-6.5 pr-4.5"
      >
        <div className="mt-5.75 ml-3.5 grid grid-cols-2 gap-x-3.25 gap-y-1.75">
          {INCIDENT_PRIORITIES.map((choice) => (
            <PriorityOption
              key={choice.value}
              choice={choice}
              checked={incident.priority === choice.value}
              onSelect={() => dispatch({ type: 'setPriority', priority: choice.value })}
            />
          ))}
        </div>
      </ChoiceGroup>
    </StepCard>
  );
}
