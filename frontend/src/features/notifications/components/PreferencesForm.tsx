import { Card } from '@/shared/components/ui/Card';

export function PreferencesForm() {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Notification Preferences</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
        Configure adaptive meal, workout, hydration, and streak reminders (FR-40 / FR-41).
      </p>
    </Card>
  );
}
