import React from 'react';
import { cn } from '../utils/cn.js';

export interface ErrorStateProps {
  title?: string;
  message: string;
  action?: React.ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  action,
  onRetry,
  retryLabel = 'Retry',
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-6 text-[#FAFAFA]',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EF4444] text-xs font-bold text-white">
          !
        </span>
        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-[#FCA5A5]">{title}</h3>
          <p className="text-sm text-[#FECACA]">{message}</p>
          {action || onRetry ? (
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-9 cursor-pointer items-center justify-center rounded-xl bg-[#EF4444] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
                >
                  {retryLabel}
                </button>
              ) : null}
              {action}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
