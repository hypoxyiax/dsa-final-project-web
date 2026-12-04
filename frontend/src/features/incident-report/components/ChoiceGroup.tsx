import type { ReactNode } from 'react';

interface ChoiceGroupProps {
  id: string;
  label: string;
  error?: string;
  /** Element at the right end of the label row, such as the SLA chip. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Labelled radio group with its error shown beside the label. */
export function ChoiceGroup({ id, label, error, aside, className = '', children }: ChoiceGroupProps) {
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <div className="flex items-center gap-4">
        <span id={labelId} className="text-lg font-bold text-navy">
          {label} *
        </span>
        {error && (
          <span id={errorId} className="text-sm font-medium text-exit">
            {error}
          </span>
        )}
        {aside && <span className="ml-auto">{aside}</span>}
      </div>
      <div
        id={id}
        role="radiogroup"
        tabIndex={-1}
        aria-labelledby={labelId}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="outline-none"
      >
        {children}
      </div>
    </div>
  );
}
