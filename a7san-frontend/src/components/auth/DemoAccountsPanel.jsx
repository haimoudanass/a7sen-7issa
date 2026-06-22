import { memo } from 'react'
import { FiUser, FiBookOpen } from 'react-icons/fi'
import { DEMO_ACCOUNTS } from '../../constants/demoAccounts'

const DemoAccountCard = memo(function DemoAccountCard({ account, icon: Icon, accent, onSelect }) {
  const isGold = accent === 'gold'

  return (
    <button
      type="button"
      onClick={() => onSelect(account)}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all hover:shadow-md ${
        isGold
          ? 'border-gold-200 bg-gold-50 hover:border-gold-400'
          : 'border-brand-200 bg-brand-50 hover:border-brand-400'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
          isGold ? 'bg-gold-500 text-white' : 'bg-brand-600 text-white'
        }`}>
          <Icon size={18} />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-ink">{account.label}</p>
          <p className="text-xs text-ink-muted mt-0.5">{account.description}</p>
          <p className="text-xs font-mono text-ink-faint mt-2 truncate">{account.email}</p>
        </div>
      </div>
    </button>
  )
})

export default function DemoAccountsPanel({ onSelect }) {
  return (
    <div className="mt-6 pt-6 border-t border-line">
      <p className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3">
        Comptes démo — cliquez pour remplir
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        <DemoAccountCard
          account={DEMO_ACCOUNTS.student}
          icon={FiBookOpen}
          accent="brand"
          onSelect={onSelect}
        />
        <DemoAccountCard
          account={DEMO_ACCOUNTS.professor}
          icon={FiUser}
          accent="gold"
          onSelect={onSelect}
        />
      </div>
    </div>
  )
}
