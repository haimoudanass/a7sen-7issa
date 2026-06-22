import { forwardRef, memo } from 'react'

const Input = memo(forwardRef(function Input({ label, error, type = 'text', className = '', ...props }, ref) {
  return (
    <div className="w-full">
      {label && <label className="label">{label}</label>}
      <input
        ref={ref}
        type={type}
        className={`input-field ${error ? '!border-red-400 focus:!ring-red-200 focus:!border-red-400' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-red-600 text-xs font-medium mt-1.5">{error}</p>}
    </div>
  )
}))

Input.displayName = 'Input'
export default Input
