import { DailyMacroSummary } from '@/features/dashboard';
import { StreakBanner } from '@/features/gamification';
import { WeeklySchedule } from '@/features/workouts';

export function DashboardPage() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <StreakBanner />
      <DailyMacroSummary />
      <WeeklySchedule />
    </div>
  );
}
