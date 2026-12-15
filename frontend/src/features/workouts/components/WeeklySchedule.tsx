import type { WorkoutPlan } from '@/contracts/api.types';
import { Card } from '@/shared/components/ui/Card';

interface WeeklyScheduleProps {
  plan?: WorkoutPlan | null;
}

export function WeeklySchedule({ plan }: WeeklyScheduleProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Weekly Workout Plan</h3>
      {!plan ? (
        <p style={{ color: 'var(--text-secondary)' }}>No active workout plan loaded yet.</p>
      ) : (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Completion: <strong>{plan.completionPct}%</strong>
          </div>
          {plan.days.map((day) => (
            <div
              key={day.dayNo}
              style={{
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.75rem',
              }}
            >
              <strong>
                Day {day.dayNo} ({day.dayOfWeek})
              </strong>{' '}
              — {day.focus}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
