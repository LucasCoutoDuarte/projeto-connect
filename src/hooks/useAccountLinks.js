import {
  ClipboardList,
  LogIn,
  LogOut,
  Settings,
  User,
  UserPlus,
  Users,
} from 'lucide-react'
import { useAuth } from '../contexts/auth'

const signedOutLinks = [
  { icon: LogIn, label: 'Entrar', path: '/entrar' },
  { icon: UserPlus, label: 'Criar conta', path: '/criar-conta' },
]

export function useAccountLinks() {
  const { logout, user } = useAuth()
  if (!user) return signedOutLinks

  return [
    { icon: User, label: user.name, path: '/perfil' },
    { icon: Users, label: 'Voluntariados', path: '/voluntariado' },
    ...(user.isAdmin
      ? [{ icon: ClipboardList, label: 'Painel', path: '/painel' }]
      : []),
    { icon: Settings, label: 'Configurações de conta', path: '/configuracoes' },
    { icon: LogOut, label: 'Sair', onSelect: logout },
  ]
}
