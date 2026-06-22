import { useState, useEffect, useCallback, useRef } from 'react'
import { getDocuments, getFavorites, addFavorite, removeFavorite } from '../services/documentService'
import DocumentCard from '../components/documents/DocumentCard'
import DocumentFilters from '../components/documents/DocumentFilters'
import PageHeader from '../components/common/PageHeader'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import { toast } from 'react-hot-toast'
import { FiBook } from 'react-icons/fi'

export default function DocumentsPage() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [filters, setFilters] = useState({
    filiere: '',
    'subject__name': '',
    year: '',
    document_type: '',
    search: '',
  })

  const debounceTimeout = useRef(null)

  const fetchDocuments = useCallback(async (filterValues) => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.keys(filterValues).forEach(key => {
        if (filterValues[key]) params.append(key, filterValues[key])
      })
      const data = await getDocuments(params.toString())
      setDocuments(Array.isArray(data) ? data : data.results || [])
    } catch {
      toast.error('Erreur de chargement des examens')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current)
    const isSearchOnly = Object.keys(filters).every(key =>
      key === 'search' ? true : filters[key] === ''
    )
    debounceTimeout.current = setTimeout(() => fetchDocuments(filters), isSearchOnly ? 300 : 0)
    return () => { if (debounceTimeout.current) clearTimeout(debounceTimeout.current) }
  }, [filters, fetchDocuments])

  useEffect(() => {
    getFavorites()
      .then(data => setFavorites(Array.isArray(data) ? data : data.results || []))
      .catch(console.error)
  }, [])

  const handleFavoriteToggle = async (docId) => {
    const existing = favorites.find(f => f.document_detail?.id === docId)
    try {
      if (existing) {
        await removeFavorite(existing.id)
        setFavorites(favorites.filter(f => f.id !== existing.id))
        toast.success('Retiré des favoris')
      } else {
        const newFav = await addFavorite(docId)
        setFavorites([...favorites, newFav])
        toast.success('Ajouté aux favoris')
      }
    } catch {
      toast.error('Erreur lors de la mise à jour des favoris')
    }
  }

  return (
    <div>
      <PageHeader
        label="Bibliothèque"
        title="Examens"
        description="Parcourez les examens nationaux et de rattrapage, filtrés par filière, matière et année."
      />
      <DocumentFilters filters={filters} setFilters={setFilters} />

      <div className="relative min-h-[200px]">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/80 z-10 rounded-2xl">
            <Spinner size="lg" />
          </div>
        )}
        {documents.length === 0 && !loading ? (
          <EmptyState
            icon={FiBook}
            title="Aucun examen trouvé"
            description="Essayez de modifier vos filtres ou votre recherche."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {documents.map((doc) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                isFavorite={favorites.some(f => f.document_detail?.id === doc.id)}
                onToggleFavorite={() => handleFavoriteToggle(doc.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
