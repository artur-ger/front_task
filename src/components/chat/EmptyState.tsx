import styles from './EmptyState.module.css'

export function EmptyState() {
  return (
    <section className={styles.empty}>
      <div className={styles.icon} aria-hidden="true">
        ✨
      </div>
      <h2>Начните новый диалог</h2>
      <p>Выберите существующий чат или создайте новый в боковой панели.</p>
    </section>
  )
}
