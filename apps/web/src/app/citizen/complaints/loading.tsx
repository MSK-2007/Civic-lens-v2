import { TableSkeleton } from '@civiclens/design-system';

export default function CitizenComplaintsLoading() {
  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
      <TableSkeleton rows={6} />
    </div>
  );
}
