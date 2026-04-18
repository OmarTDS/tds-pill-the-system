import { Link } from 'react-router-dom'
import styles from './PageLayout.module.css'

export default function PageLayout({ title, children }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.backBtn}>
          ← Back to The System
        </Link>
      </div>

      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <div className={styles.titleLine} />
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <Link to="/" className={styles.footerBack}>← Back to The System</Link>
      </footer>
    </div>
  )
}
