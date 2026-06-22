import api from './api'

export async function getConversations() {
  const { data } = await api.get('/assistant/conversations/')
  return data
}

export async function getConversation(id) {
  const { data } = await api.get(`/assistant/conversations/${id}/`)
  return data
}

export async function createConversation(languageMode = 'fr') {
  const { data } = await api.post('/assistant/conversations/', { language_mode: languageMode })
  return data
}

export async function deleteConversation(id) {
  await api.delete(`/assistant/conversations/${id}/`)
}

export async function sendChatMessage(message, { conversationId, languageMode } = {}) {
  const { data } = await api.post('/assistant/chat/', {
    message,
    conversation_id: conversationId || null,
    language_mode: languageMode || 'fr',
  })
  return data
}
