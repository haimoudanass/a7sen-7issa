import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { isProfessor } from '../constants/roles'
import StudentDashboard from '../components/dashboard/StudentDashboard'

export default function DashboardPage() {
  const { user } = useAuth()
  if (isProfessor(user)) return <Navigate to="/professor" replace />
  return <StudentDashboard />
}
