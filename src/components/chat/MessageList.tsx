import type { ChatMessage } from '../../types/chat'
import { Message } from './Message'
import styles from './MessageList.module.css'

interface MessageListProps {
  messages: ChatMessage[]
}

export function MessageList({ messages }: MessageListProps) {
  return (
    <section className={styles.list}>
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
    </section>
  )
}
