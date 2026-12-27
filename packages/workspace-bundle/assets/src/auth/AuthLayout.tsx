import { bootstrap } from '../bootstrap';
import type { ReactNode } from 'react';
import { LocaleSelect } from '../components/Flag';
import { useI18n, LANGUAGE_NAMES } from '../i18n';
import logoLight from '../design/logo-light.svg';
import logoDark from '../design/logo-dark.svg';
import background from '../design/login-background.jpg';

/* deep brand panel: the light illustration sits under a navy wash so the white copy stays crisp */
const heroBackground = `linear-gradient(152deg, rgba(8, 22, 52, 0.94) 0%, rgba(13, 33, 74, 0.9) 52%, rgba(20, 48, 108, 0.86) 100%), url(${background})`;


/** Light brand panel on the left, the form card on the right; the panel drops away on small screens. */
export function AuthLayout({
  language,
  onLanguage,
  children,
}: {
  language: string;
  onLanguage: (language: string) => void;
  children: ReactNode;
}) {
  const { t } = useI18n();

  return (
    <div className="auth">
      <aside className="auth-hero" style={{ backgroundImage: heroBackground }}>
        <img className="auth-hero-logo" src={bootstrap.theme?.logo ?? logoDark} alt={bootstrap.title} />
        <div className="auth-hero-main">
          <div className="auth-hero-body">
            <h2>{t('auth.heroTitle')}</h2>
            <p>{t('auth.heroText')}</p>
          </div>
          {/* decorative product snapshot — pure CSS, not real data */}
          <div className="auth-dash" aria-hidden="true">
            <div className="auth-dash-top">
              <div>
                <span className="auth-dash-label">{t('auth.heroChip1')}</span>
                <span className="auth-dash-value">94.8%</span>
              </div>
              <span className="auth-dash-trend">▲ 18.6%</span>
            </div>
            <div className="auth-dash-bars">
              {[52, 68, 45, 80, 61, 94, 73].map((h, i) => (
                <span key={i} className={i === 5 ? 'is-peak' : undefined} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="auth-dash-foot">
              <div className="auth-dash-stat">
                <b>12,480</b>
                <small>{t('auth.heroChip1')}</small>
              </div>
              <div className="auth-dash-stat">
                <b>48.2k</b>
                <small>{t('auth.heroChip2')}</small>
              </div>
              <div className="auth-dash-stat">
                <b>24</b>
                <small>{t('auth.heroChip3')}</small>
              </div>
            </div>
          </div>
        </div>
        <p className="auth-hero-foot">{t('auth.footer')}</p>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <div className="auth-card-head">
            <img className="auth-logo" src={bootstrap.theme?.logo ?? logoLight} alt={bootstrap.title} />
            {!bootstrap.languageLocked && (
              <LocaleSelect label={t('auth.language')} value={language} onChange={onLanguage} locales={bootstrap.uiLanguages} names={LANGUAGE_NAMES} small />
            )}
          </div>
          {children}
          <p className="auth-copyright">© {new Date().getFullYear()} {bootstrap.title}. {t('auth.rights')}</p>
        </div>
      </main>
    </div>
  );
}

export function AuthError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="auth-alert" role="alert">
      {message}
    </div>
  );
}
