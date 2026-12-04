import { RequiredMark } from './RequiredMark';

interface RequestFieldProps {
  label: string;
  placeholder: string;
  required?: boolean;
  /** The taller "Request Relief Goods (Optional)" box. */
  tall?: boolean;
  className?: string;
}

/**
 * Label and box in the Request popup. Display-only: the box can take focus
 * (blue border, as in the Figma states) but does not accept typing.
 */
export function RequestField({ label, placeholder, required, tall = false, className = '' }: RequestFieldProps) {
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="ml-2 text-sm text-black">
        {label}
        {required && <RequiredMark />}
      </span>
      <div
        tabIndex={0}
        className={`mt-1.5 rounded-field border border-request-border bg-white px-4 text-sm text-request-placeholder outline-none focus:border-3 focus:border-primary focus:px-3.5 ${
          tall ? 'h-19 pt-3' : 'flex h-12 items-center'
        }`}
      >
        {placeholder}
      </div>
    </div>
  );
}
