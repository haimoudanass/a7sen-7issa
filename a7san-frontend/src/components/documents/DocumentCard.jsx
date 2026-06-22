import { useState, memo, useCallback } from 'react'
import { FiEye, FiDownload, FiHeart, FiFileText } from 'react-icons/fi'
import Card from '../common/Card'
import Modal from '../common/Modal'
import DocumentViewer from './DocumentViewer'
import { downloadDocument } from '../../services/documentService'
import { toast } from 'react-hot-toast'

const DocumentCard = memo(function DocumentCard({ document, isFavorite, onToggleFavorite }) {
  const [viewerOpen, setViewerOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const handleDownload = useCallback(async () => {
    if (downloading) return
    setDownloading(true)
    try {
      await downloadDocument(document.id)
      toast.success('Téléchargement commencé')
    } catch {
      toast.error('Erreur de téléchargement')
    } finally {
      setDownloading(false)
    }
  }, [document.id, downloading])

  const typeLabel = document.document_type === 'national' ? 'National' : document.document_type === 'rattrapage' ? 'Rattrapage' : document.document_type

  return (
    <>
      <Card className="flex flex-col h-full !p-0 overflow-hidden group" hover>
        <div className="h-1.5 bg-brand-500 group-hover:bg-gold-500 transition-colors" />
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
              <FiFileText size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-ink text-sm leading-snug line-clamp-2">{document.title}</h3>
              <p className="text-xs text-ink-muted mt-1 font-medium">{document.subject_name}</p>
            </div>
          </div>

          <div className="flex gap-1.5 flex-wrap mt-auto">
            <span className="badge-brand">{typeLabel}</span>
            {document.subject_type && (
              <span className="badge-neutral">{document.subject_type}</span>
            )}
          </div>

          <p className="text-xs text-ink-faint mt-3 font-medium">
            {document.download_count ?? 0} téléchargement{(document.download_count ?? 0) !== 1 ? 's' : ''}
          </p>

          <div className="flex justify-between items-center mt-4 pt-4 border-t border-line">
            <div className="flex gap-1">
              <button
                onClick={() => setViewerOpen(true)}
                className="p-2.5 text-brand-700 bg-brand-50 hover:bg-brand-100 rounded-xl transition-colors"
                title="Voir le PDF"
              >
                <FiEye size={17} />
              </button>
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="p-2.5 text-gold-700 bg-gold-50 hover:bg-gold-100 rounded-xl transition-colors disabled:opacity-40"
                title="Télécharger"
              >
                <FiDownload size={17} />
              </button>
            </div>
            <button
              onClick={onToggleFavorite}
              className={`p-2.5 rounded-xl transition-colors ${
                isFavorite ? 'text-red-600 bg-red-50 hover:bg-red-100' : 'text-ink-faint hover:bg-surface hover:text-red-500'
              }`}
              title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <FiHeart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </Card>

      <Modal isOpen={viewerOpen} onClose={() => setViewerOpen(false)} title={document.title} size="full">
        <DocumentViewer documentId={document.id} document={document} />
      </Modal>
    </>
  )
})

export default DocumentCard
