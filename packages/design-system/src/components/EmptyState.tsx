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
        'liquid-glass flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D5D7E6] p-10 text-center',
        className,
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D5D7E6] bg-white/80 font-mono text-lg font-bold text-[#747688]">
        —
      </div>
      <h3 className="font-display text-base font-bold text-[#191B25]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#434657]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
