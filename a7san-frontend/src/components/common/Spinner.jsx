import { memo } from 'react'

const Spinner = memo(function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-8 h-8 border-[3px]', lg: 'w-11 h-11 border-[3px]' }
  return (
    <div className={`flex justify-center items-center ${className}`} role="status" aria-label="Chargement">
      <div
        className={`${sizes[size] || sizes.md} border-brand-100 border-t-brand-600 rounded-full animate-spin`}
      />
    </div>
  )
})

export default Spinner
