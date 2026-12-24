import { mainLinks } from '../../constants/navigation'
import { useAccountLinks } from '../../hooks/useAccountLinks'
import Dropdown from '../Dropdown/Dropdown'
import d from './dropdownMobile.module.scss'

// "Voluntariados" já aparece entre os links principais neste menu.
const mainPaths = mainLinks.map((link) => link.path)

export default function DropdownMobile() {
  const accountLinks = useAccountLinks().filter(
    (link) => !mainPaths.includes(link.path)
  )

  return (
    <Dropdown className={d.mobileOnly} groups={[mainLinks, accountLinks]} />
  )
}
