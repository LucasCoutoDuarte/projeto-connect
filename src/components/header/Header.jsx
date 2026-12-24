import { Link, NavLink } from 'react-router-dom'
import { mainLinks } from '../../constants/navigation'
import Logo from '../../images/logo.png'
import { DropdownAvatar } from '../DropdownAvatar/DropdownAvatar'
import DropdownMobile from '../DropdownMobile/DropdownMobile'
import h from './header.module.scss'

export default function Header() {
  return (
    <header className={h.header}>
      <div className={h.headerContainer}>
        <Link className={h.Logo} to="/">
          <img
            alt="Projeto Connect, página inicial"
            height="66"
            src={Logo}
            width="87"
          />
        </Link>
        <nav aria-label="Principal" className={h.navbarDesktop}>
          {mainLinks.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `${h.link} ${isActive ? h.linkActive : ''}`
              }
              end
              key={item.path}
              to={item.path}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <DropdownAvatar />
        <DropdownMobile />
      </div>
    </header>
  )
}
