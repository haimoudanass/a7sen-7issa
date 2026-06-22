import api from './api'

export const getDocuments = (params = '') =>
  api.get(`/documents/?${params}`).then(res => res.data)

export const getFavorites = () =>
  api.get('/documents/favorites/').then(res => res.data)

export const addFavorite = (docId) =>
  api.post('/documents/favorites/', { document: docId }).then(res => res.data)

export const removeFavorite = (favoriteId) =>
  api.delete(`/documents/favorites/${favoriteId}/`).then(res => res.data)

export const downloadDocument = (docId) =>
  api.get(`/documents/${docId}/download/`, { responseType: 'blob' })
    .then(res => {
      const url = window.URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `document_${docId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
    })

export const getDocumentViewUrl = (docId) => {
  const token = localStorage.getItem('access_token')
  const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
  return `${baseUrl}/documents/${docId}/view/?token=${token}`
}