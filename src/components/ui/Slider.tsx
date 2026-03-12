import styles from './Slider.module.css'

interface SliderProps {
  label: string
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}

export function Slider({ label, min, max, step, value, onChange }: SliderProps) {
  return (
    <label className={styles.wrapper}>
      <div className={styles.meta}>
        <span>{label}</span>
        <span>{value.toFixed(2)}</span>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}
