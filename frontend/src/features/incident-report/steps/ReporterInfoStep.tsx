import { useNavigate } from 'react-router';
import userIcon from '../../../assets/incident-report/user.png';
import phoneIcon from '../../../assets/incident-report/phone.png';
import { Checkbox } from '../../../components/Checkbox';
import { TextField } from '../../../components/TextField';
import { StepCard } from '../components/StepCard';
import { StepFooter } from '../components/StepFooter';
import { useReportForm } from '../state/useReportForm';
import { useStepErrors } from '../state/useStepErrors';
import { reportStepPath } from '../steps';
import type { ReporterInfo } from '../types';
import { AFFILIATION_MAX_LENGTH, validateReporter } from '../validation';
import { focusFirstError } from './focusFirstError';

const FIELD_ORDER = ['fullName', 'affiliation', 'mobile'] as const satisfies readonly (keyof ReporterInfo)[];
const fieldId = (field: keyof ReporterInfo) => `report-${field}`;

/** Step 01: Reporter Information (flow screen 7). */
export function ReporterInfoStep() {
  const navigate = useNavigate();
  const { form, dispatch } = useReportForm();
  const { reporter } = form;
  const errors = validateReporter(reporter);
  const { visibleError, touch, attemptContinue } = useStepErrors(errors);

  const update = (changes: Partial<ReporterInfo>) => dispatch({ type: 'updateReporter', changes });

  const handleContinue = () => {
    if (attemptContinue()) void navigate(reportStepPath('2'));
    else focusFirstError(FIELD_ORDER, errors, fieldId);
  };

  return (
    <StepCard
      stage={1}
      title="Reporter Information"
      description="Provide your details first so barangay dispatchers can verify your report."
      footer={<StepFooter onContinue={handleContinue} />}
    >
      <TextField
        id={fieldId('fullName')}
        className="mt-10.25"
        label="Full Name"
        required
        icon={userIcon}
        placeholder="ex. Juan Dela Cruz"
        autoComplete="name"
        value={reporter.fullName}
        onChange={(event) => update({ fullName: event.target.value })}
        onBlur={() => touch('fullName')}
        error={visibleError('fullName')}
      />
      <div className="mt-8.5 grid grid-cols-2 gap-7">
        <TextField
          id={fieldId('affiliation')}
          label="Affiliation / Role"
          required
          placeholder="ex. Barangay Resident, Rescuer, etc."
          maxLength={AFFILIATION_MAX_LENGTH}
          value={reporter.affiliation}
          onChange={(event) => update({ affiliation: event.target.value })}
          onBlur={() => touch('affiliation')}
          error={visibleError('affiliation')}
        />
        <TextField
          id={fieldId('mobile')}
          label="Mobile Number"
          required
          icon={phoneIcon}
          iconClass="size-7"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="ex. 099X-XXX-XXXX"
          value={reporter.mobile}
          onChange={(event) => update({ mobile: event.target.value })}
          onBlur={() => touch('mobile')}
          error={visibleError('mobile')}
        />
      </div>
      <div className="mt-8">
        <Checkbox
          id="report-confidential"
          checked={reporter.confidential}
          onChange={(confidential) => update({ confidential })}
        >
          Keep my name confidential on public community logs (visible only to dispatchers)
        </Checkbox>
      </div>
    </StepCard>
  );
}
