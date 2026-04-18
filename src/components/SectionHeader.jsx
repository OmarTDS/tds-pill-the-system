import styles from './SectionHeader.module.css'

export default function SectionHeader({ icon, title }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
