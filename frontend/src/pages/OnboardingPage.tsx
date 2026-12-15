import { DisclaimerModal } from '@/features/auth';
import { OnboardingWizard } from '@/features/onboarding';

export function OnboardingPage() {
  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <DisclaimerModal onAccept={() => {}} />
      <OnboardingWizard />
    </div>
  );
}
