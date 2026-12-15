import type { ValidationIssue } from '@/contracts/ai-validation.types';

interface ValidationIssueBannerProps {
  issues: ValidationIssue[];
  onConfirmSuggestion?: (field: string, suggestion: string) => void;
}

export function ValidationIssueBanner({
  issues,
  onConfirmSuggestion,
}: ValidationIssueBannerProps) {
  if (issues.length === 0) return null;

  return (
    <div
      role="alert"
      style={{
        backgroundColor: 'var(--coral-100)',
        border: '1px solid var(--coral-600)',
        borderRadius: 'var(--radius-md)',
        padding: '0.875rem 1rem',
        color: 'var(--brown-900)',
      }}
    >
      {issues.map((issue) => (
        <div key={`${issue.field}-${issue.reason_code}`} style={{ marginBottom: '0.5rem' }}>
          <strong>{issue.field}:</strong> {issue.message}
          {issue.suggestion && (
            <div style={{ marginTop: '0.25rem', fontSize: '0.9rem' }}>
              Suggestion: <em>{issue.suggestion}</em>
              {issue.requires_confirmation && onConfirmSuggestion && (
                <button
                  type="button"
                  onClick={() => onConfirmSuggestion(issue.field, issue.suggestion!)}
                  style={{
                    marginInlineStart: '0.5rem',
                    color: 'var(--green-700)',
                    fontWeight: 600,
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Apply &amp; Confirm
                </button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
