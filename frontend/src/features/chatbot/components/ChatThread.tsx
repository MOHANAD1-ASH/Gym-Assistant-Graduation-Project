import type { ChatMessage } from '@/contracts/api.types';
import { Card } from '@/shared/components/ui/Card';

interface ChatThreadProps {
  messages: ChatMessage[];
}

export function ChatThread({ messages }: ChatThreadProps) {
  return (
    <Card style={{ display: 'grid', gap: '0.75rem' }}>
      <h3 style={{ margin: 0, color: 'var(--green-700)' }}>Bilingual Nutrition Assistant (AR / EN)</h3>
      {messages.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Describe what you ate in Arabic or English to estimate macros and check your remaining budget.
        </p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.messageNo}
            style={{
              alignSelf: msg.sender === 'user' ? 'end' : 'start',
              backgroundColor: msg.sender === 'user' ? 'var(--green-100)' : 'var(--cream-100)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem 0.75rem',
            }}
          >
            {msg.text}
          </div>
        ))
      )}
    </Card>
  );
}
