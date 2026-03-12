import styles from './TypingIndicator.module.css'

interface TypingIndicatorProps {
  isVisible?: boolean
}

export function TypingIndicator({ isVisible = true }: TypingIndicatorProps) {
  if (!isVisible) {
    return null
  }

  return (
    <div className={styles.wrap} aria-label="Ассистент печатает">
      <span />
      <span />
      <span />
    </div>
  )
}
