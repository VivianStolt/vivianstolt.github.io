import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useLanguage } from '../i18n/useLanguage.ts'
import { Footer } from './Footer.tsx'
import { Header } from './Header.tsx'
import styles from './Layout.module.css'

export function Layout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  // The front page ends with its own Contact section, so it has no footer.
  const isHome = pathname === '/'

  // A new page starts from the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">
        {t('skipToContent')}
      </a>
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className={isHome ? `${styles.main} ${styles.fullWidth}` : styles.main}
      >
        <Outlet />
      </main>
      {!isHome && <Footer />}
    </div>
  )
}
