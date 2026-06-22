import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import RoleBadge from '../common/RoleBadge'
import { FiBook, FiHeart, FiCpu, FiMapPin, FiArrowRight, FiUsers } from 'react-icons/fi'
import Card from '../common/Card'
import PageHeader from '../common/PageHeader'

const QUICK_LINKS = [
  { to: '/documents', icon: FiBook, label: 'Examens', desc: 'Parcourir la bibliothèque', color: 'brand' },
  { to: '/favorites', icon: FiHeart, label: 'Favoris', desc: 'Vos documents sauvegardés', color: 'gold' },
  { to: '/tutoring', icon: FiUsers, label: 'Soutien', desc: 'Trouver un professeur', color: 'gold' },
  { to: '/ai', icon: FiCpu, label: 'Assistant IA', desc: 'Posez vos questions', color: 'brand' },
  { to: '/libraries', icon: FiMapPin, label: 'Bibliothèques', desc: 'Trouver un lieu d\'étude', color: 'gold' },
]

export default function StudentDashboard() {
  const { user } = useAuth()

  return (
    <div>
      <PageHeader
        label="Espace étudiant"
        title={`Bonjour, ${user?.first_name || 'étudiant'}`}
        description="Accédez rapidement à vos outils de révision."
        action={<RoleBadge user={user} size="lg" />}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_LINKS.map(({ to, icon: Icon, label, desc, color }) => (
          <Link key={to} to={to} className="group">
            <Card accent={color === 'gold' ? 'gold' : 'brand'} className="h-full">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                color === 'gold' ? 'bg-gold-100 text-gold-700' : 'bg-brand-100 text-brand-700'
              }`}>
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-ink">{label}</h3>
              <p className="text-sm text-ink-muted mt-1">{desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-bold text-brand-700 group-hover:gap-2 transition-all">
                Accéder <FiArrowRight size={14} />
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
