import { Link, NavLink } from 'react-router'
import { site } from '../content/site.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import type { StringKey } from '../i18n/strings.ts'
import { LanguageSwitch } from './LanguageSwitch.tsx'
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
      <div className={styles.bar}>
        <Link to="/" className={styles.brand}>
          <span className={styles.name}>{site.name}</span>
          <span className={styles.role}>{site.roleLine}</span>
        </Link>
        <nav aria-label={t('nav.label')} className={styles.nav}>
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [styles.navLink, isActive ? styles.active : ''].join(' ')
                  }
                >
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
