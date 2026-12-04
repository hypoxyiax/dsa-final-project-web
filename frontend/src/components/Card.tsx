import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  /** Icon shown before the title. */
  icon?: ReactNode;
  /** Element shown at the right of the header, such as an icon link. */
  action?: ReactNode;
  /** "dashboard" is the light Main Dashboard panel; "info" is the white Information Center panel. */
  variant?: 'dashboard' | 'info';
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

const VARIANT = {
  dashboard: {
    section: 'rounded-card border border-black/4 bg-card shadow-card',
    header: 'h-panel-header border-navy px-5',
  },
  info: {
    section: 'rounded-info bg-white shadow-raised',
    header: 'h-12.25 border-ink/30 pr-5 pl-4.25',
  },
} as const;

/** Panel with an uppercase title and a divider under the header. */
export function Card({ title, icon, action, variant = 'dashboard', className = '', bodyClassName = '', children }: CardProps) {
  const styles = VARIANT[variant];
  return (
    <section className={`flex flex-col overflow-hidden ${styles.section} ${className}`}>
      <header className={`flex shrink-0 items-center justify-between border-b ${styles.header}`}>
        <div className="flex items-center gap-3.5">
          {icon}
          <h2 className="font-display text-base leading-none font-extrabold tracking-heading text-navy uppercase">
            {title}
          </h2>
        </div>
        {action}
      </header>
      <div className={`min-h-0 flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
