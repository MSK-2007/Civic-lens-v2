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
        'rounded-2xl border border-[#E4E6F0] text-left text-[#14172B] shadow-[0_12px_32px_-20px_rgba(20,23,43,0.12)]',
        muted ? 'bg-[#F8F9FC]' : 'bg-[#FFFFFF]',
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-col gap-1 border-b border-[#E4E6F0] px-6 py-4', className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-base font-bold tracking-[-0.015em] text-[#14172B]', className)} {...props} />
  );
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm font-normal text-[#5B6178]', className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-b-2xl border-t border-[#E4E6F0] bg-[#F8F9FC] px-6 py-4',
        className,
      )}
      {...props}
    />
  );
}
