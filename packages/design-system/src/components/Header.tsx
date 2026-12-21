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
        'flex flex-col gap-4 border-b border-[#E4E6F0] bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="space-y-1">
        {numberTag ? (
          <p className="inline-flex items-center rounded-full bg-[#EEEBFF] px-2.5 py-0.5 text-xs font-semibold text-[#4C36E0]">
            {numberTag}
          </p>
        ) : null}
        <h1 className="text-2xl font-extrabold tracking-[-0.025em] text-[#14172B] sm:text-3xl">
          {title}
        </h1>
        {subtitle ? <p className="max-w-2xl text-sm text-[#5B6178]">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  );
}
