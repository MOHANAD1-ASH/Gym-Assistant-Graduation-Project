import { useTranslation } from 'react-i18next';
import { FitnessShowcase, LoginForm } from '../features/auth';
import { Badge } from '../shared/components/ui/Badge';
import { BrandLogo } from '../shared/components/ui/BrandLogo';
import { LanguageSwitcher } from '../shared/components/ui/LanguageSwitcher';
import { useDirection } from '../shared/hooks/useDirection';

const LOGIN_PAGE_STYLES = `
.login-page {
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background:
    radial-gradient(circle at 10% 10%, rgba(31, 77, 58, 0.08), transparent 36%),
    radial-gradient(circle at 90% 90%, rgba(224, 109, 83, 0.08), transparent 40%),
    var(--bg-page);
}

.login-shell {
  width: 100%;
  max-width: 1180px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.06fr);
  background-color: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.login-formPanel {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.25rem 2.75rem;
  gap: 2rem;
  background-color: var(--bg-card);
}

.login-topBar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.login-formContent {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 420px;
  margin-inline: auto;
}

.login-welcomeBlock {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  text-align: start;
}

.login-welcomeTitle {
  font-size: clamp(1.5rem, 2.4vw, 1.875rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--brown-900);
}

.login-welcomeSubtitle {
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--brown-500);
}

.login-footerNote {
  text-align: center;
  font-size: 0.75rem;
  color: var(--brown-500);
}

@media (max-width: 1023px) {
  .login-shell {
    grid-template-columns: 1fr;
    max-width: 680px;
  }

  .login-formPanel {
    padding: 2rem;
  }
}

@media (max-width: 639px) {
  .login-page {
    padding: 0.75rem;
    align-items: flex-start;
  }

  .login-shell {
    border-radius: var(--radius-lg);
  }

  .login-formPanel {
    padding: 1.375rem 1.25rem;
    gap: 1.5rem;
  }
}
`;

export function LoginPage() {
  const { t: tCommon } = useTranslation('common');
  const { t: tAuth } = useTranslation('auth');
  const { dir } = useDirection();

  return (
    <main className="login-page" dir={dir}>
      <style>{LOGIN_PAGE_STYLES}</style>
      <div className="login-shell">
        <section className="login-formPanel">
          <header className="login-topBar">
            <BrandLogo brandName={tCommon('brandName')} tagline={tCommon('brandTagline')} />
            <LanguageSwitcher />
          </header>

          <div className="login-formContent">
            <div className="login-welcomeBlock">
              <Badge variant="green">{tAuth('welcomeBadge')}</Badge>
              <h1 className="login-welcomeTitle">{tAuth('welcomeTitle')}</h1>
              <p className="login-welcomeSubtitle">{tAuth('welcomeSubtitle')}</p>
            </div>

            <LoginForm />
          </div>

          <footer className="login-footerNote">{tCommon('footerSecurityNote')}</footer>
        </section>

        <FitnessShowcase />
      </div>
    </main>
  );
}
