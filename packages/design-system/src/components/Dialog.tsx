'use client';

import React, { useEffect } from 'react';
import { cn } from '../utils/cn.js';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
}: DialogProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1228]/35 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="civiclens-dialog-title"
    >
      <div
        className={cn(
          'liquid-glass-strong w-full max-w-lg rounded-2xl text-[#191B25]',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D5D7E6]/60 px-6 py-4">
          <div className="space-y-1">
            <h2
              id="civiclens-dialog-title"
              className="font-display text-lg font-bold tracking-[-0.02em] text-[#191B25]"
            >
              {title}
            </h2>
            {description ? <p className="text-sm text-[#434657]">{description}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5D7E6] bg-white/80 text-sm font-semibold text-[#434657] transition-colors hover:border-[#0047FF]/40 hover:bg-white hover:text-[#191B25]"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 text-sm leading-relaxed text-[#191B25]">{children}</div>

        {footer ? (
          <div className="flex flex-wrap items-center justify-end gap-3 rounded-b-2xl border-t border-[#D5D7E6]/60 bg-white/40 px-6 py-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
