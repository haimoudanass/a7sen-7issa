import api from './api'

export const getTutoringOffers = (params = '') => {
  const queryParams = params ? Object.fromEntries(new URLSearchParams(params)) : {}
  return api.get('/tutoring/offers/', { params: queryParams }).then(r => r.data)
}

export const getProfessors = (params = '') => {
  const queryParams = params ? Object.fromEntries(new URLSearchParams(params)) : {}
  return api.get('/tutoring/professors/', { params: queryParams }).then(r => r.data)
}

export const getMyOffers = () =>
  api.get('/tutoring/my-offers/').then(r => r.data)

export const createOffer = (data) =>
  api.post('/tutoring/my-offers/', data).then(r => r.data)

export const updateOffer = (id, data) =>
  api.patch(`/tutoring/my-offers/${id}/`, data).then(r => r.data)

export const deleteOffer = (id) =>
  api.delete(`/tutoring/my-offers/${id}/`)

export const updateProfessorProfile = (data) =>
  api.patch('/tutoring/my-profile/', data).then(r => r.data)

export const registerProfessor = (data) =>
  api.post('/auth/register/professor/', data).then(r => r.data)
