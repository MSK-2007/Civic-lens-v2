'use client';

import React, { useState } from 'react';
import { cn } from '../utils/cn.js';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultTabId?: string;
  className?: string;
}

export function Tabs({ items, defaultTabId, className }: TabsProps) {
  const [activeId, setActiveId] = useState<string>(defaultTabId ?? items[0]?.id ?? '');
  const activeTab = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className={cn('w-full space-y-4', className)}>
      <div
        role="tablist"
        className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
      >
        {items.map((item) => {
          const isActive = item.id === activeTab?.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={cn(
                'min-h-9 cursor-pointer rounded-lg px-4 py-1.5 text-sm font-semibold transition-all',
                isActive
                  ? 'bg-[#FFFFFF] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeTab ? (
        <div role="tabpanel" className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6">
          {activeTab.content}
        </div>
      ) : null}
    </div>
  );
}
