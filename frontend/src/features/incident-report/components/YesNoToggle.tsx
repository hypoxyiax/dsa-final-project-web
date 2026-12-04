interface YesNoToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}

const OPTIONS = [
  { value: true, text: 'YES', selected: 'bg-yes text-white' },
  { value: false, text: 'NO', selected: 'bg-ink-soft text-white' },
] as const;

/** Two-option switch (Figma: Authorities Notified YES / NO). */
export function YesNoToggle({ label, value, onChange }: YesNoToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex h-12 w-38.5 shrink-0 gap-1 rounded-search bg-surface p-1.5 shadow-raised"
    >
      {OPTIONS.map((option) => {
        const checked = option.value === value;
        return (
          <button
            key={option.text}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(option.value)}
            className={`flex-1 cursor-pointer rounded-card text-base font-extrabold transition-colors ${
              checked ? `${option.selected} shadow-raised` : 'text-black hover:bg-white/60'
            }`}
          >
            {option.text}
          </button>
        );
      })}
    </div>
  );
}
