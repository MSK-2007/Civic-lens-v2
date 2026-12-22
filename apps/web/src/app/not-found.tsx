import Link from 'next/link';
import { EmptyState } from '@civiclens/design-system';

export default function NotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-2xl px-6 py-20">
      <EmptyState
        title="Page not found"
        description="The CivicLens page you are looking for does not exist or may have moved."
        action={
          <Link
            href="/"
            className="cl-focusable inline-flex min-h-11 items-center rounded-full bg-[#0047FF] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(0,71,255,0.45)] transition-colors hover:bg-[#0035C5]"
          >
            Back to Home →
          </Link>
        }
      />
    </main>
  );
}
