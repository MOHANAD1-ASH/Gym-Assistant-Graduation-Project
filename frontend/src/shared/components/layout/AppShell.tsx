import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { useDirection } from '@/shared/hooks/useDirection';
import { useOnlineStatus } from '@/shared/hooks/useOnlineStatus';

interface AppShellProps {
  children: ReactNode;
}

const NAV_LINKS = [
  { to: '/', key: 'nav.dashboard' },
  { to: '/nutrition', key: 'nav.nutrition' },
  { to: '/workouts', key: 'nav.workouts' },
  { to: '/tracker', key: 'nav.tracker' },
  { to: '/chat', key: 'nav.chat' },
  { to: '/inbody', key: 'nav.inbody' },
  { to: '/profile', key: 'nav.profile' },
] as const;

export function AppShell({ children }: AppShellProps) {
  const { t } = useTranslation();
  const { toggleLanguage } = useDirection();
  const isOnline = useOnlineStatus();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          backgroundColor: 'var(--green-700)',
          color: 'var(--cream-50)',
          padding: '0.875rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <strong style={{ fontSize: '1.125rem' }}>{t('appName')}</strong>

        <nav style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={({ isActive }) => ({
                color: isActive ? 'var(--cream-50)' : 'var(--green-100)',
                fontWeight: isActive ? 700 : 500,
                borderBottom: isActive ? '2px solid var(--coral-500)' : 'none',
                paddingBottom: '0.125rem',
              })}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleLanguage}
          style={{
            backgroundColor: 'var(--green-500)',
            color: 'var(--cream-50)',
            border: '1px solid var(--cream-300)',
            borderRadius: 'var(--radius-sm)',
            padding: '0.375rem 0.75rem',
            cursor: 'pointer',
          }}
        >
          {t('actions.switchLanguage')}
        </button>
      </header>

      {!isOnline && (
        <div
          style={{
            backgroundColor: 'var(--coral-100)',
            color: 'var(--brown-900)',
            padding: '0.5rem 1.5rem',
            fontSize: '0.875rem',
            borderBottom: '1px solid var(--coral-500)',
          }}
        >
          {t('offlineBanner')}
        </div>
      )}

      <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '1.5rem' }}>
        {children}
      </main>
    </div>
  );
}
