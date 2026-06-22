export const libraries = [
  {
    id: 1,
    name: 'Bibliothèque EMSI Roudani',
    address: '380 Bd Brahim Roudani, Casablanca 20100',
    city: 'Casablanca',
    lat: 33.5721,
    lng: -7.6318,
    hours: 'Lun–Ven 8h30–20h · Sam 9h–17h',
    featured: true,
  },
  {
    id: 2,
    name: 'Bibliothèque Nationale du Maroc',
    address: 'Avenue Ibn Sina, Rabat',
    city: 'Rabat',
    lat: 34.0209,
    lng: -6.8416,
    hours: 'Lun–Ven 9h–18h',
  },
  {
    id: 3,
    name: 'Bibliothèque Faculté des Sciences',
    address: 'Bd Moulay Youssef, Casablanca',
    city: 'Casablanca',
    lat: 33.5731,
    lng: -7.5898,
    hours: 'Lun–Sam 8h–19h',
  },
  {
    id: 4,
    name: 'Bibliothèque Municipale',
    address: 'Rue de la Liberté, Tanger',
    city: 'Tanger',
    lat: 35.7595,
    lng: -5.8339,
    hours: 'Lun–Ven 9h–17h',
  },
]

// Rétrocompatibilité
export const mockLibraries = libraries

export const mockAIResponse = (question) => {
  return `Réponse simulée à votre question : "${question}". Connectez Gemini pour une vraie réponse.`
}
