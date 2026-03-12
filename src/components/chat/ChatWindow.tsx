import { useState } from 'react'
import type { ChatMessage } from '../../types/chat'
import { Button } from '../ui/Button'
import { EmptyState } from './EmptyState'
import { MessageList } from './MessageList'
import { TypingIndicator } from './TypingIndicator'
import { InputArea } from './InputArea'
import styles from './ChatWindow.module.css'

interface ChatWindowProps {
  title?: string
  messages: ChatMessage[]
  onOpenSettings: () => void
}

export function ChatWindow({ title, messages, onOpenSettings }: ChatWindowProps) {
  const [draft, setDraft] = useState('')

  const handleSend = () => {
    if (!draft.trim()) {
      return
    }

    setDraft('')
  }

  return (
    <section className={styles.window}>
      <header className={styles.header}>
        <h1>{title ?? 'Без названия'}</h1>
        <Button variant="secondary" onClick={onOpenSettings}>
          Настройки
        </Button>
      </header>

      <div className={styles.body}>
        {messages.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <MessageList messages={messages} />
            <div className={styles.typingRow}>
              <TypingIndicator isVisible />
            </div>
          </>
        )}
      </div>

      <InputArea value={draft} onChange={setDraft} onSend={handleSend} />
    </section>
  )
}
