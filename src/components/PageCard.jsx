import styles from './PageCard.module.css'

export default function PageCard({ icon, title, subtitle, href }) {
  return (
    <a className={styles.card} href={href} target="_blank" rel="noopener noreferrer">
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <div className={styles.body}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <span className={styles.chevron}>›</span>
    </a>
  )
}
