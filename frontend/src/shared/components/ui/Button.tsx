import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  children,
  style,
  ...rest
}: ButtonProps) {
  const backgroundByVariant = {
    primary: 'var(--green-700)',
    secondary: 'var(--coral-500)',
    danger: 'var(--coral-600)',
  } as const;

  return (
    <button
      {...rest}
      style={{
        backgroundColor: backgroundByVariant[variant],
        color: 'var(--cream-50)',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        padding: '0.625rem 1.25rem',
        fontWeight: 600,
        cursor: rest.disabled ? 'not-allowed' : 'pointer',
        opacity: rest.disabled ? 0.6 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
