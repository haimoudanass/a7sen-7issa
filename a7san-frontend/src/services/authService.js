import api from './api'

export const login = (email, password) => api.post('/auth/login/', { email, password }).then(res => res.data)
export const register = (userData) => api.post('/auth/register/', userData).then(res => res.data)
export const getMe = () => api.get('/auth/me/').then(res => res.data)
export const updateProfile = (data) => api.patch('/auth/me/', data).then(res => res.data)