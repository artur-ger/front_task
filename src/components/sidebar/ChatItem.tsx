import type { Chat } from '../../types/chat'
import styles from './ChatItem.module.css'

interface ChatItemProps {
  chat: Chat
  isActive: boolean
  onClick: () => void
}

export function ChatItem({ chat, isActive, onClick }: ChatItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${styles.item} ${isActive ? styles.active : ''}`.trim()}
    >
      <span className={styles.title}>{chat.title}</span>
      <span className={styles.date}>{chat.lastMessageDate}</span>
      <span className={styles.actions}>
        <span title="Редактировать" aria-hidden="true">
          ✎
        </span>
        <span title="Удалить" aria-hidden="true">
          🗑
        </span>
      </span>
    </button>
  )
}
