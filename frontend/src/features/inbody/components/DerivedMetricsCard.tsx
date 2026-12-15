import type { DerivedBodyMetrics } from '@/contracts/ai-validation.types';
import { Card } from '@/shared/components/ui/Card';
import { formatKg } from '@/shared/utils/units';

interface DerivedMetricsCardProps {
  metrics?: DerivedBodyMetrics | null;
}

/**
 * Displays read-only BMI, LBM, and Fat Mass computed by the AI Service.
 */
export function DerivedMetricsCard({ metrics }: DerivedMetricsCardProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Derived Body Metrics</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem' }}>
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>BMI</div>
          <strong>{metrics?.bmi != null ? metrics.bmi.toFixed(1) : '—'}</strong>
        </div>
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Lean Body Mass</div>
          <strong>{formatKg(metrics?.lbm_kg)}</strong>
        </div>
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Fat Mass</div>
          <strong>{formatKg(metrics?.fat_mass_kg)}</strong>
        </div>
      </div>
    </Card>
  );
}
