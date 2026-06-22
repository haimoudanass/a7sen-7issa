import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFavorites, removeFavorite } from '../services/documentService'
import DocumentCard from '../components/documents/DocumentCard'
import PageHeader from '../components/common/PageHeader'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import Button from '../components/common/Button'
import { toast } from 'react-hot-toast'
import { FiHeart } from 'react-icons/fi'

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getFavorites()
      .then(data => setFavorites(Array.isArray(data) ? data : data.results || []))
      .catch(() => toast.error('Erreur de chargement'))
      .finally(() => setLoading(false))
  }, [])

  const handleRemove = async (favoriteId) => {
    try {
      await removeFavorite(favoriteId)
      setFavorites(favorites.filter(f => f.id !== favoriteId))
      toast.success('Retiré des favoris')
    } catch {
      toast.error('Erreur')
    }
  }

  if (loading) return <Spinner size="lg" className="mt-20" />

  return (
    <div>
      <PageHeader
        label="Collection personnelle"
        title="Mes favoris"
        description="Retrouvez ici tous les examens que vous avez sauvegardés."
      />
      {favorites.length === 0 ? (
        <EmptyState
          icon={FiHeart}
          title="Aucun favori pour l'instant"
          description="Ajoutez des examens à vos favoris depuis la bibliothèque."
          action={<Link to="/documents"><Button variant="primary">Explorer les examens</Button></Link>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {favorites.map((fav) => (
            <DocumentCard
              key={fav.id}
              document={fav.document_detail || fav.document}
              isFavorite
              onToggleFavorite={() => handleRemove(fav.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
