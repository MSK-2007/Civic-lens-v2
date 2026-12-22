'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Dialog,
  EmptyState,
  ErrorState,
  NotificationListSkeleton,
} from '@civiclens/design-system';
import { createApiClient } from '@civiclens/api-client';
import { createBrowserSupabaseClient } from '@civiclens/shared/supabase-browser';
import type { Notification, UserRole } from '@civiclens/types';

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function getComplaintHrefForRole(role: UserRole | null, complaintId: string): string {
  if (role === 'administrator') {
    return `/admin/complaints/${complaintId}`;
  }
  if (role === 'department_officer') {
    return `/dashboard/complaints/${complaintId}`;
  }
  return `/citizen/complaints/${complaintId}`;
}

export function NotificationsBellButton({
  portalHint = 'citizen',
}: {
  portalHint?: 'citizen' | 'command';
}) {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole | null>(
    portalHint === 'command' ? 'department_officer' : 'citizen',
  );
  const [items, setItems] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);

  const loadNotifications = useCallback(async () => {
    try {
      const client = createApiClient({ baseUrl: window.location.origin });
      const data = await client.listNotifications({ page: 1, pageSize: 20 });
      setItems(data.items);
      setUnreadCount(data.unreadCount);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load notifications.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadNotificationsRef = useRef(loadNotifications);
  useEffect(() => {
    loadNotificationsRef.current = loadNotifications;
  }, [loadNotifications]);

  useEffect(() => {
    let active = true;
    async function init() {
      const client = createApiClient({ baseUrl: window.location.origin });
      await Promise.all([
        client
          .getAuthMe()
          .then((me) => {
            if (!active) return;
            setUserId(me.user.id);
            setRole(me.user.role);
          })
          .catch(() => undefined),
        client
          .listNotifications({ page: 1, pageSize: 20 })
          .then((data) => {
            if (!active) return;
            setItems(data.items);
            setUnreadCount(data.unreadCount);
            setError(null);
          })
          .catch((err) => {
            if (!active) return;
            setError(err instanceof Error ? err.message : 'Unable to load notifications.');
          })
          .finally(() => {
            if (active) setLoading(false);
          }),
      ]);
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let channel: ReturnType<ReturnType<typeof createBrowserSupabaseClient>['channel']> | null =
      null;
    try {
      const supabase = createBrowserSupabaseClient();
      channel = supabase
        .channel(`notifications:${userId}`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'notifications',
            filter: `recipient_id=eq.${userId}`,
          },
          () => {
            if (cancelled) return;
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
              if (!cancelled) {
                void loadNotificationsRef.current();
              }
            }, 250);
          },
        )
        .subscribe();

      return () => {
        cancelled = true;
        if (timer) clearTimeout(timer);
        if (channel) {
          void supabase.removeChannel(channel);
        }
      };
    } catch {
      return undefined;
    }
  }, [userId]);

  const handleMarkRead = async (id: string) => {
    if (markingId === id || markingAll) return;
    const previousItems = items;
    const previousUnread = unreadCount;
    const wasUnread = items.some((n) => n.id === id && !n.isRead);
    setMarkingId(id);
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true, readAt: new Date().toISOString() } : n)),
    );
    if (wasUnread) {
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }
    try {
      const client = createApiClient({ baseUrl: window.location.origin });
      await client.markNotificationRead(id);
    } catch (err) {
      setItems(previousItems);
      setUnreadCount(previousUnread);
      setError(err instanceof Error ? err.message : 'Unable to mark notification as read.');
    } finally {
      setMarkingId((curr) => (curr === id ? null : curr));
    }
  };

  const handleMarkAllRead = async () => {
    const previousItems = items;
    const previousUnread = unreadCount;
    setMarkingAll(true);
    setItems((prev) =>
      prev.map((n) => (n.isRead ? n : { ...n, isRead: true, readAt: new Date().toISOString() })),
    );
    setUnreadCount(0);
    try {
      const client = createApiClient({ baseUrl: window.location.origin });
      await client.markAllNotificationsRead();
    } catch (err) {
      setItems(previousItems);
      setUnreadCount(previousUnread);
      setError(err instanceof Error ? err.message : 'Unable to mark all read.');
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        aria-label={`Notifications (${unreadCount} unread)`}
        onClick={() => {
          setOpen(true);
          void loadNotifications();
        }}
      >
        <span>Alerts</span>
        {unreadCount > 0 ? (
          <span className="rounded-full bg-[#0047FF] px-2 py-0.5 text-[11px] font-bold text-white">
            {unreadCount}
          </span>
        ) : (
          <span className="rounded-full border border-[#D5D7E6] bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-[#434657]">
            0
          </span>
        )}
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Notifications Inbox"
        description="Real-time updates for complaint submissions, assignments, and status transitions."
        footer={
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={unreadCount === 0}
              isLoading={markingAll}
              loadingText="Marking all..."
              onClick={() => void handleMarkAllRead()}
            >
              Mark all read
            </Button>
            <Button variant="primary" size="sm" onClick={() => setOpen(false)}>
              Close
            </Button>
          </div>
        }
      >
        <div className="max-h-96 space-y-3 overflow-y-auto pr-1">
          {loading ? (
            <NotificationListSkeleton rows={4} />
          ) : error ? (
            <ErrorState title="Notification Error" message={error} />
          ) : items.length === 0 ? (
            <EmptyState
              title="No Notifications Yet"
              description="Updates on complaint submissions, assignments, and transitions will appear here."
            />
          ) : (
            items.map((n) => (
              <div
                key={n.id}
                className={`rounded-xl border p-3.5 text-sm transition-colors ${
                  n.isRead ? 'border-[#D5D7E6] bg-white/75' : 'border-[#0047FF]/25 bg-[#E8EDFF]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-[#191B25]">{n.title}</div>
                  {!n.isRead ? <Badge variant="purple">Unread</Badge> : null}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#434657]">{n.body}</p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5D7E6]/60 pt-2 text-xs text-[#434657]">
                  <span>{formatTimestamp(n.createdAt)}</span>
                  <div className="flex items-center gap-3">
                    {n.complaintId ? (
                      <Link
                        href={getComplaintHrefForRole(role, n.complaintId)}
                        onClick={() => setOpen(false)}
                        className="font-semibold text-[#0047FF] hover:underline"
                      >
                        Open complaint →
                      </Link>
                    ) : null}
                    {!n.isRead ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        isLoading={markingId === n.id}
                        loadingText="Marking..."
                        onClick={() => void handleMarkRead(n.id)}
                      >
                        Mark read
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Dialog>
    </>
  );
}
