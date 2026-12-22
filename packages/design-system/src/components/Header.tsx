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
        'liquid-glass flex flex-col gap-4 border-b border-[#D5D7E6]/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="space-y-1">
        {numberTag ? (
          <p className="inline-flex items-center rounded-full border border-[#0047FF]/20 bg-[#E8EDFF] px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] text-[#00228A]">
            {numberTag}
          </p>
        ) : null}
        <h1 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#191B25] sm:text-3xl">
          {title}
        </h1>
        {subtitle ? <p className="max-w-2xl text-sm text-[#434657]">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  );
}
