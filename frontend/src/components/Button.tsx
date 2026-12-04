import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'muted';
type ButtonSize = 'md' | 'popup';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** md: form Back/Continue. popup: the wide buttons in the Submitted popup. */
  size?: ButtonSize;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:brightness-110',
  outline: 'bg-white text-navy hover:bg-card',
  muted: 'bg-panel-grey/72 text-navy hover:bg-panel-grey',
};

const SIZES: Record<ButtonSize, string> = {
  md: 'h-13.5 w-46.75 border border-navy/40 text-button font-bold shadow-raised',
  popup: 'flex h-13.75 w-55.75 items-center justify-center gap-2.5',
};

/** Rounded action button (Figma: Continue / Back, Copy Reference / Track Status). */
export function Button({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer rounded-search transition disabled:cursor-not-allowed disabled:opacity-50 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
