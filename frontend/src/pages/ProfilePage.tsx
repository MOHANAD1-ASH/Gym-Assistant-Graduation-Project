import { PreferencesForm } from '@/features/notifications';
import { PrivacyControls } from '@/features/profile';

export function ProfilePage() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <PreferencesForm />
      <PrivacyControls />
    </div>
  );
}
