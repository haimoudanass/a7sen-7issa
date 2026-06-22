import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getMyOffers, createOffer, deleteOffer } from '../services/tutoringService'
import api from '../services/api'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import RoleBadge from '../components/common/RoleBadge'
import { toast } from 'react-hot-toast'
import { FiPlus, FiTrash2, FiBook } from 'react-icons/fi'

export default function ProfessorDashboardPage() {
  const { user } = useAuth()
  const [offers, setOffers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [filieres, setFilieres] = useState([])
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  useEffect(() => {
    getMyOffers()
      .then(data => setOffers(Array.isArray(data) ? data : data.results || []))
      .catch(() => toast.error('Erreur de chargement'))
      .finally(() => setLoading(false))

    api.get('/academique/filieres/')
      .then(res => setFilieres(Array.isArray(res.data) ? res.data : res.data.results || []))
      .catch(() => {})
  }, [user])

  const onSubmit = async (data) => {
    try {
      const payload = {
        ...data,
        filiere: data.filiere || null,
        price_per_hour: data.price_per_hour ? parseFloat(data.price_per_hour) : null,
      }
      const created = await createOffer(payload)
      setOffers(prev => [created, ...prev])
      reset()
      setShowForm(false)
      toast.success('Offre publiée !')
    } catch {
      toast.error('Erreur lors de la publication')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteOffer(id)
      setOffers(prev => prev.filter(o => o.id !== id))
      toast.success('Offre supprimée')
    } catch {
      toast.error('Erreur')
    }
  }

  const typeLabel = user?.professor_type === 'platform' ? 'Professeur A7san' : 'Professeur freelance'

  return (
    <div>
      <PageHeader
        label="Espace professeur"
        title={`Bonjour, ${user?.first_name || 'Prof'}`}
        description={`${typeLabel} — Publiez vos offres de soutien pour les étudiants.`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <RoleBadge user={user} size="lg" />
            <Button onClick={() => setShowForm(!showForm)} variant="primary" className="!text-sm">
              <FiPlus size={16} /> Nouvelle offre
            </Button>
          </div>
        }
      />

      {showForm && (
        <Card className="mb-6 border-2 border-gold-200">
          <h3 className="font-bold text-ink mb-4">Publier une offre de soutien</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-4">
            <Input label="Titre" {...register('title', { required: true })} placeholder="Soutien Math Bac" className="sm:col-span-2" />
            <Input label="Matière" {...register('subject', { required: true })} placeholder="Mathématiques" />
            <Select
              label="Filière (optionnel)"
              options={filieres.map(f => ({ value: f.id, label: f.name }))}
              {...register('filiere')}
            />
            <Select
              label="Mode"
              options={[
                { value: 'both', label: 'En ligne & présentiel' },
                { value: 'online', label: 'En ligne' },
                { value: 'presentiel', label: 'Présentiel' },
              ]}
              {...register('mode')}
            />
            <Input label="Prix / heure (MAD)" type="number" {...register('price_per_hour')} placeholder="150" />
            <Input label="Ville" {...register('city')} placeholder="Casablanca" />
            <Input label="Horaires" {...register('schedule')} placeholder="Lun–Mer 17h–20h" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="label">Description</label>
              <textarea
                className="input-field min-h-[100px]"
                {...register('description', { required: true })}
                placeholder="Décrivez votre accompagnement..."
              />
            </div>
            <div className="sm:col-span-2 flex gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Publication...' : 'Publier'}
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Annuler</Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <Spinner size="lg" className="py-16" />
      ) : offers.length === 0 ? (
        <EmptyState
          icon={FiBook}
          title="Aucune offre publiée"
          description="Créez votre première offre de soutien pour que les étudiants vous trouvent."
          action={<Button onClick={() => setShowForm(true)} variant="primary">Créer une offre</Button>}
        />
      ) : (
        <div className="space-y-4">
          {offers.map((offer) => (
            <Card key={offer.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge-brand">{offer.subject}</span>
                  {!offer.is_active && <span className="badge-neutral">Inactive</span>}
                </div>
                <h3 className="font-bold text-ink">{offer.title}</h3>
                <p className="text-sm text-ink-muted mt-1 line-clamp-2">{offer.description}</p>
                <p className="text-xs text-ink-faint mt-2">
                  {offer.mode_display}
                  {offer.price_per_hour && ` · ${offer.price_per_hour} MAD/h`}
                  {offer.city && ` · ${offer.city}`}
                </p>
              </div>
              <button
                onClick={() => handleDelete(offer.id)}
                className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl self-start"
                title="Supprimer"
              >
                <FiTrash2 size={18} />
              </button>
            </Card>
          ))}
        </div>
      )}

      <p className="text-sm text-ink-muted mt-8 text-center">
        <Link to="/tutoring" className="text-brand-700 font-semibold hover:underline">Voir toutes les offres</Link>
      </p>
    </div>
  )
}
