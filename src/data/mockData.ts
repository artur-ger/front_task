import type { Chat, ChatMessage, ChatSettings } from '../types/chat'

export const mockChats: Chat[] = [
  { id: '1', title: 'Ревью кода фронтенд-модуля', lastMessageDate: '12 мар' },
  { id: '2', title: 'Подготовка к собеседованию React Senior', lastMessageDate: '11 мар' },
  { id: '3', title: 'Идеи для pet-проекта с AI', lastMessageDate: '10 мар' },
  { id: '4', title: 'План обучения TypeScript на 30 дней', lastMessageDate: '9 мар' },
  { id: '5', title: 'Конспект по архитектуре компонентов', lastMessageDate: '8 мар' },
]

export const mockMessages: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'Вы',
    variant: 'user',
    createdAt: '10:21',
    content: 'Сделай краткий план по **React** и *TypeScript* на неделю.',
  },
  {
    id: 'm2',
    sender: 'GigaChat',
    variant: 'assistant',
    createdAt: '10:21',
    content:
      'Конечно. Вот базовый план:\n\n- День 1: JSX и компоненты\n- День 2: Props и типизация\n- День 3: Состояние и события',
  },
  {
    id: 'm3',
    sender: 'Вы',
    variant: 'user',
    createdAt: '10:22',
    content: 'Добавь пример небольшого компонента с props.',
  },
  {
    id: 'm4',
    sender: 'GigaChat',
    variant: 'assistant',
    createdAt: '10:22',
    content:
      'Пример:\n\n```tsx\ntype BadgeProps = { label: string }\n\nexport function Badge({ label }: BadgeProps) {\n  return <span>{label}</span>\n}\n```',
  },
  {
    id: 'm5',
    sender: 'Вы',
    variant: 'user',
    createdAt: '10:23',
    content: 'Отлично, сохрани это как шпаргалку.',
  },
  {
    id: 'm6',
    sender: 'GigaChat',
    variant: 'assistant',
    createdAt: '10:23',
    content: 'Готово. Если нужно, могу расширить до полного roadmap с ресурсами.',
  },
]

export const defaultSettings: ChatSettings = {
  model: 'GigaChat',
  temperature: 0.7,
  topP: 0.9,
  maxTokens: 2048,
  systemPrompt: 'Ты полезный AI-ассистент. Отвечай структурированно и по делу.',
  theme: 'light',
}
