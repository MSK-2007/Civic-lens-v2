import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'urgent' | 'purple';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-white/75 text-[#434657] border border-[#D5D7E6]',
  info: 'bg-[#E8EDFF] text-[#00228A] border border-[#0047FF]/20',
  success: 'bg-[#ECFDF5] text-[#065F46] border border-[#059669]/25',
  warning: 'bg-[#FEF3C7] text-[#92400E] border border-[#D97706]/25',
  urgent: 'bg-[#FFDAD6] text-[#93000A] border border-[#BA1A1A]/25',
  purple: 'bg-[#F2EFFD] text-[#0047FF] border border-[#0047FF]/20',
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
