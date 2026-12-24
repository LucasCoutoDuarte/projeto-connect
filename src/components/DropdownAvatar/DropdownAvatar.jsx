import { useAccountLinks } from '../../hooks/useAccountLinks'
import Dropdown from '../Dropdown/Dropdown'
import d from './dropdownAvatar.module.scss'

export const DropdownAvatar = () => (
  <Dropdown className={d.desktopOnly} groups={[useAccountLinks()]} />
)
