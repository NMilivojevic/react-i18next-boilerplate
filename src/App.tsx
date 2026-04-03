import { useState } from 'react'
import { useTranslation, Trans } from 'react-i18next'
import LanguageSwitcher from './components/LanguageSwitcher.tsx'

export default function App() {
  const { t: tCommon } = useTranslation('common')
  const { t } = useTranslation('home')
  const [count, setCount] = useState(1)

  return (
    <div className="page">
      <header className="header">
        <nav className="nav">
          <ul className="nav-links">
            <li>{tCommon('nav.home')}</li>
            <li>{tCommon('nav.about')}</li>
            <li>{tCommon('nav.contact')}</li>
          </ul>
          <LanguageSwitcher />
        </nav>
      </header>

      <main className="main">
        <h1 className="title">{t('title')}</h1>

        {/* Interpolation */}
        <section className="card">
          <h2 className="card-heading">Interpolation</h2>
          <p>
            <Trans i18nKey="greeting" ns="home" values={{ name: 'Nevena' }}>
              Hello, <strong>Nevena</strong>!
            </Trans>
          </p>
          <p className="muted">{t('description')}</p>
        </section>

        {/* Pluralization */}
        <section className="card">
          <h2 className="card-heading">{t('counter.heading')}</h2>
          <div className="counter">
            <button
              className="counter-btn"
              onClick={() => setCount((c) => Math.max(0, c - 1))}
            >
              {t('counter.remove')}
            </button>
            <span className="counter-value">
              {t('counter.label', { count })}
            </span>
            <button
              className="counter-btn"
              onClick={() => setCount((c) => c + 1)}
            >
              {t('counter.add')}
            </button>
          </div>
        </section>

        {/* Namespaces */}
        <section className="card">
          <h2 className="card-heading">{t('namespaces.heading')}</h2>
          <p className="muted">
            <Trans i18nKey="namespaces.description" ns="home">
              The nav links above come from the <code>common</code> namespace,
              while this content uses the <code>home</code> namespace.
            </Trans>
          </p>
        </section>

        {/* Features */}
        <section className="card">
          <h2 className="card-heading">{t('features.heading')}</h2>
          <ul className="feature-list">
            <li>{t('features.namespaces')}</li>
            <li>{t('features.interpolation')}</li>
            <li>{t('features.pluralization')}</li>
            <li>{t('features.detection')}</li>
            <li>{t('features.typescript')}</li>
          </ul>
        </section>
      </main>
    </div>
  )
}
