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
        'rounded-2xl border border-[#BA1A1A]/25 bg-[#FFDAD6]/65 p-6 text-[#191B25] backdrop-blur-md',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#BA1A1A] text-xs font-bold text-white">
          !
        </span>
        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-[#93000A]">{title}</h3>
          <p className="text-sm text-[#93000A]/90">{message}</p>
          {action || onRetry ? (
            <div className="flex flex-wrap items-center gap-3 pt-3">
              {onRetry ? (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-9 cursor-pointer items-center justify-center rounded-full bg-[#BA1A1A] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#93000A]"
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
