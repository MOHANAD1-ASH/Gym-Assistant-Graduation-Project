import { Card } from '@/shared/components/ui/Card';

export function AdminOverviewPanel() {
  return (
    <Card>
      <h2 style={{ marginTop: 0, color: 'var(--green-700)' }}>Admin Panel</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
        Manage users, exercises, food database items, notification templates, and AI feedback corrections (FR-42 / FR-43).
      </p>
    </Card>
  );
}
