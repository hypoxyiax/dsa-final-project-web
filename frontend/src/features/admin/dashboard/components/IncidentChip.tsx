import type { IncidentType } from '../../../../data/admin/dashboard';

const CHIP: Record<IncidentType, { label: string; bg: string }> = {
  crime: { label: 'Crime', bg: 'bg-success' },
  fire: { label: 'Fire', bg: 'bg-exit' },
  flooding: { label: 'Flooding', bg: 'bg-primary' },
};

interface IncidentChipProps {
  type: IncidentType;
}

/** Colored incident-type pill on an admin incident card. */
export function IncidentChip({ type }: IncidentChipProps) {
  const chip = CHIP[type];
  return (
    <span
      className={`flex h-6.75 w-20.75 items-center justify-center rounded-pill text-base leading-4.5 font-semibold text-white shadow-chip ${chip.bg}`}
    >
      {chip.label}
    </span>
  );
}
