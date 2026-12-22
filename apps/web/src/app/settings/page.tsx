import type { Metadata } from 'next';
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
import { CitizenShell, CommandShell } from '@/components/PortalShells';
import { createPrivateRouteMetadata } from '@/lib/seo';
import { requireServerPageAccess } from '@/lib/server-auth';

export const metadata: Metadata = createPrivateRouteMetadata(
  'Account Settings',
  'Private CivicLens account and notification preferences.',
);

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const session = await requireServerPageAccess({ redirectTo: '/settings' });

  const content = (
    <div className="mx-auto max-w-4xl space-y-6">
      <SectionHeader
        title="Account & Security Settings"
        subtitle="Manage your profile details and password recovery options."
        action={<Badge variant="purple">{session.user.role}</Badge>}
      />

      <Card>
        <CardHeader>
          <CardTitle>Signed-in Account</CardTitle>
          <CardDescription>
            Role assignments and department memberships are managed by your system administrator.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 text-sm">
          <div className="rounded-xl border border-[#D5D7E6] bg-white/75 p-4">
            <div className="font-mono text-[11px] font-semibold text-[#747688] uppercase">
              Email Address
            </div>
            <div className="mt-1 font-semibold text-[#191B25]">{session.user.email}</div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/profile"
              className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full bg-[#0047FF] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,71,255,0.45)] transition-colors hover:bg-[#0035C5]"
            >
              Edit Profile Details →
            </Link>
            <Link
              href="/forgot-password"
              className="cl-focusable inline-flex min-h-11 items-center justify-center rounded-full border border-[#D5D7E6] bg-white/80 px-6 py-2.5 text-sm font-semibold text-[#191B25] transition-colors hover:border-[#0047FF]/40 hover:bg-white"
            >
              Reset Password via Email
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (session.user.role === 'citizen') {
    return (
      <CitizenShell title="Settings" subtitle="Account security and profile preferences">
        {content}
      </CitizenShell>
    );
  }

  return (
    <CommandShell
      title="Settings"
      subtitle="Account security and profile preferences"
      badgeLabel={session.user.role}
    >
      {content}
    </CommandShell>
  );
}
