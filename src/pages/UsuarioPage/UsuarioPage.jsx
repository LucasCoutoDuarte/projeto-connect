import { Calendar, Mail, MapPin } from 'lucide-react'
import Avatar from '../../components/Avatar/Avatar'
import { activities } from '../../constants/activities'
import { useAuth } from '../../contexts/auth'
import u from './UsuarioPage.module.scss'

function Badges({ items, title }) {
  if (items.length === 0) return null
  return (
    <>
      <h2 className={u.badgesTitle}>{title}</h2>
      <ul className={u.badges}>
        {items.map((item) => (
          <li className={u.badge} key={item}>
            {item}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function UsuarioPage() {
  const { participations, user } = useAuth()
  const memberSince = new Date(user.createdAt).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <section className={u.usuario}>
      <title>{`${user.name} | Projeto Connect`}</title>
      <Avatar className={u.photo} name={user.name} />
      <div className={u.textElements}>
        <div className={u.id}>
          <h1>{user.name}</h1>
          <p>Voluntário(a)</p>
        </div>
        {user.bio && <p className={u.bio}>{user.bio}</p>}
        <ul className={u.info}>
          {user.city && (
            <li>
              <MapPin aria-hidden="true" size={14} />
              {user.city}
            </li>
          )}
          <li>
            <Mail aria-hidden="true" size={14} />
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </li>
          <li>
            <Calendar aria-hidden="true" size={14} />
            {`Membro desde ${memberSince}`}
          </li>
        </ul>
        <Badges items={user.interests} title="Áreas de interesse" />
        <Badges
          items={participations.map((id) => activities[id] ?? id)}
          title="Minhas inscrições"
        />
      </div>
    </section>
  )
}
