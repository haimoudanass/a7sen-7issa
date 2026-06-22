import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import RegisterForm from '../components/auth/RegisterForm'
import Logo from '../components/common/Logo'
import { FiUsers, FiAward } from 'react-icons/fi'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleRegister = async (data) => {
    await register(data)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex">
      <div className="auth-panel">
        <div className="relative z-10">
          <Logo link={false} size="lg" />
          <h1 className="mt-10 text-3xl font-extrabold leading-tight">
            Rejoignez des centaines d'élèves marocains.
          </h1>
          <p className="mt-4 text-brand-200 leading-relaxed max-w-sm">
            Créez votre compte en quelques secondes et commencez à réviser avec les vrais examens du bac.
          </p>
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiUsers size={18} className="text-gold-400 shrink-0" />
            <span>Communauté d'élèves de toutes les filières</span>
          </div>
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiAward size={18} className="text-gold-400 shrink-0" />
            <span>Examens officiels, mis à jour chaque année</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-surface overflow-y-auto">
        <div className="w-full max-w-md animate-fade-up py-6">
          <div className="lg:hidden mb-8">
            <Logo size="md" />
          </div>
          <div className="card !shadow-card">
            <h2 className="text-2xl font-extrabold text-ink">Inscription</h2>
            <p className="text-ink-muted text-sm mt-1">Créez votre compte étudiant</p>
            <div className="mt-6">
              <RegisterForm onSubmit={handleRegister} />
            </div>
            <p className="mt-6 text-center text-sm text-ink-muted">
              Déjà inscrit ?{' '}
              <Link to="/login" className="text-brand-700 font-bold hover:underline">Connectez-vous</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
