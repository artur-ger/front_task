import { useEffect, useMemo, useState } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import { ChatWindow } from './components/chat/ChatWindow'
import { SettingsPanel } from './components/settings/SettingsPanel'
import { AuthForm } from './components/auth/AuthForm'
import { defaultSettings, mockChats, mockMessages } from './data/mockData'

function App() {
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [activeChatId, setActiveChatId] = useState(mockChats[0]?.id ?? '')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [settings, setSettings] = useState(defaultSettings)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme)
  }, [settings.theme])

  const activeChat = useMemo(
    () => mockChats.find((chat) => chat.id === activeChatId),
    [activeChatId],
  )

  if (!isAuthorized) {
    return <AuthForm onSubmit={() => setIsAuthorized(true)} />
  }

  return (
    <>
      <AppLayout chats={mockChats} activeChatId={activeChatId} onSelectChat={setActiveChatId}>
        <ChatWindow
          title={activeChat?.title}
          messages={mockMessages}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      </AppLayout>

      <SettingsPanel
        isOpen={isSettingsOpen}
        settings={settings}
        onChange={setSettings}
        onSave={() => setIsSettingsOpen(false)}
        onReset={() => setSettings(defaultSettings)}
        onClose={() => setIsSettingsOpen(false)}
      />
    </>
  )
}

export default App
