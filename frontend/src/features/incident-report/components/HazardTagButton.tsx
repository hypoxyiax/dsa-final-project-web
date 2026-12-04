interface HazardTagButtonProps {
  label: string;
  added: boolean;
  onAdd: () => void;
}

/** "+ Trapped Individuals" style quick-add tag on step 03.3. */
export function HazardTagButton({ label, added, onAdd }: HazardTagButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={onAdd}
      className={`h-10.25 w-hazard-tag cursor-pointer rounded-search border text-label font-extrabold shadow-raised transition-colors ${
        added ? 'border-primary bg-primary text-white' : 'border-outline bg-white text-black hover:bg-card'
      }`}
    >
      + {label}
    </button>
  );
}
