interface PagePlaceholderProps {
  title: string;
  /** Figma frame this screen will be built from. */
  figmaFrame: string;
}

/** Temporary content for screens that are scheduled for a later phase. */
export function PagePlaceholder({ title, figmaFrame }: PagePlaceholderProps) {
  return (
    <section className="p-8">
      <div className="rounded-card bg-card p-8 shadow-card">
        <h1 className="font-display text-2xl font-bold text-navy">{title}</h1>
        <p className="mt-2 text-sm text-muted">Figma frame: {figmaFrame}. Built in a later phase.</p>
      </div>
    </section>
  );
}
