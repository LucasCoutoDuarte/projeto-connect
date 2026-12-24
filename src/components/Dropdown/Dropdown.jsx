import { ChevronDown, ChevronUp, CircleUserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/auth'
import { useDropdown } from '../../hooks/useDropdown'
import Avatar from '../Avatar/Avatar'
import d from './Dropdown.module.scss'

function Item({ close, link }) {
  const content = (
    <>
      <link.icon size={16} />
      <span>{link.label}</span>
    </>
  )

  if (link.onSelect) {
    const select = async () => {
      try {
        await link.onSelect()
        close()
      } catch (error) {
        window.alert(error.message)
      }
    }
    return (
      <button className={d.link} onClick={select} type="button">
        {content}
      </button>
    )
  }

  return (
    <NavLink
      className={({ isActive }) => `${d.link} ${isActive ? d.linkActive : ''}`}
      end
      onClick={close}
      to={link.path}
    >
      {content}
    </NavLink>
  )
}

// Base dos menus do avatar. `groups` é uma lista de grupos de links,
// separados por uma linha.
export default function Dropdown({ className, groups }) {
  const { isLoading, user } = useAuth()
  const { isOpen, toggle, close, containerRef, triggerRef } = useDropdown()

  return (
    <div className={`${d.container} ${className}`} ref={containerRef}>
      <button
        aria-expanded={isOpen}
        aria-label={user ? `Menu de ${user.name}` : 'Menu da conta'}
        className={`${d.trigger} ${isOpen ? d.active : ''}`}
        onClick={toggle}
        ref={triggerRef}
        type="button"
      >
        {user ? (
          <Avatar name={user.name} />
        ) : (
          <CircleUserRound aria-hidden="true" size={32} />
        )}
        <span className={d.name}>
          {user ? user.name : isLoading ? '' : 'Entrar'}
        </span>
        {isOpen ? <ChevronUp /> : <ChevronDown />}
      </button>

      {isOpen && (
        <nav aria-label="Menu da conta" className={d.menu}>
          {groups.map((links) => (
            <ul className={d.group} key={links[0].label}>
              {links.map((link) => (
                <li key={link.label}>
                  <Item close={close} link={link} />
                </li>
              ))}
            </ul>
          ))}
        </nav>
      )}
    </div>
  )
}
