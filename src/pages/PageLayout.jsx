import { Link } from 'react-router-dom'
import styles from './PageLayout.module.css'
import LanguageButton from '../components/LanguageButton'
import { useLanguage } from '../context/LanguageContext'

export default function PageLayout({ title, children }) {
  const { lang } = useLanguage()
  const backLabel = lang === 'ar' ? '→ رجوع للنظام' : '← Back to The System'

  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.backBtn}>{backLabel}</Link>
        <LanguageButton />
      </div>

      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.titleLine} />
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <Link to="/" className={styles.footerBack}>{backLabel}</Link>
      </footer>
    </div>
  )
}
