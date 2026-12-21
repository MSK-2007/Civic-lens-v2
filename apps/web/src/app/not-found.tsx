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
            className="cl-focusable inline-flex min-h-11 items-center rounded-xl bg-[#5B45F5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4C36E0]"
          >
            Back to Home →
          </Link>
        }
      />
    </main>
  );
}
