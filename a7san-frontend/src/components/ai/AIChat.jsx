import { useState, useCallback, useRef, useEffect } from 'react'
import { FiSend, FiCpu, FiPlus, FiTrash2, FiMessageSquare, FiGlobe } from 'react-icons/fi'
import Button from '../common/Button'
import Spinner from '../common/Spinner'
import {
  getConversations,
  getConversation,
  deleteConversation,
  sendChatMessage,
} from '../../services/aiService'
import { toast } from 'react-hot-toast'

const WELCOME = {
  fr: 'Bonjour ! Je suis l\'assistant A7san 7isa. Posez-moi vos questions de cours, de révision ou de préparation au bac.',
  darija: 'Salam ! Ana l\'assistant dyal A7san 7isa. Jwbni 3la ay sou2al f revision, cours wla l-bac — ana hna bach n3awnek.',
}

const SUGGESTIONS = {
  fr: [
    'Comment réviser efficacement ?',
    'Différence entre examen national et rattrapage ?',
    'Conseils pour gérer le stress avant l\'examen',
  ],
  darija: [
    'Kifach ndir revision mzyana?',
    'Chno l-far9 bin national w rattrapage?',
    'Chno nصائح قبل l-examen?',
  ],
}

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const now = new Date()
  const diff = now - d
  if (diff < 86400000) return "Aujourd'hui"
  if (diff < 172800000) return 'Hier'
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export default function AIChat() {
  const [languageMode, setLanguageMode] = useState('fr')
  const [conversations, setConversations] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [messages, setMessages] = useState([{ role: 'ai', content: WELCOME.fr }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingList, setLoadingList] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const scrollRef = useRef(null)

  const loadConversations = useCallback(async () => {
    try {
      const list = await getConversations()
      setConversations(list)
      return list
    } catch {
      toast.error('Impossible de charger l\'historique')
      return []
    } finally {
      setLoadingList(false)
    }
  }, [])

  useEffect(() => {
    loadConversations()
  }, [loadConversations])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  const startNewChat = useCallback(() => {
    setActiveId(null)
    setMessages([{ role: 'ai', content: WELCOME[languageMode] }])
    setSidebarOpen(false)
  }, [languageMode])

  const loadConversation = useCallback(async (id) => {
    setLoading(true)
    try {
      const conv = await getConversation(id)
      setActiveId(conv.id)
      setLanguageMode(conv.language_mode)
      setMessages(conv.messages.length > 0
        ? conv.messages.map(m => ({ role: m.role, content: m.content, id: m.id }))
        : [{ role: 'ai', content: WELCOME[conv.language_mode] }]
      )
      setSidebarOpen(false)
    } catch {
      toast.error('Conversation introuvable')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleDelete = useCallback(async (id, e) => {
    e.stopPropagation()
    try {
      await deleteConversation(id)
      setConversations(prev => prev.filter(c => c.id !== id))
      if (activeId === id) startNewChat()
      toast.success('Conversation supprimée')
    } catch {
      toast.error('Erreur de suppression')
    }
  }, [activeId, startNewChat])

  const toggleLanguage = useCallback((mode) => {
    setLanguageMode(mode)
    if (!activeId) {
      setMessages([{ role: 'ai', content: WELCOME[mode] }])
    }
  }, [activeId])

  const sendMessage = useCallback(async (text) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    setMessages(prev => [...prev, { role: 'user', content: trimmed }])
    setInput('')
    setLoading(true)

    try {
      const data = await sendChatMessage(trimmed, {
        conversationId: activeId,
        languageMode,
      })
      setActiveId(data.conversation_id)
      setMessages(prev => [...prev, { role: 'ai', content: data.reply }])
      setConversations(prev => {
        const updated = {
          id: data.conversation_id,
          title: data.title,
          language_mode: data.language_mode,
          updated_at: new Date().toISOString(),
          message_count: (prev.find(c => c.id === data.conversation_id)?.message_count || 0) + 2,
          last_message: data.reply.slice(0, 80),
        }
        const rest = prev.filter(c => c.id !== data.conversation_id)
        return [updated, ...rest]
      })
    } catch (error) {
      const raw = error.response?.data?.error || ''
      const isOverload = /sollicité|high demand|quota|indisponible/i.test(raw)
      toast.error(isOverload ? 'Service IA occupé — réessayez dans quelques secondes' : (raw || 'Erreur de connexion'))
      setMessages(prev => [...prev, {
        role: 'ai',
        content: languageMode === 'darija'
          ? 'Smah lia, l-khidma mzyafma daba. 3awed jرب بعد شوية د الثواني.'
          : 'Le service est très sollicité en ce moment. Attendez 10–20 secondes et réessayez — le système essaiera un autre modèle automatiquement.',
      }])
      // Remettre le message dans l'input pour réessayer facilement
      setInput(trimmed)
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setLoading(false)
    }
  }, [loading, activeId, languageMode])

  const showSuggestions = messages.length <= 1 && !loading

  return (
    <div className="flex gap-4 h-[min(640px,75vh)]">
      {/* Sidebar historique */}
      <aside className={`
        ${sidebarOpen ? 'fixed inset-0 z-40 flex' : 'hidden'}
        lg:relative lg:flex lg:w-64 lg:shrink-0
      `}>
        {sidebarOpen && (
          <div className="absolute inset-0 bg-ink/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}
        <div className="relative z-10 w-72 lg:w-full bg-surface-card border border-line rounded-2xl flex flex-col overflow-hidden shadow-card lg:shadow-none">
          <div className="p-4 border-b border-line">
            <Button onClick={startNewChat} variant="primary" className="w-full !py-2.5 !text-sm">
              <FiPlus size={16} /> Nouvelle conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {loadingList ? (
              <div className="py-8"><Spinner size="md" /></div>
            ) : conversations.length === 0 ? (
              <p className="text-xs text-ink-muted text-center py-6 px-3">Aucune conversation sauvegardée</p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`w-full p-3 rounded-xl transition-colors group flex items-start gap-2 cursor-pointer ${
                    activeId === conv.id ? 'bg-brand-50 border border-brand-200' : 'hover:bg-surface border border-transparent'
                  }`}
                  onClick={() => loadConversation(conv.id)}
                  onKeyDown={(e) => e.key === 'Enter' && loadConversation(conv.id)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink line-clamp-1">{conv.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                        conv.language_mode === 'darija' ? 'bg-gold-100 text-gold-700' : 'bg-brand-100 text-brand-700'
                      }`}>
                        {conv.language_mode === 'darija' ? 'Darija' : 'FR'}
                      </span>
                      <span className="text-[10px] text-ink-faint">{formatDate(conv.updated_at)}</span>
                    </div>
                    {conv.last_message && (
                      <p className="text-xs text-ink-muted mt-1 line-clamp-1">{conv.last_message}</p>
                    )}
                  </div>
                  <button
                    onClick={(e) => handleDelete(conv.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-ink-faint hover:text-red-500 transition-all shrink-0"
                    title="Supprimer"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </aside>

      {/* Zone chat */}
      <div className="card !p-0 overflow-hidden flex flex-col flex-1 min-w-0">
        <div className="px-4 sm:px-5 py-3 border-b border-line bg-brand-50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-brand-100 text-brand-700"
              aria-label="Historique"
            >
              <FiMessageSquare size={18} />
            </button>
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
              <FiCpu size={18} />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-ink text-sm truncate">Assistant A7san</p>
              <p className="text-xs text-brand-600 font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                Gemini · mémoire activée
              </p>
            </div>
          </div>

          {/* Toggle Darija / Français */}
          <div className="flex items-center gap-1 bg-surface-card border border-line rounded-xl p-1 shrink-0">
            <button
              onClick={() => toggleLanguage('fr')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                languageMode === 'fr' ? 'bg-brand-600 text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <FiGlobe size={12} /> FR
            </button>
            <button
              onClick={() => toggleLanguage('darija')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                languageMode === 'darija' ? 'bg-gold-500 text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Darija
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-surface">
          {messages.map((msg, idx) => (
            <div key={msg.id || idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-brand-600 text-white rounded-br-md'
                  : 'bg-surface-card border border-line text-ink rounded-bl-md'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-surface-card border border-line px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-2">
                <Spinner size="sm" />
                <span className="text-xs text-ink-muted">
                  {languageMode === 'darija' ? 'Kanفكر...' : 'Réflexion en cours...'}
                </span>
              </div>
            </div>
          )}
        </div>

        {showSuggestions && (
          <div className="px-4 sm:px-5 pb-2 flex flex-wrap gap-2">
            {SUGGESTIONS[languageMode].map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-line bg-surface-card text-ink-muted hover:border-brand-300 hover:text-brand-700 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="p-3 sm:p-4 border-t border-line bg-surface-card flex gap-2">
          <input
            type="text"
            className="input-field flex-1 !py-2.5"
            placeholder={languageMode === 'darija' ? 'Kteb sou2al dyalek hna...' : 'Posez votre question de cours ou de révision...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
            disabled={loading}
          />
          <Button onClick={() => sendMessage(input)} disabled={loading || !input.trim()} className="!px-4">
            <FiSend size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}
