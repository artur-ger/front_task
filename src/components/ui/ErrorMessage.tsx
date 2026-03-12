import styles from './ErrorMessage.module.css'

interface ErrorMessageProps {
  text: string
}

export function ErrorMessage({ text }: ErrorMessageProps) {
  return (
    <p className={styles.error} role="alert">
      <span aria-hidden="true">⚠</span>
      <span>{text}</span>
    </p>
  )
}
