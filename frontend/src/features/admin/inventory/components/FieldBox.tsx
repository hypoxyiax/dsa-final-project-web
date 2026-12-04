const BOX = 'flex h-13 items-center rounded-field border-[0.5px] border-black/17 bg-field-fill shadow-raised';

interface FieldBoxProps {
  /** Shown in bold; empty shows the placeholder instead. */
  value: string;
  placeholder?: string;
  /** Category / Status boxes: regular weight with a ▾ on the right. */
  select?: boolean;
}

/** Display-only input box in the Add / Edit item popups (static UI, not typeable). */
export function FieldBox({ value, placeholder = '', select = false }: FieldBoxProps) {
  if (select) {
    return (
      <div className={`${BOX} justify-between pr-5 pl-6 text-base text-legend-ink/80`}>
        {value}
        <span aria-hidden className="text-2xs text-legend-ink">
          ▾
        </span>
      </div>
    );
  }
  return (
    <div className={`${BOX} pl-5.25 text-base font-bold ${value ? 'text-legend-ink/80' : 'text-legend-ink/36'}`}>
      {value || placeholder}
    </div>
  );
}
