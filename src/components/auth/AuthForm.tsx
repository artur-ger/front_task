import { useState, type FormEvent } from 'react'
import type { ChatScope } from '../../types/chat'
import { Button } from '../ui/Button'
import { ErrorMessage } from '../ui/ErrorMessage'
import styles from './AuthForm.module.css'

interface AuthFormProps {
  onSubmit: (credentials: string, scope: ChatScope) => void
}

export function AuthForm({ onSubmit }: AuthFormProps) {
  const [credentials, setCredentials] = useState('')
  const [scope, setScope] = useState<ChatScope>('GIGACHAT_API_PERS')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!credentials.trim()) {
      setError('Введите credentials в формате Base64.')
      return
    }

    setError('')
    onSubmit(credentials, scope)
  }

  return (
    <main className={styles.screen}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1>Вход в GigaChat UI</h1>

        <label className={styles.field}>
          <span>Credentials</span>
          <input
            type="password"
            placeholder="Base64-строка"
            value={credentials}
            onChange={(event) => setCredentials(event.target.value)}
          />
        </label>

        <fieldset className={styles.scope}>
          <legend>Scope</legend>
          {(['GIGACHAT_API_PERS', 'GIGACHAT_API_B2B', 'GIGACHAT_API_CORP'] as const).map((item) => (
            <label key={item}>
              <input
                type="radio"
                name="scope"
                checked={scope === item}
                onChange={() => setScope(item)}
              />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>

        <Button type="submit">Войти</Button>
        {error ? <ErrorMessage text={error} /> : null}
      </form>
    </main>
  )
}
