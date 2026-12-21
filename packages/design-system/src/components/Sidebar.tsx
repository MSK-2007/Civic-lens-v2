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
        'flex w-full flex-col justify-between border-b border-[#E4E6F0] bg-white lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r',
        className,
      )}
    >
      <div>
        <div className="border-b border-[#E4E6F0] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B45F5] text-sm font-bold text-white shadow-[0_6px_16px_-6px_rgba(91,69,245,0.55)]">
              C
            </span>
            <div>
              <p className="text-base font-bold tracking-[-0.02em] text-[#14172B]">{brandTitle}</p>
              {brandSubtitle ? (
                <p className="text-xs font-medium text-[#5B6178]">{brandSubtitle}</p>
              ) : null}
            </div>
          </div>
        </div>

        <nav className="space-y-6 px-4 py-5" aria-label="Sidebar Navigation">
          {sections.map((section) => (
            <div key={section.title} className="space-y-1.5">
              <p className="px-3 text-xs font-semibold tracking-wide text-[#7C8299] uppercase">
                {section.title}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const itemClasses = cn(
                    'flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                    item.active
                      ? 'bg-[#EEEBFF] font-semibold text-[#4C36E0]'
                      : 'text-[#14172B] hover:bg-[#F4F2FF] hover:text-[#5B45F5]',
                  );
                  const content = (
                    <>
                      <span>{item.label}</span>
                      {item.badge ? (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-xs font-semibold',
                            item.active ? 'bg-[#5B45F5] text-white' : 'bg-[#F8F9FC] text-[#5B6178]',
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
        <div className="border-t border-[#E4E6F0] bg-[#F8F9FC]/80 p-4">{footer}</div>
      ) : null}
    </aside>
  );
}
