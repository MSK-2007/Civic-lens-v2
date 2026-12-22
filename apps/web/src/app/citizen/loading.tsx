import { DashboardSkeleton } from '@civiclens/design-system';

export default function CitizenLoading() {
  return (
    <div className="min-h-screen bg-[#09090B] p-4 sm:p-6 lg:p-8">
      <DashboardSkeleton cards={3} />
    </div>
  );
}
