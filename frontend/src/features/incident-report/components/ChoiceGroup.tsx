import type { ReactNode } from 'react';

interface ChoiceGroupProps {
  id: string;
  label: string;
  /** Element at the right end of the label row, such as the SLA chip. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Labelled radio group with an optional element at the end of the label row. */
export function ChoiceGroup({ id, label, aside, className = '', children }: ChoiceGroupProps) {
  const labelId = `${id}-label`;
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span id={labelId} className="text-lg font-bold text-navy">
          {label} *
        </span>
        {aside && <span className="ml-auto">{aside}</span>}
      </div>
      <div
        id={id}
        role="radiogroup"
        tabIndex={-1}
        aria-labelledby={labelId}
        className="outline-none"
      >
        {children}
      </div>
    </div>
  );
}
