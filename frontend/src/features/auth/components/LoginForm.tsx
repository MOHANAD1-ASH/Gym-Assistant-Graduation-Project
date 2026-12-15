import { useState, type FormEvent } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';

interface LoginFormProps {
  onSubmit?: (credentials: { email: string; password: string }) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit?.({ email, password });
  };

  return (
    <Card style={{ maxWidth: '420px', margin: '2rem auto' }}>
      <h2 style={{ marginTop: 0, color: 'var(--green-700)' }}>Sign In</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.875rem' }}>
        <label style={{ display: 'grid', gap: '0.25rem' }}>
          <span>Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}
          />
        </label>
        <label style={{ display: 'grid', gap: '0.25rem' }}>
          <span>Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '0.5rem', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}
          />
        </label>
        <Button type="submit">Continue</Button>
      </form>
    </Card>
  );
}
