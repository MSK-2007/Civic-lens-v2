import React from 'react';
import { cn } from '../utils/cn.js';

export interface LoadingStateProps {
  label?: string;
  description?: string;
  className?: string;
}

export function LoadingState({ label = 'Loading...', description, className }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#141418] px-5 py-4 text-sm font-medium text-[#A1A1AA]',
        className,
      )}
    >
      <span
        className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#3B82F6] border-t-transparent"
        aria-hidden="true"
      />
      <div>
        <p className="font-semibold text-[#FAFAFA]">{label}</p>
        {description ? <p className="text-xs text-[#71717A]">{description}</p> : null}
      </div>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('cl-skeleton rounded-xl bg-white/[0.06]', className)}
    />
  );
}

export function SyncIndicator({ label = 'Syncing...' }: { label?: string }) {
  return (
    <span
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#18181D] px-2.5 py-1 font-mono text-[11px] font-medium text-[#A1A1AA]"
    >
      <span
        aria-hidden="true"
        className="h-2.5 w-2.5 animate-spin rounded-full border-[1.5px] border-[#3B82F6] border-t-transparent"
      />
      <span>{label}</span>
    </span>
  );
}

export function DashboardSkeleton({ cards = 4 }: { cards?: number }) {
  return (
    <div role="status" aria-label="Loading dashboard" className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-6 w-56" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>
        <Skeleton className="h-7 w-28 rounded-full" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: cards }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-white/[0.08] bg-[#141418] p-5 space-y-3"
          >
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-16" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6 space-y-4">
        <Skeleton className="h-5 w-44" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-28 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading records"
      className="rounded-2xl border border-white/[0.08] bg-[#141418] p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-9 w-28" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, idx) => (
          <div
            key={idx}
            className="grid grid-cols-12 items-center gap-3 rounded-xl border border-white/[0.05] bg-[#111114] px-4 py-3.5"
          >
            <Skeleton className="col-span-3 h-4" />
            <Skeleton className="col-span-4 h-4" />
            <Skeleton className="col-span-2 h-6 rounded-full" />
            <Skeleton className="col-span-3 h-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading complaint details" className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-9 w-36" />
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6 space-y-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="space-y-2 pt-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6 space-y-3">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-white/[0.08] bg-[#141418] p-6 space-y-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading form"
      className="mx-auto max-w-4xl rounded-2xl border border-white/[0.08] bg-[#141418] p-6 space-y-5"
    >
      <div className="space-y-2 border-b border-white/[0.08] pb-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-11 w-full" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-11 w-40" />
      </div>
    </div>
  );
}

export function NotificationListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading notifications" className="space-y-3">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-white/[0.08] bg-[#141418] p-3.5 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-5 w-14 rounded-full" />
          </div>
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3 w-32" />
        </div>
      ))}
    </div>
  );
}
