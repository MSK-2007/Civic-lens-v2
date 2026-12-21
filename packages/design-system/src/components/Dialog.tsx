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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14172B]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="civiclens-dialog-title"
    >
      <div
        className={cn(
          'w-full max-w-lg rounded-2xl border border-[#E4E6F0] bg-white text-[#14172B] shadow-[0_28px_64px_-24px_rgba(20,23,43,0.28)]',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E6F0] px-6 py-4">
          <div className="space-y-1">
            <h2
              id="civiclens-dialog-title"
              className="text-lg font-bold tracking-[-0.015em] text-[#14172B]"
            >
              {title}
            </h2>
            {description ? <p className="text-sm text-[#5B6178]">{description}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E6F0] bg-[#F8F9FC] text-sm font-semibold text-[#5B6178] transition-colors hover:bg-[#EEEBFF] hover:text-[#5B45F5]"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5 text-sm leading-relaxed text-[#14172B]">{children}</div>

        {footer ? (
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E4E6F0] bg-[#F8F9FC] px-6 py-4 rounded-b-2xl">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
