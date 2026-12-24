import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/auth'

export default function RequireAuth() {
  const { isLoading, user } = useAuth()
  const { pathname } = useLocation()

  if (isLoading) return null
  if (!user) return <Navigate replace state={{ from: pathname }} to="/entrar" />
  return <Outlet />
}
