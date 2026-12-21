import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'urgent' | 'purple';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-white/[0.05] text-[#A1A1AA] border border-white/[0.1]',
  info: 'bg-[#2563EB]/15 text-[#93C5FD] border border-[#3B82F6]/30',
  success: 'bg-[#10B981]/15 text-[#6EE7B7] border border-[#10B981]/30',
  warning: 'bg-[#F59E0B]/15 text-[#FCD34D] border border-[#F59E0B]/30',
  urgent: 'bg-[#EF4444]/15 text-[#FCA5A5] border border-[#EF4444]/30',
  purple: 'bg-[#2563EB]/15 text-[#93C5FD] border border-[#3B82F6]/30',
};

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-[0.04em]',
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
