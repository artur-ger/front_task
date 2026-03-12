import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  startIcon?: ReactNode
}

export function Button({
  variant = 'primary',
  startIcon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={`${styles.button} ${styles[variant]} ${className}`.trim()} {...props}>
      {startIcon ? <span className={styles.icon}>{startIcon}</span> : null}
      <span>{children}</span>
    </button>
  )
}
