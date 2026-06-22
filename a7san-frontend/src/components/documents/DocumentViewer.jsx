import { useState, useEffect } from 'react'
import Spinner from '../common/Spinner'
import { toast } from 'react-hot-toast'

export default function DocumentViewer({ documentId }) {
  const [loading, setLoading] = useState(true)
  const [pdfUrl, setPdfUrl] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchPdf = async () => {
      try {
        const token = localStorage.getItem('access_token')
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
        const url = `${baseUrl}/documents/${documentId}/view/`

        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }

        const blob = await response.blob()
        const objectUrl = URL.createObjectURL(blob)
        setPdfUrl(objectUrl)
        setLoading(false)
      } catch (err) {
        console.error('Erreur chargement PDF:', err)
        setError(true)
        setLoading(false)
        toast.error('Impossible de charger le PDF')
      }
    }

    fetchPdf()

    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl)
      }
    }
  }, [documentId])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[80vh] bg-gray-50">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] bg-gray-50 text-center">
        <p className="text-red-500 text-lg mb-2">❌ Impossible de charger le PDF</p>
        <p className="text-gray-600">Vérifiez que le backend est lancé et que vous êtes connecté.</p>
      </div>
    )
  }

  return (
    <div className="relative w-full h-[80vh]">
      <iframe
        src={pdfUrl}
        className="w-full h-full rounded-lg border-0"
        title="Visionneuse PDF"
      />
    </div>
  )
}