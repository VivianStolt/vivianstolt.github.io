import { LANGUAGES } from '../i18n/strings.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import styles from './LanguageSwitch.module.css'

export function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div className={styles.switch} role="group" aria-label={t('lang.label')}>
      {LANGUAGES.map((code, i) => (
        <span key={code} className={styles.item}>
          {i > 0 && (
            <span className={styles.divider} aria-hidden="true">
              |
            </span>
          )}
          <button
            type="button"
            className={styles.button}
            aria-pressed={lang === code}
            lang={code}
            onClick={() => setLang(code)}
          >
            <span aria-hidden="true">{t(`lang.${code}`)}</span>
            <span className="visually-hidden">{t(`lang.${code}.full`)}</span>
          </button>
        </span>
      ))}
    </div>
  )
}
