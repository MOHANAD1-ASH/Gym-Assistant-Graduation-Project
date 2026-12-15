import type { NutritionTarget } from '@/contracts/api.types';
import { Card } from '@/shared/components/ui/Card';
import { formatKcal } from '@/shared/utils/units';

interface DailyMacroSummaryProps {
  target?: NutritionTarget | null;
  consumedCalories?: number;
}

export function DailyMacroSummary({
  target,
  consumedCalories = 0,
}: DailyMacroSummaryProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Daily Nutrition</h3>
      <p style={{ margin: '0.25rem 0', fontSize: '1.25rem', fontWeight: 700 }}>
        {formatKcal(consumedCalories)} / {formatKcal(target?.calories)}
      </p>
      <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <span>Protein: {target?.proteinG ?? '—'}g</span>
        <span>Carbs: {target?.carbsG ?? '—'}g</span>
        <span>Fat: {target?.fatG ?? '—'}g</span>
      </div>
    </Card>
  );
}
