import { forwardRef, memo } from 'react'

const Button = memo(forwardRef(function Button({ children, variant = 'primary', className = '', ...props }, ref) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  }
  return (
    <button
      ref={ref}
      className={`${variants[variant] || variants.primary} disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}))

Button.displayName = 'Button'
export default Button
