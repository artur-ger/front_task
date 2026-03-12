import { useEffect, useRef, type KeyboardEvent } from 'react'
import { Button } from '../ui/Button'
import styles from './InputArea.module.css'

interface InputAreaProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
}

export function InputArea({ value, onChange, onSend }: InputAreaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) {
      return
    }

    textarea.style.height = 'auto'
    const lineHeight = 24
    const maxHeight = lineHeight * 5
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`
  }, [value])

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      if (value.trim()) {
        onSend()
      }
    }
  }

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.attach} aria-label="Прикрепить изображение">
        🖼
      </button>
      <textarea
        ref={textareaRef}
        rows={1}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Введите сообщение..."
      />
      <div className={styles.actions}>
        <Button variant="secondary" type="button">
          Стоп
        </Button>
        <Button variant="primary" type="button" onClick={onSend} disabled={!value.trim()}>
          Отправить
        </Button>
      </div>
    </div>
  )
}
