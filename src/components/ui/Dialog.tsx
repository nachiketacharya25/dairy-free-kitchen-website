'use client';
import { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  variant: 'bottom' | 'right' | 'full';
  children: ReactNode;
  className?: string;
};

// Thin wrapper over native <dialog showModal>: focus trap, Esc, inert page and
// focus return are all built into the browser.
export function Dialog({ open, onClose, label, variant, children, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`sheet sheet-${variant}`}
    >
      <div className={className}>{children}</div>
    </dialog>
  );
}
