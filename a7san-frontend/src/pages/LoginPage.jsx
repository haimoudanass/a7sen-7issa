import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import LoginForm from '../components/auth/LoginForm'
import Logo from '../components/common/Logo'
import { getHomePath } from '../constants/roles'
import { FiBook, FiShield } from 'react-icons/fi'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (data) => {
    const result = await login(data.email, data.password)
    navigate(getHomePath(result.user))
  }

  return (
    <div className="min-h-screen flex">
      <div className="auth-panel">
        <div className="relative z-10">
          <Logo link={false} size="lg" />
          <h1 className="mt-10 text-3xl font-extrabold leading-tight">
            Vos examens,<br />organisés et accessibles.
          </h1>
          <p className="mt-4 text-brand-200 leading-relaxed max-w-sm">
            Connectez-vous en tant qu'étudiant ou professeur — chaque compte a son espace dédié.
          </p>
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiBook size={18} className="text-gold-400 shrink-0" />
            <span>Étudiant : examens, favoris, révision</span>
          </div>
          <div className="flex items-center gap-3 text-brand-100 text-sm">
            <FiShield size={18} className="text-gold-400 shrink-0" />
            <span>Professeur : publier des offres de soutien</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-surface">
        <div className="w-full max-w-md animate-fade-up">
          <div className="lg:hidden mb-8">
            <Logo size="md" />
          </div>
          <div className="card !shadow-card">
            <h2 className="text-2xl font-extrabold text-ink">Connexion</h2>
            <p className="text-ink-muted text-sm mt-1">Choisissez votre type de compte ci-dessous</p>
            <div className="mt-6">
              <LoginForm onSubmit={handleLogin} />
            </div>
            <p className="mt-6 text-center text-sm text-ink-muted">
              Pas encore de compte ?{' '}
              <Link to="/register" className="text-brand-700 font-bold hover:underline">Étudiant</Link>
              {' · '}
              <Link to="/register/professor" className="text-gold-700 font-bold hover:underline">Professeur</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
