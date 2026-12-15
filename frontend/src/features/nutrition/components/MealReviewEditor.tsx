import type { MealItem } from '@/contracts/api.types';
import { ConfidenceBadge } from '@/shared/components/ConfidenceBadge';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';

interface MealReviewEditorProps {
  items: MealItem[];
  onConfirmSave: (items: MealItem[]) => void;
}

/**
 * FR-27: Human-in-the-loop review and portion correction before committing a meal.
 */
export function MealReviewEditor({ items, onConfirmSave }: MealReviewEditorProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0, color: 'var(--green-700)' }}>Review Detected Items</h3>
      {items.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Upload a meal photo to review portions.</p>
      ) : (
        <ul style={{ paddingInlineStart: '1.25rem' }}>
          {items.map((item) => (
            <li key={item.lineNo} style={{ marginBottom: '0.5rem' }}>
              <strong>{item.nameEn ?? item.foodId}</strong> — {item.quantity} {item.unit} ({item.grams}g){' '}
              <ConfidenceBadge confidence={item.confidence} />
              {item.assumption && (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Assumption: {item.assumption}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <Button type="button" onClick={() => onConfirmSave(items)} disabled={items.length === 0}>
        Save Meal
      </Button>
    </Card>
  );
}
