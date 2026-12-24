import { Calendar, Mail, MapPin } from 'lucide-react'
import Avatar from '../../components/Avatar/Avatar'
import { user } from '../../constants/user'
import u from './UsuarioPage.module.scss'

export default function UsuarioPage() {
  return (
    <section className={u.usuario}>
      <title>{`${user.name} | Projeto Connect`}</title>
      <Avatar className={u.photo} name={user.name} src={user.photo} />
      <div className={u.textElements}>
        <div className={u.id}>
          <h1>{user.name}</h1>
          <p>{user.role}</p>
        </div>
        <p className={u.bio}>{user.bio}</p>
        <ul className={u.info}>
          <li>
            <MapPin aria-hidden="true" size={14} />
            {user.city}
          </li>
          <li>
            <Mail aria-hidden="true" size={14} />
            <a href={`mailto:${user.email}`}>{user.email}</a>
          </li>
          <li>
            <Calendar aria-hidden="true" size={14} />
            {user.memberSince}
          </li>
        </ul>
        <ul aria-label="Áreas de interesse" className={u.badges}>
          {user.interests.map((interest) => (
            <li className={u.badge} key={interest}>
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
