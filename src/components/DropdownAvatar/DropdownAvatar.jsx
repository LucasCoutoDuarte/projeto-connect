import { accountLinks } from '../../constants/navigation'
import { user } from '../../constants/user'
import Dropdown from '../Dropdown/Dropdown'
import d from './dropdownAvatar.module.scss'

const groups = [accountLinks]

export const DropdownAvatar = () => (
  <Dropdown className={d.desktopOnly} groups={groups} label={user.name} />
)
