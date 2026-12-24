import { accountLinks, mainLinks } from '../../constants/navigation'
import { user } from '../../constants/user'
import Dropdown from '../Dropdown/Dropdown'
import d from './dropdownMobile.module.scss'

// "Voluntariados" já aparece entre os links principais neste menu.
const mainPaths = mainLinks.map((link) => link.path)
const groups = [
  mainLinks,
  accountLinks.filter((link) => !mainPaths.includes(link.path)),
]

export default function DropdownMobile() {
  return (
    <Dropdown className={d.mobileOnly} groups={groups} label={user.shortName} />
  )
}
