import { useState, type ReactNode } from 'react'
import type { Chat } from '../../types/chat'
import { Sidebar } from '../sidebar/Sidebar'
import styles from './AppLayout.module.css'

interface AppLayoutProps {
  chats: Chat[]
  activeChatId: string
  onSelectChat: (id: string) => void
  children: ReactNode
}

export function AppLayout({ chats, activeChatId, onSelectChat, children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className={styles.layout}>
      <button
        className={styles.burger}
        type="button"
        aria-label="Открыть список чатов"
        onClick={() => setSidebarOpen(true)}
      >
        ☰
      </button>

      <div className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`.trim()}>
        <Sidebar chats={chats} activeChatId={activeChatId} onSelectChat={onSelectChat} />
      </div>

      {sidebarOpen ? (
        <button type="button" className={styles.backdrop} onClick={() => setSidebarOpen(false)} />
      ) : null}

      <main className={styles.main}>{children}</main>
    </div>
  )
}
