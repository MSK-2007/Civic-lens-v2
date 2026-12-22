import { FormSkeleton } from '@civiclens/design-system';

export default function SettingsLoading() {
  return (
    <div className="glass-canvas min-h-screen p-4 sm:p-6 lg:p-8">
      <FormSkeleton />
    </div>
  );
}
