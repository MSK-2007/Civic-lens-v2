import { DashboardSkeleton } from '@civiclens/design-system';

export default function RootLoading() {
  return (
    <main id="main-content" className="min-h-screen bg-[#09090B] p-6 sm:p-8">
      <DashboardSkeleton cards={3} />
    </main>
  );
}
