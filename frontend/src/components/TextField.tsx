import type { InputHTMLAttributes } from 'react';

type TextFieldVariant = 'inset' | 'raised';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  id: string;
  label: string;
  /** Adds " *" to the label. */
  required?: boolean;
  icon?: string;
  iconClass?: string;
  error?: string;
  /** inset: step 01 fields (bold label, inset well). raised: step 03.2 fields (medium label, white raised box). */
  variant?: TextFieldVariant;
  /** Raised variant only: height, radius and left padding of the box. */
  boxClass?: string;
  className?: string;
}

const LABEL: Record<TextFieldVariant, string> = {
  inset: 'mb-3.25 text-lg font-bold',
  raised: 'mb-2.5 text-label font-medium',
};

/** Labelled input with an optional leading icon and inline error. */
export function TextField({
  id,
  label,
  required,
  icon,
  iconClass = 'size-6.25',
  error,
  variant = 'inset',
  boxClass = 'h-15.5 rounded-card pl-5',
  className = '',
  ...inputProps
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const box =
    variant === 'inset'
      ? `h-14.25 gap-3.5 rounded-pill border bg-white pl-4.25 shadow-field ${error ? 'border-exit' : 'border-field-border'}`
      : `gap-4 border border-transparent bg-white shadow-raised ${boxClass}`;

  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className={`text-navy ${LABEL[variant]}`}>
        {label}
        {required && ' *'}
      </label>
      <div className={`flex items-center focus-within:border-primary ${box}`}>
        {variant === 'inset' ? (
          <span className="flex w-7 shrink-0 justify-center">{icon && <img src={icon} alt="" className={iconClass} />}</span>
        ) : (
          icon && <img src={icon} alt="" className={`shrink-0 ${iconClass}`} />
        )}
        <input
          id={id}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="h-full min-w-0 flex-1 rounded-r-pill bg-transparent pr-5 text-label text-ink outline-none placeholder:text-placeholder"
          {...inputProps}
        />
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 pl-4.25 text-sm font-medium text-exit">
          {error}
        </p>
      )}
    </div>
  );
}
