import type { ButtonHTMLAttributes } from 'react'

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> {
  pressed: boolean
}

/** Accessible on/off control with a 44px minimum touch target. */
export function ToggleButton({ pressed, className = '', children, ...rest }: Props) {
  return (
    <button type="button" aria-pressed={pressed} className={`nav-control ${className}`} {...rest}>
      {children}
    </button>
  )
}
