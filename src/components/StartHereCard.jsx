import { Link } from 'react-router-dom'
import styles from './StartHereCard.module.css'

export default function StartHereCard({ to, title }) {
  return (
    <Link className={styles.card} to={to}>
      <div className={styles.left}>
        <span className={styles.tag}>Begin Here</span>
        <span className={styles.title}>{title}</span>
      </div>
      <span className={styles.arrow}>→</span>
    </Link>
  )
}
