interface ConfidenceBadgeProps {
  confidence: number; // 0..1
}

export function ConfidenceBadge({ confidence }: ConfidenceBadgeProps) {
  const pct = Math.round(confidence * 100);
  const isHigh = pct >= 75;

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.125rem 0.5rem',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        backgroundColor: isHigh ? 'var(--green-100)' : 'var(--coral-100)',
        color: isHigh ? 'var(--green-700)' : 'var(--coral-600)',
      }}
    >
      {pct}% confidence
    </span>
  );
}
