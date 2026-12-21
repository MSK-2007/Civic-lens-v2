import React from 'react';
import { cn } from '../utils/cn.js';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.14] bg-[#141418] p-10 text-center',
        className,
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#18181D] font-mono text-lg font-bold text-[#A1A1AA]">
        —
      </div>
      <h3 className="font-display text-base font-bold text-[#FAFAFA]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#A1A1AA]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
