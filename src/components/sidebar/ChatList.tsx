import type { Chat } from '../../types/chat'
import { ChatItem } from './ChatItem'
import styles from './ChatList.module.css'

interface ChatListProps {
  chats: Chat[]
  activeChatId: string
  onSelectChat: (id: string) => void
}

export function ChatList({ chats, activeChatId, onSelectChat }: ChatListProps) {
  return (
    <div className={styles.list}>
      {chats.map((chat) => (
        <ChatItem
          key={chat.id}
          chat={chat}
          isActive={chat.id === activeChatId}
          onClick={() => onSelectChat(chat.id)}
        />
      ))}
    </div>
  )
}
