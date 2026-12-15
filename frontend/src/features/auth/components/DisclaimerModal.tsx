import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';

interface DisclaimerModalProps {
  onAccept: () => void;
}

/**
 * FR-7: Medical disclaimer acceptance required before generating plans.
 */
export function DisclaimerModal({ onAccept }: DisclaimerModalProps) {
  return (
    <Card
      style={{
        backgroundColor: 'var(--coral-100)',
        borderColor: 'var(--coral-600)',
      }}
    >
      <h3 style={{ marginTop: 0, color: 'var(--coral-600)' }}>Medical Disclaimer</h3>
      <p>
        GymAssistant provides personalized fitness and nutrition guidance, not medical
        diagnosis. Consult a qualified physician if you have flagged medical conditions.
      </p>
      <Button variant="primary" onClick={onAccept}>
        I Understand &amp; Accept
      </Button>
    </Card>
  );
}
