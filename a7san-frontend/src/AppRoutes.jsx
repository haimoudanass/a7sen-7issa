import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { isProfessor } from './constants/roles'
import Layout from './components/layout/Layout'
import Spinner from './components/common/Spinner'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DocumentsPage from './pages/DocumentsPage'
import FavoritesPage from './pages/FavoritesPage'
import AIPage from './pages/AIPage'
import LibrariesPage from './pages/LibrariesPage'
import ProfilePage from './pages/ProfilePage'
import DashboardPage from './pages/DashboardPage'
import TutoringPage from './pages/TutoringPage'
import ProfessorDashboardPage from './pages/ProfessorDashboardPage'
import RegisterProfessorPage from './pages/RegisterProfessorPage'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-surface gap-4">
        <Spinner size="lg" />
        <p className="text-sm font-semibold text-ink-muted">Chargement...</p>
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  return children
}

function StudentOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-surface gap-4">
        <Spinner size="lg" />
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  if (isProfessor(user)) return <Navigate to="/professor" replace />
  return children
}

function ProfessorOnlyRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-surface gap-4">
        <Spinner size="lg" />
      </div>
    )
  }
  if (!user) return <Navigate to="/login" replace />
  if (!isProfessor(user)) return <Navigate to="/dashboard" replace />
  return children
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/register/professor" element={<RegisterProfessorPage />} />

      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/tutoring" element={<ProtectedRoute><TutoringPage /></ProtectedRoute>} />
        <Route path="/professor" element={<ProfessorOnlyRoute><ProfessorDashboardPage /></ProfessorOnlyRoute>} />
        <Route path="/documents" element={<StudentOnlyRoute><DocumentsPage /></StudentOnlyRoute>} />
        <Route path="/favorites" element={<StudentOnlyRoute><FavoritesPage /></StudentOnlyRoute>} />
        <Route path="/ai" element={<ProtectedRoute><AIPage /></ProtectedRoute>} />
        <Route path="/libraries" element={<ProtectedRoute><LibrariesPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
