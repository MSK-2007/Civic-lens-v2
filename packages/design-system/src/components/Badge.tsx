import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'urgent' | 'purple';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  neutral: 'bg-[#F8F9FC] text-[#5B6178] border border-[#E4E6F0]',
  info: 'bg-[#EAF0FF] text-[#3957E8] border border-[#3957E8]/20',
  success: 'bg-[#ECFDF5] text-[#087453] border border-[#12B886]/25',
  warning: 'bg-[#FFF3DF] text-[#9A5B00] border border-[#F5A623]/30',
  urgent: 'bg-[#FEECEC] text-[#B4232A] border border-[#E5484D]/25',
  purple: 'bg-[#EEEBFF] text-[#4C36E0] border border-[#5B45F5]/20',
};

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        variantStyles[variant],
        className,
      )}
      {...props}
    />
  );
}
