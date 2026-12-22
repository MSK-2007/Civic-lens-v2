import { DashboardSkeleton } from '@civiclens/design-system';

export default function DashboardLoading() {
  return (
    <div className="glass-canvas min-h-screen p-4 sm:p-6 lg:p-8">
      <DashboardSkeleton cards={4} />
    </div>
  );
}
