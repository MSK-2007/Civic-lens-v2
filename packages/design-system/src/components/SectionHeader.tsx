import React from 'react';
import { cn } from '../utils/cn.js';

export interface SectionHeaderProps {
  number?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, subtitle, action, className }: SectionHeaderProps) {
  return (
    <div
      className={cn('flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between', className)}
    >
      <div className="space-y-1">
        <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#191B25] sm:text-xl">
          {title}
        </h2>
        {subtitle ? <p className="text-sm text-[#434657]">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
