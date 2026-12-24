import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/auth'

// Volta para a página de origem e conclui a inscrição que pediu o login.
export function useAfterLogin() {
  const { setParticipation } = useAuth()
  const { state } = useLocation()
  const navigate = useNavigate()

  return async () => {
    if (state?.activityId) {
      // Se falhar, o botão continua disponível na página de origem.
      await setParticipation(state.activityId, true).catch(() => {})
    }
    navigate(state?.from ?? '/perfil', { replace: true })
  }
}
