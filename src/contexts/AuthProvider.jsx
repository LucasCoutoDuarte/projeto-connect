import { useEffect, useMemo, useState } from 'react'
import { api } from '../services/api'
import { AuthContext } from './auth'

const SIGNED_OUT = { user: null, participations: [] }

export default function AuthProvider({ children }) {
  // null enquanto a sessão está sendo consultada.
  const [session, setSession] = useState(null)

  useEffect(() => {
    // Se a pessoa entrar antes da resposta, vale a sessão mais nova.
    const finish = (result) => setSession((current) => current ?? result)
    api('GET', 'sessao').then(finish, () => finish(SIGNED_OUT))
  }, [])

  const actions = useMemo(() => {
    const send = async (method, path, data) => {
      try {
        setSession(await api(method, path, data))
      } catch (error) {
        // A sessão venceu ou foi encerrada em outro aparelho.
        if (error.status === 401) setSession(SIGNED_OUT)
        throw error
      }
    }
    return {
      login: (data) => send('POST', 'sessao', data),
      signup: (data) => send('POST', 'conta', data),
      updateProfile: (data) => send('PATCH', 'conta', data),
      setParticipation: (id, active) =>
        send(active ? 'PUT' : 'DELETE', `participacoes/${id}`),
      logout: async () => {
        await api('DELETE', 'sessao')
        setSession(SIGNED_OUT)
      },
      deleteAccount: async (data) => {
        await api('DELETE', 'conta', data)
        setSession(SIGNED_OUT)
      },
    }
  }, [])

  const value = useMemo(
    () => ({
      ...(session ?? SIGNED_OUT),
      isLoading: session === null,
      ...actions,
    }),
    [session, actions]
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
