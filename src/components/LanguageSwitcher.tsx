import { useTranslation } from 'react-i18next'

const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'de', label: 'DE' },
]

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  return (
    <div className="lang-switcher">
      <span className="lang-label">{t('language')}</span>
      {LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`lang-btn ${i18n.language === code ? 'active' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
