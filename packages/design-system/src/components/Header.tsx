import React from 'react';
import { cn } from '../utils/cn.js';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  numberTag?: string;
  className?: string;
}

export function Header({ title, subtitle, actions, numberTag, className }: HeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-4 border-b border-white/[0.08] bg-[#111114] px-6 py-5 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="space-y-1">
        {numberTag ? (
          <p className="inline-flex items-center rounded-full border border-[#3B82F6]/30 bg-[#2563EB]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#93C5FD]">
            {numberTag}
          </p>
        ) : null}
        <h1 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
          {title}
        </h1>
        {subtitle ? <p className="max-w-2xl text-sm text-[#A1A1AA]">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  );
}
