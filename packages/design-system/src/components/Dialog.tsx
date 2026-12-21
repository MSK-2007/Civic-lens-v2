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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="civiclens-dialog-title"
    >
      <div
        className={cn(
          'w-full max-w-lg rounded-2xl border border-white/[0.12] bg-[#141418] text-[#FAFAFA] shadow-[0_24px_80px_rgba(0,0,0,0.85)]',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
          <div className="space-y-1">
            <h2
              id="civiclens-dialog-title"
              className="font-display text-lg font-bold tracking-[-0.02em] text-[#FAFAFA]"
            >
              {title}
            </h2>
            {description ? <p className="text-sm text-[#A1A1AA]">{description}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#18181D] text-sm font-semibold text-[#A1A1AA] transition-colors hover:border-white/30 hover:bg-[#1C1C22] hover:text-[#FAFAFA]"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 text-sm leading-relaxed text-[#FAFAFA]">{children}</div>

        {footer ? (
          <div className="flex flex-wrap items-center justify-end gap-3 rounded-b-2xl border-t border-white/[0.08] bg-[#111114] px-6 py-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
