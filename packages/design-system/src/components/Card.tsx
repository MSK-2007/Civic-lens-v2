import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn.js';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  pattern?: 'none' | 'grid' | 'dots' | 'diagonal' | 'noise';
  muted?: boolean;
}

export function Card({ className, muted = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/[0.08] text-left text-[#FAFAFA] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)]',
        muted ? 'bg-[#111114]' : 'bg-[#141418]',
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-col gap-1 border-b border-white/[0.08] px-6 py-4', className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-base font-bold tracking-[-0.02em] text-[#FAFAFA]', className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm font-normal text-[#A1A1AA]', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-b-2xl border-t border-white/[0.08] bg-[#111114] px-6 py-4',
        className,
      )}
      {...props}
    />
  );
}
