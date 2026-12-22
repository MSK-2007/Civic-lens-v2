import Link from 'next/link';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SectionHeader,
} from '@civiclens/design-system';
import { CommandShell } from '@/components/PortalShells';
import { PortalRealtimeRefresh } from '@/components/PortalRealtimeRefresh';
import type { CommandOperationalMetrics } from '@civiclens/types';
import { createRequestSupabaseClient } from '@/lib/api-handler';
import { requireServerPageAccess } from '@/lib/server-auth';

export const dynamic = 'force-dynamic';

export default async function AdminPortalPage() {
  const session = await requireServerPageAccess({
    allowedRoles: ['administrator'],
    redirectTo: '/admin',
  });

  const supabase = await createRequestSupabaseClient();
  const metricsRes = await Promise.resolve(
    supabase.rpc('get_command_operational_metrics', { p_department_id: null }),
  ).catch(() => ({ data: null }));

  const metrics = (metricsRes.data ?? null) as CommandOperationalMetrics | null;
  const totalComplaints = metrics?.total ?? 0;
  const unassignedCount = metrics?.unassigned ?? 0;
  const overdueCount = metrics?.breached ?? 0;
  const escalatedCount = metrics?.escalated ?? 0;

  const adminModules = [
    {
      title: 'All Complaints',
      description: 'Monitor SLAs, reassign stalled tickets, and intervene across all departments.',
      href: '/admin/complaints',
      cta: 'Open Complaints',
      highlight: true,
    },
    {
      title: 'User Management',
      description: 'Search accounts, assign roles, and activate or suspend user access.',
      href: '/admin/users',
      cta: 'Manage Users',
      highlight: false,
    },
    {
      title: 'Officer Assignments',
      description: 'Manage active department officers and department membership rules.',
      href: '/admin/officers',
      cta: 'Manage Officers',
      highlight: false,
    },
    {
      title: 'Departments',
      description: 'Inspect all six municipal departments, SLAs, and officer staffing.',
      href: '/admin/departments',
      cta: 'View Departments',
      highlight: false,
    },
    {
      title: 'Security Activity',
      description: 'Review escalation, assignment, role change, and security activity logs.',
      href: '/admin/audit-logs',
      cta: 'View Activity',
      highlight: false,
    },
    {
      title: 'AI Intelligence',
      description:
        'Monitor Gemini classification, semantic search coverage, and duplicate reviews.',
      href: '/admin/ai',
      cta: 'Open AI Console',
      highlight: true,
    },
  ];

  return (
    <CommandShell
      title="Administrator Portal"
      subtitle={`${session.user.fullName} (${session.user.email})`}
      badgeLabel="Administrator"
    >
      <PortalRealtimeRefresh channelKey={`admin-${session.user.id}`} />
      <div className="mx-auto max-w-6xl space-y-8">
        <SectionHeader
          title="Platform Overview"
          subtitle="Manage users, departments, complaint SLAs, and security activity across CivicLens."
          action={<Badge variant="purple">Administrator</Badge>}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="liquid-glass-strong rounded-2xl p-5">
            <div className="text-xs font-semibold text-[#434657]">Total Complaints</div>
            <div className="cl-stat mt-1.5 text-[#191B25]">{totalComplaints}</div>
          </div>
          <div className="rounded-2xl border border-[#0047FF]/20 bg-[#E8EDFF]/80 p-5">
            <div className="text-xs font-semibold text-[#00228A]">Open Unassigned</div>
            <div className="cl-stat mt-1.5 text-[#0047FF]">{unassignedCount}</div>
          </div>
          <div className="rounded-2xl border border-[#D97706]/25 bg-[#FEF3C7]/80 p-5">
            <div className="text-xs font-semibold text-[#92400E]">Active Escalated</div>
            <div className="cl-stat mt-1.5 text-[#92400E]">{escalatedCount}</div>
          </div>
          <div className="rounded-2xl border border-[#BA1A1A]/25 bg-[#FFDAD6]/80 p-5">
            <div className="text-xs font-semibold text-[#93000A]">SLA Breached</div>
            <div className="cl-stat mt-1.5 text-[#93000A]">{overdueCount}</div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Administration Modules</CardTitle>
            <CardDescription>
              Quick access to governance tools and system oversight.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {adminModules.map((mod) => (
                <div
                  key={mod.href}
                  className="flex flex-col justify-between rounded-2xl border border-[#D5D7E6] bg-white/75 p-5 transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#191B25]">{mod.title}</h3>
                      {mod.highlight ? <Badge variant="purple">Core</Badge> : null}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#434657]">
                      {mod.description}
                    </p>
                  </div>
                  <Link
                    href={mod.href}
                    className={`cl-focusable mt-4 inline-flex min-h-10 items-center justify-between rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      mod.highlight
                        ? 'bg-[#0047FF] text-white hover:bg-[#0035C5]'
                        : 'border border-[#D5D7E6] bg-white text-[#191B25] hover:border-[#0047FF]/40 hover:bg-[#E8EDFF]/60 hover:text-[#0047FF]'
                    }`}
                  >
                    <span>{mod.cta}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </CommandShell>
  );
}
