import { DetailSkeleton } from '@civiclens/design-system';

export default function DashboardComplaintDetailLoading() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <DetailSkeleton />
    </div>
  );
}
