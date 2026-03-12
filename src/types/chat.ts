export type ChatScope = 'GIGACHAT_API_PERS' | 'GIGACHAT_API_B2B' | 'GIGACHAT_API_CORP'

export interface Chat {
  id: string
  title: string
  lastMessageDate: string
}

export type MessageVariant = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  sender: string
  content: string
  variant: MessageVariant
  createdAt: string
}

export type ThemeMode = 'light' | 'dark'

export interface ChatSettings {
  model: 'GigaChat' | 'GigaChat-Plus' | 'GigaChat-Pro' | 'GigaChat-Max'
  temperature: number
  topP: number
  maxTokens: number
  systemPrompt: string
  theme: ThemeMode
}
