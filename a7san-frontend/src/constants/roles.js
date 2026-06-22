export const DEMO_ACCOUNTS = {
  student: {
    email: 'student@a7san.ma',
    password: 'student1234',
    label: 'Étudiant',
    description: 'Accès examens, favoris et révision',
  },
  professor: {
    email: 'prof.math@a7san.ma',
    password: 'prof1234',
    label: 'Professeur',
    description: 'Publier et gérer des offres de soutien',
  },
}

export const DEMO_ACCOUNTS = {
  student: {
    email: 'student@a7san.ma',
    password: 'student1234',
    label: 'Étudiant',
    description: 'Accès examens, favoris et révision',
  },
  professor: {
    email: 'prof.math@a7san.ma',
    password: 'prof1234',
    label: 'Professeur',
    description: 'Publier et gérer des offres de soutien',
  },
}

export function isProfessor(user) {
  return user?.role === 'professor'
}

export function isStudent(user) {
  return user?.role === 'student'
}

export function getRoleLabel(user) {
  if (!user) return ''
  if (isProfessor(user)) {
    return user.professor_type === 'platform' ? 'Professeur A7san' : 'Professeur freelance'
  }
  return 'Étudiant'
}

export function getHomePath(user) {
  return isProfessor(user) ? '/professor' : '/dashboard'
}
