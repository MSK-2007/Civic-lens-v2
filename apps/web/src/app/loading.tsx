import { DashboardSkeleton } from '@civiclens/design-system';

export default function RootLoading() {
  return (
    <main id="main-content" className="glass-canvas min-h-screen p-6 sm:p-8">
      <DashboardSkeleton cards={3} />
    </main>
  );
}
