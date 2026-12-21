'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@civiclens/shared/supabase-browser';

/**
 * Subscribes to Supabase Realtime changes on `public.complaints` and triggers
 * a debounced `router.refresh()` so Server Component portal summaries stay live.
 */
export function PortalRealtimeRefresh({
  channelKey,
  reporterId,
}: {
  channelKey: string;
  reporterId?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let supabase: ReturnType<typeof createBrowserSupabaseClient> | null = null;
    let channel: ReturnType<ReturnType<typeof createBrowserSupabaseClient>['channel']> | null =
      null;

    const scheduleRefresh = () => {
      if (cancelled) return;
      if (refreshTimer) {
        clearTimeout(refreshTimer);
      }
      refreshTimer = setTimeout(() => {
        if (!cancelled) {
          router.refresh();
        }
      }, 250);
    };

    try {
      supabase = createBrowserSupabaseClient();
      const filterConfig = reporterId
        ? {
            event: '*' as const,
            schema: 'public',
            table: 'complaints',
            filter: `reporter_id=eq.${reporterId}`,
          }
        : {
            event: '*' as const,
            schema: 'public',
            table: 'complaints',
          };

      channel = supabase
        .channel(`portal-refresh:${channelKey}`)
        .on('postgres_changes', filterConfig, scheduleRefresh)
        .subscribe();
    } catch {
      // Realtime optional when browser Supabase env is unavailable
    }

    return () => {
      cancelled = true;
      if (refreshTimer) {
        clearTimeout(refreshTimer);
      }
      if (supabase && channel) {
        void supabase.removeChannel(channel);
      }
    };
  }, [channelKey, reporterId, router]);

  return null;
}
