import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'outline';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:brightness-110',
  outline: 'bg-white text-navy hover:bg-card',
};

/** Large rounded action button (Figma: Continue / Back on the incident report). */
export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`h-13.5 w-46.75 cursor-pointer rounded-search border border-navy/40 text-button font-bold shadow-raised transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
