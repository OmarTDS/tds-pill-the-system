import { Link } from 'react-router-dom'
import styles from './PageCard.module.css'

export default function PageCard({ icon, title, subtitle, to }) {
  return (
    <Link className={styles.card} to={to}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <div className={styles.body}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <span className={styles.chevron}>›</span>
    </Link>
  )
}
