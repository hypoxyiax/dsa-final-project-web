import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  id: string;
  label: string;
  /** Adds " *" to the label. */
  required?: boolean;
  icon?: string;
  iconClass?: string;
  error?: string;
  className?: string;
}

/** Labelled input in a rounded, inset well with an optional leading icon and inline error. */
export function TextField({ id, label, required, icon, iconClass = 'size-6.25', error, className = '', ...inputProps }: TextFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className="mb-3.25 text-lg font-bold text-navy">
        {label}
        {required && ' *'}
      </label>
      <div
        className={`flex h-14.25 items-center gap-3.5 rounded-pill border bg-white pl-4.25 shadow-field focus-within:border-primary ${
          error ? 'border-exit' : 'border-field-border'
        }`}
      >
        <span className="flex w-7 shrink-0 justify-center">{icon && <img src={icon} alt="" className={iconClass} />}</span>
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
