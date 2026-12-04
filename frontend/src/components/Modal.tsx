import { useEffect, useRef, type ReactNode } from 'react';

interface ModalProps {
  /** Called on Escape. */
  onClose: () => void;
  /** id of the element that names the dialog. */
  labelledBy: string;
  /** Blur the screen underneath (Figma: 4px layer blur). The sidebar always stays sharp. */
  blurBackdrop?: boolean;
  children: ReactNode;
}

/** Overlay over the current screen. The screen underneath stays mounted. */
export function Modal({ onClose, labelledBy, blurBackdrop = true, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-y-0 right-0 left-sidebar z-20 flex items-center justify-center overflow-auto ${blurBackdrop ? 'backdrop-blur-xs' : ''}`}
    >
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={labelledBy} tabIndex={-1} className="outline-none">
        {children}
      </div>
    </div>
  );
}
