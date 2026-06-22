import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getTutoringOffers } from '../services/tutoringService'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/common/Card'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import { FiUsers, FiMapPin, FiClock, FiMonitor, FiAward, FiMail, FiPhone } from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'

const TABS = [
  { id: 'all', label: 'Tous' },
  { id: 'platform', label: 'Professeurs A7san' },
  { id: 'freelance', label: 'Freelance' },
]

const MODE_ICONS = { online: FiMonitor, presentiel: FiMapPin, both: FiUsers }

function OfferCard({ offer }) {
  const prof = offer.professor
  const user = prof?.user
  const isPlatform = prof?.professor_type === 'platform'
  const ModeIcon = MODE_ICONS[offer.mode] || FiUsers

  return (
    <Card className="flex flex-col h-full" accent={isPlatform ? 'brand' : 'gold'}>
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className={isPlatform ? 'badge-brand' : 'badge-gold'}>
          {isPlatform ? 'Prof A7san' : 'Freelance'}
          {prof?.is_verified && ' · Vérifié'}
        </span>
        {offer.price_per_hour && (
          <span className="text-sm font-bold text-brand-700">{offer.price_per_hour} MAD/h</span>
        )}
      </div>

      <h3 className="font-bold text-ink">{offer.title}</h3>
      <p className="text-sm text-ink-muted mt-2 line-clamp-3 flex-1">{offer.description}</p>

      <div className="mt-4 pt-4 border-t border-line space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-bold shrink-0">
            {user?.first_name?.charAt(0) || 'P'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink truncate">
              {user?.first_name} {user?.last_name}
            </p>
            <p className="text-xs text-ink-muted">{prof?.years_experience} ans d'expérience</p>
          </div>
        </div>

        <p className="text-xs text-ink-muted flex items-center gap-1.5">
          <FiAward size={12} /> {offer.subject}
          {offer.filiere_name && ` · ${offer.filiere_name}`}
        </p>
        <p className="text-xs text-ink-muted flex items-center gap-1.5">
          <ModeIcon size={12} /> {offer.mode_display}
        </p>
        <p className="text-xs text-ink-muted flex items-center gap-1.5">
          <FiMapPin size={12} /> {offer.city || prof?.city}
        </p>
        {offer.schedule && (
          <p className="text-xs text-ink-muted flex items-center gap-1.5">
            <FiClock size={12} /> {offer.schedule}
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          {user?.email && (
            <a href={`mailto:${user.email}`} className="btn-outline !py-1.5 !px-3 !text-xs">
              <FiMail size={12} /> Contacter
            </a>
          )}
          {user?.phone && (
            <a href={`tel:${user.phone}`} className="btn-ghost !py-1.5 !px-3 !text-xs">
              <FiPhone size={12} /> {user.phone}
            </a>
          )}
        </div>
      </div>
    </Card>
  )
}

export default function TutoringPage() {
  const { user } = useAuth()
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('all')
  const [subject, setSubject] = useState('')

  const fetchOffers = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (tab !== 'all') params.set('type', tab)
      if (subject) params.set('subject', subject)
      const data = await getTutoringOffers(params.toString())
      setOffers(Array.isArray(data) ? data : data.results || [])
    } catch {
      setOffers([])
    } finally {
      setLoading(false)
    }
  }, [tab, subject])

  useEffect(() => { fetchOffers() }, [fetchOffers])

  return (
    <div>
      <PageHeader
        label="Accompagnement"
        title="Soutien scolaire"
        description="Trouvez un professeur A7san ou un prof freelance pour vous accompagner dans vos révisions."
        action={user?.role === 'professor' ? (
          <Link to="/professor" className="btn-secondary !text-sm">Mon espace prof</Link>
        ) : (
          <Link to="/register/professor" className="btn-outline !text-sm">Devenir professeur</Link>
        )}
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex gap-1 bg-surface-card border border-line rounded-xl p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                tab === t.id ? 'bg-brand-600 text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Filtrer par matière..."
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input-field flex-1 max-w-xs"
        />
      </div>

      {loading ? (
        <div className="py-16"><Spinner size="lg" /></div>
      ) : offers.length === 0 ? (
        <EmptyState
          icon={FiUsers}
          title="Aucune offre trouvée"
          description="Essayez un autre filtre ou revenez plus tard."
          action={<Link to="/register/professor" className="btn-primary">Proposer du soutien</Link>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}
    </div>
  )
}
