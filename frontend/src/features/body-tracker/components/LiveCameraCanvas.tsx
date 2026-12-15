import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { usePoseSession } from '../hooks/usePoseSession';

/**
 * NFR-7: Video stays on-device in browser memory and is never uploaded.
 */
export function LiveCameraCanvas() {
  const { isActive, setIsActive } = usePoseSession();

  return (
    <Card
      style={{
        backgroundColor: 'var(--bg-dark-surface)',
        color: 'var(--text-on-dark)',
      }}
    >
      <h3 style={{ marginTop: 0 }}>Live Body Tracker (On-Device)</h3>
      <p style={{ color: 'var(--brown-200)' }}>
        Status: {isActive ? 'Tracking Active (<200ms target)' : 'Camera Standby'}
      </p>
      <Button type="button" onClick={() => setIsActive((prev) => !prev)}>
        {isActive ? 'End Session' : 'Start Camera Tracking'}
      </Button>
    </Card>
  );
}
