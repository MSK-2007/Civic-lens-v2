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
import { DEPARTMENT_SEED_DATA } from '@civiclens/business-logic';
import { PortalRealtimeRefresh } from '@/components/PortalRealtimeRefresh';
import { CitizenShell } from '@/components/PortalShells';
import { createRequestSupabaseClient } from '@/lib/api-handler';
import { requireServerPageAccess } from '@/lib/server-auth';

export const dynamic = 'force-dynamic';

export default async function CitizenPortalPage() {
  const session = await requireServerPageAccess({ redirectTo: '/citizen' });
  const supabase = await createRequestSupabaseClient();

  const [totalRes, openRes, resolvedRes] = await Promise.all([
    supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('reporter_id', session.user.id),
    supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('reporter_id', session.user.id)
      .neq('status', 'Resolved'),
    supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('reporter_id', session.user.id)
      .eq('status', 'Resolved'),
  ]);

  const totalCount = totalRes.count ?? 0;
  const openCount = openRes.count ?? 0;
  const resolvedCount = resolvedRes.count ?? 0;

  return (
    <CitizenShell title="Citizen Portal" subtitle={`Welcome back, ${session.user.fullName}`}>
      <PortalRealtimeRefresh channelKey={`citizen-${session.user.id}`} reporterId={session.user.id} />
      <div className="mx-auto max-w-6xl space-y-8">
        <SectionHeader
          title="Your Civic Reports"
          subtitle="Track your submitted issues, upload evidence, and follow municipal updates."
          action={<Badge variant="success">Verified Account</Badge>}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Card>
              <CardHeader>
                <CardTitle>Complaint Summary</CardTitle>
                <CardDescription>
                  Live summary of complaints submitted from your account.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#D5D7E6] bg-white/75 p-4">
                    <div className="text-xs font-semibold text-[#434657]">Total Submitted</div>
                    <div className="cl-stat mt-1.5 text-[#191B25]">{totalCount}</div>
                  </div>
                  <div className="rounded-xl border border-[#0047FF]/20 bg-[#E8EDFF]/80 p-4">
                    <div className="text-xs font-semibold text-[#00228A]">Active / Open</div>
                    <div className="cl-stat mt-1.5 text-[#0047FF]">{openCount}</div>
                  </div>
                  <div className="rounded-xl border border-[#059669]/25 bg-[#ECFDF5]/85 p-4">
                    <div className="text-xs font-semibold text-[#065F46]">Resolved</div>
                    <div className="cl-stat mt-1.5 text-[#059669]">{resolvedCount}</div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#D5D7E6]/60 pt-5 sm:flex-row sm:flex-wrap">
                  <Link
                    href="/citizen/complaints/new"
                    className="cl-focusable inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0047FF] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,71,255,0.45)] transition-colors hover:bg-[#0035C5]"
                  >
                    <span>Report New Issue</span>
                    <span aria-hidden="true">+</span>
                  </Link>
                  <Link
                    href="/citizen/complaints"
                    className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full border border-[#D5D7E6] bg-white/80 px-6 py-2.5 text-sm font-semibold text-[#191B25] transition-colors hover:border-[#0047FF]/40 hover:bg-white"
                  >
                    View My Complaints →
                  </Link>
                  <Link
                    href="/profile"
                    className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full bg-[#E8EDFF] px-6 py-2.5 text-sm font-semibold text-[#00228A] transition-colors hover:bg-[#0047FF] hover:text-white"
                  >
                    Manage Profile
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-4">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>How Reporting Works</CardTitle>
                <CardDescription>Simple, transparent tracking</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs leading-relaxed">
                <div className="rounded-xl border border-[#D5D7E6] bg-white/75 p-3.5">
                  <div className="font-semibold text-[#0047FF]">1. Unique Reference Number</div>
                  <p className="mt-1 text-[#434657]">
                    Every report receives a unique reference code and a target department SLA
                    deadline.
                  </p>
                </div>
                <div className="rounded-xl border border-[#D5D7E6] bg-white/75 p-3.5">
                  <div className="font-semibold text-[#0047FF]">2. Private Evidence Storage</div>
                  <p className="mt-1 text-[#434657]">
                    Photos and PDFs are stored privately and shared only with you and authorized
                    department staff.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <section className="space-y-4">
          <SectionHeader
            title="Supported City Departments"
            subtitle="Complaints are routed directly to the responsible municipal department."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENT_SEED_DATA.map((dept) => (
              <div
                key={dept.id}
                className="liquid-glass flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E8EDFF] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#00228A]">
                      {dept.code}
                    </span>
                    <span className="rounded-full border border-[#D5D7E6] bg-white/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#434657]">
                      {dept.slaTargetHours}h SLA
                    </span>
                  </div>
                  <div className="mt-3 text-base font-bold text-[#191B25]">{dept.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#434657]">{dept.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </CitizenShell>
  );
}
