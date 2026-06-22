import { useState, useCallback, memo } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { isProfessor } from '../../constants/roles'
import Logo from '../common/Logo'
import RoleBadge from '../common/RoleBadge'
import {
  FiLogOut, FiUser, FiBook, FiHeart, FiCpu, FiMapPin, FiHome, FiMenu, FiX, FiUsers, FiLayout,
} from 'react-icons/fi'

const STUDENT_NAV = [
  { to: '/', label: 'Accueil', icon: FiHome, exact: true },
  { to: '/dashboard', label: 'Mon espace', icon: FiLayout },
  { to: '/documents', label: 'Examens', icon: FiBook },
  { to: '/favorites', label: 'Favoris', icon: FiHeart },
  { to: '/tutoring', label: 'Soutien', icon: FiUsers },
  { to: '/ai', label: 'Assistant', icon: FiCpu },
  { to: '/libraries', label: 'Bibliothèques', icon: FiMapPin },
]

const PROFESSOR_NAV = [
  { to: '/', label: 'Accueil', icon: FiHome, exact: true },
  { to: '/professor', label: 'Espace prof', icon: FiUser },
  { to: '/tutoring', label: 'Offres', icon: FiUsers },
  { to: '/ai', label: 'Assistant', icon: FiCpu },
  { to: '/libraries', label: 'Bibliothèques', icon: FiMapPin },
]

const NavLink = memo(function NavLink({ to, label, icon: Icon, exact, onClick, highlight }) {
  const location = useLocation()
  const active = exact ? location.pathname === to : location.pathname.startsWith(to)

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
        active
          ? highlight
            ? 'bg-gold-100 text-gold-800'
            : 'bg-brand-50 text-brand-700'
          : 'text-ink-muted hover:text-brand-700 hover:bg-brand-50/60'
      }`}
    >
      <Icon size={17} strokeWidth={active ? 2.5 : 2} />
      {label}
    </Link>
  )
})

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const professor = isProfessor(user)
  const navLinks = professor ? PROFESSOR_NAV : STUDENT_NAV

  const handleLogout = useCallback(() => {
    logout()
    navigate('/login')
    setMobileOpen(false)
  }, [logout, navigate])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b shadow-nav ${
      professor ? 'bg-gold-50/90 border-gold-200' : 'bg-surface-card/90 border-line'
    }`}>
      <div className="page-shell">
        <div className="flex justify-between items-center h-16 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Logo />
            {user && <RoleBadge user={user} />}
          </div>

          {user && (
            <nav className="hidden xl:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <NavLink key={link.to} {...link} highlight={professor} />
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="hidden sm:flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-brand-50 transition-colors"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="" className="w-8 h-8 rounded-lg object-cover ring-2 ring-brand-100" />
                  ) : (
                    <div className={`w-8 h-8 rounded-lg text-white flex items-center justify-center text-sm font-bold ${
                      professor ? 'bg-gold-600' : 'bg-brand-600'
                    }`}>
                      {user.first_name?.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className="text-sm font-semibold text-ink max-w-[100px] truncate hidden md:inline">
                    {user.first_name || user.email}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="hidden sm:flex btn-ghost text-ink-muted hover:!text-red-600 hover:!bg-red-50"
                  title="Déconnexion"
                >
                  <FiLogOut size={18} />
                </button>
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="xl:hidden p-2 rounded-xl text-ink-muted hover:bg-brand-50"
                  aria-label="Menu"
                >
                  {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost hidden sm:inline-flex">Connexion</Link>
                <Link to="/register" className="btn-primary text-sm">S'inscrire</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {user && mobileOpen && (
        <nav className="xl:hidden border-t border-line bg-surface-card px-4 py-3 space-y-1 animate-fade-in">
          {navLinks.map((link) => (
            <NavLink key={link.to} {...link} onClick={closeMobile} highlight={professor} />
          ))}
          <Link to="/profile" onClick={closeMobile} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-ink-muted hover:bg-brand-50 sm:hidden">
            <FiUser size={17} /> Mon profil
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 sm:hidden">
            <FiLogOut size={17} /> Déconnexion
          </button>
        </nav>
      )}
    </header>
  )
}
