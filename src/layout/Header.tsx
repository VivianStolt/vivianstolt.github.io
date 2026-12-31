import { NavLink } from 'react-router'
import { useLanguage } from '../i18n/useLanguage.ts'
import type { StringKey } from '../i18n/strings.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
import { Logo } from './Logo.tsx'
import styles from './Header.module.css'

const NAV_ITEMS: { to: string; label: StringKey }[] = [
  { to: '/projects', label: 'nav.projects' },
  { to: '/about', label: 'nav.about' },
  { to: '/contact', label: 'nav.contact' },
]

export function Header() {
  const { t } = useLanguage()

  return (
    <header className={styles.header}>
      <Logo className={styles.logo} />
      <div className={styles.menu}>
        <nav aria-label={t('nav.label')} className={styles.nav}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={styles.navLink}>
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.lang}>
          <LanguageSwitch />
        </div>
      </div>
    </header>
  )
}
