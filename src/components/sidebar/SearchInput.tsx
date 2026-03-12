import styles from './SearchInput.module.css'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <label className={styles.wrapper}>
      <span className={styles.icon} aria-hidden="true">
        🔎
      </span>
      <input
        type="text"
        placeholder="Поиск по чатам"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
