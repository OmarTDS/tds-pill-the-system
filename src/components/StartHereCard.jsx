import styles from './StartHereCard.module.css'

export default function StartHereCard({ href, title }) {
  return (
    <a className={styles.card} href={href} target="_blank" rel="noopener noreferrer">
      <div className={styles.left}>
        <span className={styles.tag}>Begin Here</span>
        <span className={styles.title}>{title}</span>
      </div>
      <span className={styles.arrow}>→</span>
    </a>
  )
}
