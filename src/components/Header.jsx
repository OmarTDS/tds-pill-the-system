import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.badge}>
        <span className={styles.pill}>💊</span>
        TDS Pill
      </div>

      <h1 className={styles.title}>
        The&nbsp;<em>System</em>
      </h1>

      <blockquote className={styles.heroQuote}>
        Your life is your responsibility. This system exists to help you rebuild it —
        methodically, honestly, and permanently.
      </blockquote>

      <p className={styles.sub}>
        This is not a collection of motivational quotes. It is a structured operating system
        for becoming the best version of yourself — rooted in Islamic principles, backed by
        practical frameworks, and designed to be followed, not just read.
      </p>
    </header>
  )
}
