'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../utils/cn.js';

export interface DropdownItem {
  id: string;
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

export interface DropdownProps {
  triggerLabel: string;
  items: DropdownItem[];
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({ triggerLabel, items, align = 'left', className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn('relative inline-block text-left', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#D5D7E6] bg-white/80 px-4 py-2 text-sm font-semibold text-[#191B25] transition-colors hover:border-[#0047FF]/40 hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047FF]/25"
      >
        <span>{triggerLabel}</span>
        <span aria-hidden="true" className="text-xs text-[#434657]">
          {open ? '▲' : '▼'}
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          className={cn(
            'liquid-glass-strong absolute z-40 mt-2 min-w-52 overflow-hidden rounded-2xl p-1.5',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {items.map((item) => (
            <button
              key={item.id}
              role="menuitem"
              type="button"
              disabled={item.disabled}
              onClick={() => {
                setOpen(false);
                item.onSelect();
              }}
              className={cn(
                'flex min-h-10 w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors',
                'disabled:cursor-not-allowed disabled:opacity-45',
                item.danger
                  ? 'text-[#BA1A1A] hover:bg-[#FFDAD6]/60'
                  : 'text-[#191B25] hover:bg-[#E8EDFF]/70 hover:text-[#0047FF]',
              )}
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-xs opacity-60">
                →
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
