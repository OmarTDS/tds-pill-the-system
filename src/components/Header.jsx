import styles from './Header.module.css'
import LanguageButton from './LanguageButton'
import { useLanguage } from '../context/LanguageContext'

const content = {
  en: {
    badge: '💊 TDS Pill',
    title: <>The&nbsp;<em>System</em></>,
    quote: 'Your life is your responsibility. This system exists to help you rebuild it — methodically, honestly, and permanently.',
    sub: 'This is not a collection of motivational quotes. It is a structured operating system for becoming the best version of yourself — rooted in Islamic principles, backed by practical frameworks, and designed to be followed, not just read.',
  },
  ar: {
    badge: '💊 TDS بيل',
    title: <><em>النظام</em></>,
    quote: 'حياتك مسؤوليتك. النظام ده موجود عشان يساعدك تعيد بناءها — بطريقة منهجية، بصدق، وبشكل دايم.',
    sub: 'مش مجموعة اقتباسات تحفيزية. ده نظام تشغيل متكامل عشان تبقى أحسن نسخة من نفسك — مبني على أسس إسلامية، بأطر عملية، ومصمم إنك تطبقه مش بس تقراه.',
  },
}

export default function Header() {
  const { lang } = useLanguage()
  const t = content[lang]

  return (
    <header className={styles.header}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.topRow}>
        <div className={styles.badge}>
          <span className={styles.pill}>💊</span>
          {lang === 'ar' ? 'TDS بيل' : 'TDS Pill'}
        </div>
        <LanguageButton />
      </div>

      <h1 className={styles.title}>{t.title}</h1>

      <blockquote className={styles.heroQuote}>{t.quote}</blockquote>

      <p className={styles.sub}>{t.sub}</p>
    </header>
  )
}
