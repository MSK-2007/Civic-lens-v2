import React from 'react';
import { cn } from '../utils/cn.js';

export interface LoadingStateProps {
  label?: string;
  description?: string;
  className?: string;
}

export function LoadingState({ label = 'Loading...', description, className }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#141418] px-5 py-4 text-sm font-medium text-[#A1A1AA]',
        className,
      )}
    >
      <span
        className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#3B82F6] border-t-transparent"
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold text-[#FAFAFA]">{label}</p>
        {description ? <p className="text-xs text-[#71717A]">{description}</p> : null}
      </div>
    </div>
  );
}
