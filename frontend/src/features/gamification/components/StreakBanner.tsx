import type { UserStreak } from '@/contracts/api.types';
import { Card } from '@/shared/components/ui/Card';

interface StreakBannerProps {
  streak?: UserStreak | null;
  totalPoints?: number;
}

export function StreakBanner({ streak, totalPoints = 0 }: StreakBannerProps) {
  return (
    <Card
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: 'var(--coral-500)',
      }}
    >
      <div>
        <strong style={{ color: 'var(--coral-600)' }}>
          {streak?.currentCount ?? 0}-Day Streak
        </strong>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Longest: {streak?.longestCount ?? 0} days
        </div>
      </div>
      <div style={{ fontWeight: 700, color: 'var(--green-700)' }}>{totalPoints} pts</div>
    </Card>
  );
}
