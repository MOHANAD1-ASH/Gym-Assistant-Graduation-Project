import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';

/**
 * NFR-6: Consent status, data export, and account deletion controls.
 */
export function PrivacyControls() {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Health Data &amp; Privacy</h3>
      <p style={{ color: 'var(--text-secondary)' }}>
        Manage health data consent, export your records, or request account deletion.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Button type="button" variant="secondary">
          Export My Data
        </Button>
        <Button type="button" variant="danger">
          Delete Account
        </Button>
      </div>
    </Card>
  );
}
