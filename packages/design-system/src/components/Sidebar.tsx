import React from 'react';
import { cn } from '../utils/cn.js';

export interface SidebarNavItem {
  label: string;
  href: string;
  active?: boolean;
  badge?: string;
}

export interface SidebarSection {
  title: string;
  items: SidebarNavItem[];
}

export interface SidebarProps {
  brandTitle: string;
  brandSubtitle?: string;
  sections: SidebarSection[];
  footer?: React.ReactNode;
  renderLink?: (
    item: SidebarNavItem,
    className: string,
    children: React.ReactNode,
  ) => React.ReactNode;
  className?: string;
}

export function Sidebar({
  brandTitle,
  brandSubtitle,
  sections,
  footer,
  renderLink,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'liquid-glass-strong flex w-full flex-col justify-between border-b border-[#D5D7E6]/60 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r',
        className,
      )}
    >
      <div>
        <div className="border-b border-[#D5D7E6]/60 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#0047FF] font-mono text-sm font-bold text-white shadow-[0_8px_18px_-6px_rgba(0,71,255,0.45)]">
              C
            </span>
            <div>
              <p className="font-display text-base font-bold tracking-[-0.02em] text-[#191B25]">
                {brandTitle}
              </p>
              {brandSubtitle ? (
                <p className="font-mono text-[11px] font-medium text-[#747688]">{brandSubtitle}</p>
              ) : null}
            </div>
          </div>
        </div>

        <nav className="space-y-6 px-4 py-5" aria-label="Sidebar Navigation">
          {sections.map((section) => (
            <div key={section.title} className="space-y-1.5">
              <p className="px-3 font-mono text-[10px] font-semibold tracking-[0.15em] text-[#747688] uppercase">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const itemClasses = cn(
                    'flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    item.active
                      ? 'border border-[#0047FF]/20 bg-[#E8EDFF] font-semibold text-[#0047FF]'
                      : 'border border-transparent text-[#434657] hover:bg-white/60 hover:text-[#191B25]',
                  );
                  const content = (
                    <>
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                            item.active
                              ? 'bg-[#0047FF] text-white'
                              : 'bg-white/80 text-[#434657] border border-[#D5D7E6]',
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </>
                  );

                  if (renderLink) {
                    return (
                      <React.Fragment key={item.href}>
                        {renderLink(item, itemClasses, content)}
                      </React.Fragment>
                    );
                  }

                  return (
                    <a key={item.href} href={item.href} className={itemClasses}>
                      {content}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {footer ? (
        <div className="border-t border-[#D5D7E6]/60 bg-white/40 p-4">{footer}</div>
      ) : null}
    </aside>
  );
}
