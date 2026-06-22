import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { isProfessor, getHomePath } from '../constants/roles'
import RoleBadge from '../components/common/RoleBadge'
import { FiBook, FiCpu, FiMapPin, FiArrowRight, FiClock, FiCheckCircle, FiTrendingUp, FiUsers } from 'react-icons/fi'
import Card from '../components/common/Card'
import { useState, useEffect, memo } from 'react'

const FILIERES = [
  'Sciences Math', 'Sciences Exp.', 'Sciences Éco', 'Lettres', 'Technique',
  'SVT BIOF', 'Sciences Agro', 'Arts Appliqués', 'Originale',
]

const STEPS = [
  { num: '01', title: 'Choisissez votre filière', desc: 'Sélectionnez votre branche et accédez aux examens qui vous concernent.' },
  { num: '02', title: 'Trouvez vos examens', desc: 'Filtrez par matière, année et type — national ou rattrapage.' },
  { num: '03', title: 'Révisez efficacement', desc: 'Consultez, téléchargez et sauvegardez vos documents favoris.' },
]

const StatBlock = memo(function StatBlock({ value, label, color }) {
  const colors = {
    brand: 'bg-brand-600 text-white',
    gold: 'bg-gold-500 text-white',
    teal: 'bg-brand-100 text-brand-800',
    warm: 'bg-gold-100 text-gold-800',
  }
  return (
    <div className={`rounded-2xl p-5 text-center ${colors[color]}`}>
      <p className="text-3xl md:text-4xl font-extrabold tracking-tight">{value}</p>
      <p className="text-sm font-semibold mt-1 opacity-90">{label}</p>
    </div>
  )
})

const FeatureCard = memo(function FeatureCard({ icon: Icon, title, desc, to, cta, accent }) {
  return (
    <Card accent={accent} className="flex flex-col h-full group">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
        accent === 'gold' ? 'bg-gold-100 text-gold-700' : 'bg-brand-100 text-brand-700'
      }`}>
        <Icon size={22} />
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="text-ink-muted text-sm mt-2 leading-relaxed flex-1">{desc}</p>
      <Link
        to={to}
        className="inline-flex items-center gap-1.5 mt-5 text-sm font-bold text-brand-700 group-hover:gap-2.5 transition-all"
      >
        {cta} <FiArrowRight size={16} />
      </Link>
    </Card>
  )
})

export default function HomePage() {
  const { user } = useAuth()
  const [recentDocuments, setRecentDocuments] = useState([])
  const professor = isProfessor(user)

  useEffect(() => {
    const stored = localStorage.getItem('recentDocuments')
    if (stored) {
      try { setRecentDocuments(JSON.parse(stored)) } catch { /* ignore */ }
    }
  }, [])

  return (
    <div className="space-y-20 md:space-y-28">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-brand-800 text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-0 right-0 w-72 h-72 bg-gold-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-400/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-10 p-8 md:p-12 lg:p-14">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-semibold text-brand-100 mb-6">
              <FiTrendingUp size={14} className="text-gold-400" />
              {professor ? 'Espace professeur' : 'Plateforme éducative marocaine'}
            </span>
            {user && (
              <div className="mb-4">
                <RoleBadge user={user} size="lg" />
              </div>
            )}
            <h1 className="!text-4xl md:!text-5xl lg:!text-[3.25rem] !text-white !leading-[1.1] font-extrabold">
              {user
                ? professor
                  ? <>Bonjour Prof <span className="text-gold-400">{user.first_name || 'enseignant'}</span></>
                  : <>Bonjour, <span className="text-gold-400">{user.first_name || 'étudiant'}</span></>
                : <>Révisez mieux avec <span className="text-gold-400">A7san 7isa</span></>
              }
            </h1>
            <p className="mt-5 text-lg text-brand-100 leading-relaxed max-w-lg">
              {user
                ? professor
                  ? 'Publiez vos offres de soutien, gérez vos cours et accompagnez les élèves dans leur préparation au bac.'
                  : 'Retrouvez vos examens, vos favoris et préparez le bac avec tous les outils en un seul endroit.'
                : 'Plus de 1 000 examens nationaux et de rattrapage, classés par filière, matière et année scolaire.'}
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {!user ? (
                <>
                  <Link to="/register" className="btn-secondary !px-6 !py-3">Compte étudiant</Link>
                  <Link to="/register/professor" className="inline-flex items-center gap-2 border-2 border-gold-400/60 text-gold-300 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-gold-500/20 transition-colors">
                    Compte professeur
                  </Link>
                  <Link to="/login" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors">
                    Se connecter
                  </Link>
                </>
              ) : professor ? (
                <>
                  <Link to="/professor" className="btn-secondary !px-6 !py-3">Mon espace prof</Link>
                  <Link to="/tutoring" className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors">
                    Voir les offres
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/documents" className="btn-secondary !px-6 !py-3">Voir les examens</Link>
                  <Link to={getHomePath(user)} className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-white/10 transition-colors">
                    Mon espace
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-3 content-center animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <StatBlock value="1 081" label="Examens PDF" color="gold" />
            <StatBlock value="9" label="Filières" color="teal" />
            <StatBlock value="12" label="Années" color="warm" />
            <StatBlock value="100+" label="Élèves actifs" color="brand" />
          </div>
        </div>
      </section>

      {/* Filières */}
      <section>
        <p className="section-label">Couverture nationale</p>
        <h2 className="mb-6">Toutes les filières du bac marocain</h2>
        <div className="flex flex-wrap gap-2">
          {FILIERES.map((f) => (
            <span key={f} className="badge-neutral !px-3.5 !py-1.5 !text-sm font-medium">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Derniers consultés */}
      {user && !professor && recentDocuments.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-6">
            <FiClock className="text-brand-600" size={22} />
            <h2 className="!text-2xl">Reprise rapide</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentDocuments.slice(0, 6).map((doc) => (
              <Link key={doc.id} to="/documents" className="card !p-4 hover:border-brand-300 group">
                <p className="font-semibold text-ink group-hover:text-brand-700 transition-colors line-clamp-1">{doc.title}</p>
                <p className="text-sm text-ink-muted mt-1">{doc.subject_name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Fonctionnalités */}
      <section>
        <p className="section-label">Fonctionnalités</p>
        <h2 className="mb-8">Tout ce dont vous avez besoin pour réussir</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={FiBook}
            title="Banque d'examens"
            desc="Accédez à plus de 1 000 examens nationaux et de rattrapage, triés et téléchargeables."
            to="/documents"
            cta="Explorer"
            accent="brand"
          />
          <FeatureCard
            icon={FiUsers}
            title="Soutien scolaire"
            desc="Professeurs A7san et profs freelance pour vous accompagner en maths, SVT, philo..."
            to="/tutoring"
            cta="Trouver un prof"
            accent="gold"
          />
          <FeatureCard
            icon={FiCpu}
            title="Assistant IA"
            desc="Posez vos questions de cours et obtenez des explications claires, adaptées à votre niveau."
            to="/ai"
            cta="Essayer"
            accent="brand"
          />
          <FeatureCard
            icon={FiMapPin}
            title="Bibliothèques"
            desc="Localisez les bibliothèques publiques près de chez vous pour étudier au calme."
            to="/libraries"
            cta="Voir la carte"
            accent="gold"
          />
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="bg-surface-card border border-line rounded-3xl p-8 md:p-12">
        <p className="section-label">Simple et efficace</p>
        <h2 className="mb-10">Comment ça marche ?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div key={step.num} className="relative">
              <span className="text-5xl font-extrabold text-brand-100 leading-none">{step.num}</span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="text-ink-muted text-sm mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats mobile */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:hidden">
        <StatBlock value="1 081" label="Examens" color="brand" />
        <StatBlock value="9" label="Filières" color="gold" />
        <StatBlock value="12" label="Années" color="teal" />
        <StatBlock value="100+" label="Élèves" color="warm" />
      </section>

      {/* CTA */}
      {!user && (
        <section className="rounded-3xl bg-gold-500 p-8 md:p-12 text-center">
          <FiCheckCircle className="mx-auto text-brand-900 mb-4" size={36} />
          <h2 className="!text-2xl md:!text-3xl text-brand-900">Prêt à commencer vos révisions ?</h2>
          <p className="text-brand-800 mt-3 max-w-md mx-auto">Inscrivez-vous gratuitement et accédez à toute la bibliothèque d'examens.</p>
          <Link to="/register" className="inline-flex mt-6 bg-brand-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-brand-900 transition-colors">
            Créer mon compte
          </Link>
        </section>
      )}
    </div>
  )
}
