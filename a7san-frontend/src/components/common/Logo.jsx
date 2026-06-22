import { memo } from 'react'
import { Link } from 'react-router-dom'
import logoImg from '../../assets/ahsen.jpeg'

const SIZES = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
}

const Logo = memo(function Logo({ size = 'md', link = true, className = '' }) {
  const height = SIZES[size] || SIZES.md

  const content = (
    <img
      src={logoImg}
      alt="A7san 7isa"
      className={`${height} w-auto object-contain rounded-lg ${className}`}
    />
  )

  if (link) {
    return <Link to="/" className="shrink-0 inline-flex">{content}</Link>
  }
  return content
})

export default Logo
