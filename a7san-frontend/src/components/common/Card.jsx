import { memo } from 'react'

const Card = memo(function Card({ children, className = '', hover = true, accent }) {
  const accentStyles = {
    brand: 'border-l-4 border-l-brand-500',
    gold: 'border-l-4 border-l-gold-500',
    none: '',
  }

  return (
    <div
      className={`card ${hover ? '' : '!shadow-card hover:!shadow-card'} ${accentStyles[accent] || ''} ${className}`}
    >
      {children}
    </div>
  )
})

export default Card
