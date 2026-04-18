import { useLanguage } from '../context/LanguageContext'
import styles from './LanguageButton.module.css'

export default function LanguageButton() {
  const { lang, toggle } = useLanguage()
  return (
    <button className={styles.btn} onClick={toggle} aria-label="Toggle language">
      <span className={styles.globe}>🌐</span>
      <span className={styles.label}>{lang === 'en' ? 'العربية' : 'English'}</span>
    </button>
  )
}
