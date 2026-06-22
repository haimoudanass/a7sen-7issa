import { forwardRef, memo } from 'react'

const Select = memo(forwardRef(function Select({ label, options = [], error, multiple = false, className = '', ...props }, ref) {
  return (
    <div className="w-full">
      {label && <label className="label">{label}</label>}
      <select
        ref={ref}
        multiple={multiple}
        className={`input-field appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 20 20%22%3E%3Cpath stroke=%22%235A5A5A%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%221.5%22 d=%22m6 8 4 4 4-4%22/%3E%3C/svg%3E')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 ${error ? '!border-red-400' : ''} ${className}`}
        {...props}
      >
        {!multiple && <option value="">Sélectionner...</option>}
        {options.map(({ value, label: optLabel }) => (
          <option key={value} value={value}>{optLabel}</option>
        ))}
      </select>
      {error && <p className="text-red-600 text-xs font-medium mt-1.5">{error}</p>}
    </div>
  )
}))

Select.displayName = 'Select'
export default Select
