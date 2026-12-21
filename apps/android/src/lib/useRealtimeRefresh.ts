import { useEffect, useRef } from 'react';
import type { NativeSupabaseClient } from '@civiclens/shared/supabase-native';
import { getAndroidSupabaseClient } from './supabase';

export interface RealtimeTableWatch {
  table: string;
  event?: '*' | 'INSERT' | 'UPDATE' | 'DELETE';
  filter?: string;
}

/**
 * Subscribes to Supabase Realtime `postgres_changes` for one or more tables on Android.
 * Coalesces bursts via a 250ms debounce, prevents duplicate channels via stable refs,
 * handles connection/config errors gracefully, and cleans up on unmount.
 */
export function useAndroidRealtimeRefresh({
  channelName,
  watches,
  onRefresh,
  enabled = true,
}: {
  channelName: string;
  watches: readonly RealtimeTableWatch[];
  onRefresh: () => void | Promise<void>;
  enabled?: boolean;
}): void {
  const onRefreshRef = useRef(onRefresh);
  useEffect(() => {
    onRefreshRef.current = onRefresh;
  }, [onRefresh]);

  const watchesRef = useRef(watches);
  useEffect(() => {
    watchesRef.current = watches;
  }, [watches]);

  const watchKey = watches
    .map((w) => `${w.table}:${w.event ?? '*'}:${w.filter ?? ''}`)
    .join('|');

  useEffect(() => {
    const activeWatches = watchesRef.current;
    if (!enabled || activeWatches.length === 0) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let supabase: NativeSupabaseClient | null = null;
    let channel: ReturnType<NativeSupabaseClient['channel']> | null = null;

    const scheduleRefresh = () => {
      if (cancelled) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (!cancelled) {
          void Promise.resolve(onRefreshRef.current()).catch(() => undefined);
        }
      }, 250);
    };

    try {
      supabase = getAndroidSupabaseClient();
      let nextChannel = supabase.channel(channelName);
      for (const watch of activeWatches) {
        nextChannel = nextChannel.on(
          'postgres_changes',
          {
            event: watch.event ?? '*',
            schema: 'public',
            table: watch.table,
            ...(watch.filter ? { filter: watch.filter } : {}),
          },
          scheduleRefresh,
        );
      }
      channel = nextChannel.subscribe((status) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          // Graceful non-fatal degradation: polling/manual actions remain functional.
        }
      });
    } catch {
      // Realtime is optional when Supabase env is unconfigured or offline.
    }

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      if (supabase && channel) {
        void supabase.removeChannel(channel);
      }
    };
  }, [channelName, enabled, watchKey]);
}
