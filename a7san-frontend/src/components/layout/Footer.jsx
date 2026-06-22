import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import { FiBook, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-brand-900 text-white">
      <div className="page-shell py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Logo link={false} size="md" />
            <p className="mt-4 text-brand-200 text-sm leading-relaxed max-w-xs">
              La plateforme de référence pour les élèves marocains. Examens nationaux, rattrapage et outils de révision en un seul endroit.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-brand-100">
              <li><Link to="/documents" className="hover:text-white transition-colors">Examens</Link></li>
              <li><Link to="/tutoring" className="hover:text-white transition-colors">Soutien scolaire</Link></li>
              <li><Link to="/favorites" className="hover:text-white transition-colors">Mes favoris</Link></li>
              <li><Link to="/ai" className="hover:text-white transition-colors">Assistant IA</Link></li>
              <li><Link to="/libraries" className="hover:text-white transition-colors">Bibliothèques</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">Ressources</h4>
            <ul className="space-y-2.5 text-sm text-brand-100">
              <li className="flex items-center gap-2"><FiBook size={14} /> 1 000+ examens PDF</li>
              <li className="flex items-center gap-2"><FiMail size={14} /> Support étudiant</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-700 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-brand-300">
          <p>© {new Date().getFullYear()} A7san 7isa — Tous droits réservés</p>
          <p className="text-brand-400">Fait pour les élèves du Maroc</p>
        </div>
      </div>
    </footer>
  )
}
