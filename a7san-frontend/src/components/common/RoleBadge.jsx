import { memo } from 'react'
import { getRoleLabel, isProfessor } from '../../constants/roles'

const RoleBadge = memo(function RoleBadge({ user, size = 'sm' }) {
  if (!user) return null

  const professor = isProfessor(user)
  const label = getRoleLabel(user)
  const sizeClass = size === 'lg' ? 'text-sm px-3 py-1' : 'text-xs px-2.5 py-0.5'

  return (
    <span
      className={`inline-flex items-center font-bold rounded-full ${sizeClass} ${
        professor
          ? 'bg-gold-100 text-gold-800 border border-gold-200'
          : 'bg-brand-100 text-brand-800 border border-brand-200'
      }`}
    >
      {label}
    </span>
  )
})

export default RoleBadge
