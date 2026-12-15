import { DailyMacroSummary } from '@/features/dashboard';
import { MealReviewEditor } from '@/features/nutrition';

export function NutritionPage() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <DailyMacroSummary />
      <MealReviewEditor items={[]} onConfirmSave={() => {}} />
    </div>
  );
}
