import { Card } from '@/shared/components/ui/Card';
import { Button } from '@/shared/components/ui/Button';
import { useOnboardingStore } from '../store/onboardingStore';

const STEPS = [
  'Basic Profile & Level',
  'Goal Weight & Timeframe',
  'Medical Conditions',
  'Injuries & Body Areas',
  'Schedule & Equipment',
] as const;

export function OnboardingWizard() {
  const { step, setStep } = useOnboardingStore();

  return (
    <Card>
      <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>
      <h2 style={{ marginTop: 0, color: 'var(--green-700)' }}>{STEPS[step]}</h2>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
        <Button
          type="button"
          variant="secondary"
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
        >
          Back
        </Button>
        <Button
          type="button"
          disabled={step === STEPS.length - 1}
          onClick={() => setStep(step + 1)}
        >
          Next
        </Button>
      </div>
    </Card>
  );
}
