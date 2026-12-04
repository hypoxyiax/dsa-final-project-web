import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  /** Element shown at the right of the header, such as an icon link. */
  action?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

/** Dashboard panel: light card with an uppercase title and a navy divider. */
export function Card({ title, action, className = '', bodyClassName = '', children }: CardProps) {
  return (
    <section
      className={`flex flex-col overflow-hidden rounded-card border border-black/4 bg-card shadow-card ${className}`}
    >
      <header className="flex h-panel-header shrink-0 items-center justify-between border-b border-navy px-5">
        <h2 className="font-display text-base leading-none font-extrabold tracking-heading text-navy uppercase">
          {title}
        </h2>
        {action}
      </header>
      <div className={`min-h-0 flex-1 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
