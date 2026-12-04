import { CopyButton } from '../../../components/CopyButton';
import type { SuggestedHotline } from '../../../data/reportStepThree';

interface SuggestedHotlineCardProps {
  hotline: SuggestedHotline;
  selected: boolean;
  onSelect: () => void;
  className?: string;
}

/** One suggested hotline on step 03.1. The selected card turns dark, like the 911 card in Figma. */
export function SuggestedHotlineCard({ hotline, selected, onSelect, className = '' }: SuggestedHotlineCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-aid pt-2 pr-8 pb-1.5 pl-6.5 shadow-tile transition-colors ${
        selected ? 'bg-ink-soft' : 'bg-white hover:bg-card'
      } ${className}`}
    >
      <button
        type="button"
        aria-pressed={selected}
        aria-label={`${hotline.name}, ${hotline.numbers}`}
        onClick={onSelect}
        className="absolute inset-0 cursor-pointer rounded-aid"
      />
      <h3 className={`text-caption font-extrabold ${selected ? 'text-white' : 'text-black'}`}>{hotline.name}</h3>
      <p className={`text-sm font-extrabold ${selected ? 'text-success' : 'text-primary'}`}>{hotline.numbers}</p>
      <p
        className={`mt-1 border-t pt-0.5 text-2xs leading-tight ${
          selected ? 'border-white/40 text-white' : 'border-divider text-placeholder'
        }`}
      >
        {hotline.appliesTo}
      </p>
      <span className="absolute top-4 right-7">
        <CopyButton label={hotline.name} tone={selected ? 'dark' : 'light'} solid />
      </span>
    </div>
  );
}
