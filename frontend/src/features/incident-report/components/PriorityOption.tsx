import type { PriorityChoice } from '../../../data/incidentReport';

interface PriorityOptionProps {
  choice: PriorityChoice;
  checked: boolean;
  onSelect: () => void;
  onBlur: () => void;
}

/** Priority card (single-select radio). The chosen priority later picks the confirmation popup. */
export function PriorityOption({ choice, checked, onSelect, onBlur }: PriorityOptionProps) {
  return (
    <label
      className={`flex h-15 cursor-pointer items-center justify-between rounded-pill border pr-8.75 pl-7.5 shadow-chip-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${
        checked ? 'border-primary bg-white ring-2 ring-primary' : 'border-field-border/60 bg-white/60 hover:bg-white'
      }`}
    >
      <input type="radio" name="incident-priority" value={choice.value} checked={checked} onChange={onSelect} onBlur={onBlur} className="sr-only" />
      <span className="flex flex-col">
        <span className="text-base font-bold text-navy">{choice.label}</span>
        <span className="text-base text-placeholder">{choice.description}</span>
      </span>
      <img src={choice.icon} alt="" className="size-8.25" />
    </label>
  );
}
