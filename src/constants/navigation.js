import {
  CalendarHeart,
  GraduationCap,
  HandHeart,
  Home,
  HouseHeart,
  LogOut,
  Settings,
  User,
  Users,
} from 'lucide-react'
import { user } from './user'

export const mainLinks = [
  { icon: Home, label: 'Início', path: '/' },
  { icon: HandHeart, label: 'Doação', path: '/doacao' },
  { icon: HouseHeart, label: 'Voluntariado', path: '/voluntariado' },
  { icon: GraduationCap, label: 'Mentoria', path: '/mentoria' },
  { icon: CalendarHeart, label: 'Eventos', path: '/eventos-e-palestras' },
]

export const accountLinks = [
  { icon: User, label: user.name, path: '/perfil' },
  { icon: Users, label: 'Voluntariados', path: '/voluntariado' },
  { icon: Settings, label: 'Configurações de conta', path: '/configuracoes' },
  { icon: LogOut, label: 'Sair', path: '/sair' },
]
