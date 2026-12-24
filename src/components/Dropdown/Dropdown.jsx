import { ChevronDown, ChevronUp } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { user } from '../../constants/user'
import { useDropdown } from '../../hooks/useDropdown'
import Avatar from '../Avatar/Avatar'
import d from './Dropdown.module.scss'

// Base dos menus do avatar. `groups` é uma lista de grupos de links,
// separados por uma linha.
export default function Dropdown({ className, groups, label }) {
  const { isOpen, toggle, close, containerRef, triggerRef } = useDropdown()

  return (
    <div className={`${d.container} ${className}`} ref={containerRef}>
      <button
        aria-expanded={isOpen}
        aria-label={`Menu de ${user.name}`}
        className={`${d.trigger} ${isOpen ? d.active : ''}`}
        onClick={toggle}
        ref={triggerRef}
        type="button"
      >
        <Avatar name={user.name} src={user.photo} />
        <span className={d.name}>{label}</span>
        {isOpen ? <ChevronUp /> : <ChevronDown />}
      </button>

      {isOpen && (
        <nav aria-label="Menu da conta" className={d.menu}>
          {groups.map((links) => (
            <ul className={d.group} key={links[0].path}>
              {links.map((link) => (
                <li key={link.label}>
                  <NavLink
                    className={({ isActive }) =>
                      `${d.link} ${isActive ? d.linkActive : ''}`
                    }
                    end
                    onClick={close}
                    to={link.path}
                  >
                    <link.icon size={16} />
                    <span>{link.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          ))}
        </nav>
      )}
    </div>
  )
}
