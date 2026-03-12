import ReactMarkdown from 'react-markdown'
import type { ChatMessage } from '../../types/chat'
import styles from './Message.module.css'

interface MessageProps {
  message: ChatMessage
}

export function Message({ message }: MessageProps) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
    } catch {
      // Ignore clipboard errors in mock UI.
    }
  }

  return (
    <article className={`${styles.message} ${styles[message.variant]}`.trim()}>
      <header className={styles.header}>
        <span>{message.sender}</span>
        <time>{message.createdAt}</time>
      </header>
      <div className={styles.content}>
        <ReactMarkdown>{message.content}</ReactMarkdown>
      </div>
      <button type="button" className={styles.copy} onClick={handleCopy}>
        Копировать
      </button>
    </article>
  )
}
