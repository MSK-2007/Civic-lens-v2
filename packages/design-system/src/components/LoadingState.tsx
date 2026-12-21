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
        'flex items-center gap-3 rounded-2xl border border-[#E4E6F0] bg-white px-5 py-4 text-sm font-medium text-[#5B6178] shadow-xs',
        className,
      )}
    >
      <span
        className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#5B45F5] border-t-transparent"
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold text-[#14172B]">{label}</p>
        {description ? <p className="text-xs text-[#5B6178]">{description}</p> : null}
      </div>
    </div>
  );
}
