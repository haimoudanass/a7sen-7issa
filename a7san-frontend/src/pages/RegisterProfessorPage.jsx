import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../hooks/useAuth'
import Logo from '../components/common/Logo'
import Card from '../components/common/Card'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import Button from '../components/common/Button'
import { toast } from 'react-hot-toast'
import { FiUsers, FiAward } from 'react-icons/fi'

export default function RegisterProfessorPage() {
  const { registerProfessor } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { professor_type: 'freelance', city: 'Casablanca' },
  })

  const onSubmit = async (data) => {
    try {
      await registerProfessor(data)
      toast.success('Compte professeur créé !')
      navigate('/professor')
    } catch (error) {
      const msg = error.response?.data?.error
        || Object.values(error.response?.data || {})[0]?.[0]
        || 'Erreur d\'inscription'
      toast.error(msg)
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="auth-panel">
        <div className="relative z-10">
          <Logo link={false} size="lg" />
          <h1 className="mt-10 text-3xl font-extrabold leading-tight">
            Devenez professeur<br />sur A7san 7isa
          </h1>
          <p className="mt-4 text-brand-200 leading-relaxed max-w-sm">
            Proposez du soutien aux élèves du bac — en tant que prof de la plateforme ou en freelance.
          </p>
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiUsers size={18} className="text-gold-400 shrink-0" />
            <span>Prof A7san : enseignants partenaires EMSI et établissements</span>
          </div>
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiAward size={18} className="text-gold-400 shrink-0" />
            <span>Freelance : publiez vos propres offres de cours</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-surface overflow-y-auto">
        <div className="w-full max-w-lg animate-fade-up py-6">
          <div className="lg:hidden mb-8"><Logo size="md" /></div>
          <Card>
            <h2 className="text-2xl font-extrabold text-ink">Inscription professeur</h2>
            <p className="text-ink-muted text-sm mt-1">Créez votre compte et publiez vos offres</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Prénom" {...register('first_name', { required: true })} error={errors.first_name?.message} />
                <Input label="Nom" {...register('last_name', { required: true })} error={errors.last_name?.message} />
              </div>
              <Input label="Email" type="email" {...register('email', { required: true })} error={errors.email?.message} />
              <Input label="Téléphone" {...register('phone')} />
              <Input label="Mot de passe" type="password" {...register('password', { required: true, minLength: 8 })} error={errors.password?.message} />
              <Input label="Confirmer" type="password" {...register('confirm_password', { required: true })} error={errors.confirm_password?.message} />

              <Select
                label="Type de professeur"
                options={[
                  { value: 'freelance', label: 'Professeur freelance' },
                  { value: 'platform', label: 'Professeur A7san (partenaire)' },
                ]}
                {...register('professor_type', { required: true })}
              />
              <Input label="Ville" {...register('city')} />
              <Input label="Matières enseignées" {...register('subjects_taught')} placeholder="Maths, Physique, SVT..." />
              <Input label="Années d'expérience" type="number" {...register('years_experience')} />

              <div>
                <label className="label">Présentation</label>
                <textarea className="input-field min-h-[80px]" {...register('bio')} placeholder="Votre parcours, votre approche pédagogique..." />
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Création...' : 'Créer mon compte professeur'}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-ink-muted">
              Déjà inscrit ? <Link to="/login" className="text-brand-700 font-bold hover:underline">Connexion</Link>
              {' · '}
              Étudiant ? <Link to="/register" className="text-brand-700 font-bold hover:underline">Inscription élève</Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
