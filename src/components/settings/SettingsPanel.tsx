import type { ChatSettings } from '../../types/chat'
import { Button } from '../ui/Button'
import { Slider } from '../ui/Slider'
import { Toggle } from '../ui/Toggle'
import styles from './SettingsPanel.module.css'

interface SettingsPanelProps {
  isOpen: boolean
  settings: ChatSettings
  onChange: (settings: ChatSettings) => void
  onSave: () => void
  onReset: () => void
  onClose: () => void
}

export function SettingsPanel({
  isOpen,
  settings,
  onChange,
  onSave,
  onReset,
  onClose,
}: SettingsPanelProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <section className={styles.panel} onClick={(event) => event.stopPropagation()}>
        <header className={styles.header}>
          <h2>Настройки</h2>
          <button type="button" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </header>

        <label className={styles.field}>
          <span>Модель</span>
          <select
            value={settings.model}
            onChange={(event) =>
              onChange({
                ...settings,
                model: event.target.value as ChatSettings['model'],
              })
            }
          >
            <option>GigaChat</option>
            <option>GigaChat-Plus</option>
            <option>GigaChat-Pro</option>
            <option>GigaChat-Max</option>
          </select>
        </label>

        <Slider
          label="Temperature"
          min={0}
          max={2}
          step={0.1}
          value={settings.temperature}
          onChange={(temperature) => onChange({ ...settings, temperature })}
        />

        <Slider
          label="Top-P"
          min={0}
          max={1}
          step={0.05}
          value={settings.topP}
          onChange={(topP) => onChange({ ...settings, topP })}
        />

        <label className={styles.field}>
          <span>Max Tokens</span>
          <input
            type="number"
            min={1}
            value={settings.maxTokens}
            onChange={(event) => onChange({ ...settings, maxTokens: Number(event.target.value) })}
          />
        </label>

        <label className={styles.field}>
          <span>System Prompt</span>
          <textarea
            rows={4}
            value={settings.systemPrompt}
            onChange={(event) => onChange({ ...settings, systemPrompt: event.target.value })}
          />
        </label>

        <Toggle
          label="Темная тема"
          checked={settings.theme === 'dark'}
          onChange={(checked) => onChange({ ...settings, theme: checked ? 'dark' : 'light' })}
        />

        <footer className={styles.footer}>
          <Button variant="secondary" onClick={onReset}>
            Сбросить
          </Button>
          <Button variant="primary" onClick={onSave}>
            Сохранить
          </Button>
        </footer>
      </section>
    </div>
  )
}
