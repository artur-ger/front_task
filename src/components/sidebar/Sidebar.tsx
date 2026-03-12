import { useMemo, useState } from 'react'
import { Button } from '../ui/Button'
import type { Chat } from '../../types/chat'
import { SearchInput } from './SearchInput'
import { ChatList } from './ChatList'
import styles from './Sidebar.module.css'

interface SidebarProps {
  chats: Chat[]
  activeChatId: string
  onSelectChat: (id: string) => void
}

export function Sidebar({ chats, activeChatId, onSelectChat }: SidebarProps) {
  const [query, setQuery] = useState('')

  const filteredChats = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) {
      return chats
    }

    return chats.filter((chat) => chat.title.toLowerCase().includes(normalized))
  }, [chats, query])

  return (
    <aside className={styles.sidebar}>
      <Button variant="primary" startIcon={<span aria-hidden="true">＋</span>}>
        Новый чат
      </Button>
      <SearchInput value={query} onChange={setQuery} />
      <ChatList chats={filteredChats} activeChatId={activeChatId} onSelectChat={onSelectChat} />
    </aside>
  )
}
