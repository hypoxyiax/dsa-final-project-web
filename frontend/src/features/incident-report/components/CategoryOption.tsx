import type { CategoryChoice } from '../../../data/incidentReport';

interface CategoryOptionProps {
  choice: CategoryChoice;
  checked: boolean;
  onSelect: () => void;
  onBlur: () => void;
}

/** Incident category tile (single-select radio). */
export function CategoryOption({ choice, checked, onSelect, onBlur }: CategoryOptionProps) {
  return (
    <label
      className={`flex h-15.25 cursor-pointer items-center justify-center gap-2.5 rounded-pill border bg-white text-base font-bold text-navy shadow-chip transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary ${
        checked ? 'border-primary bg-primary/10 ring-2 ring-primary' : 'border-field-border hover:bg-card'
      }`}
    >
      <input type="radio" name="incident-category" value={choice.value} checked={checked} onChange={onSelect} onBlur={onBlur} className="sr-only" />
      <img src={choice.icon} alt="" className={choice.iconClass} />
      {choice.label}
    </label>
  );
}
