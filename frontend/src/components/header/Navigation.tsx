import { Link } from 'react-router-dom'
import Settings from '@/assets/images/settings2.svg'

const navLinks = [{ id: 1, href: '/settings', title: 'Settings', icon: Settings }]

function Navigation() {
  return (
    <nav>
      <ul className="flex flex-row gap-4">
        {navLinks.map(({ id, href, icon }) => (
          <li key={id} className="nav-item">
            <Link to={href}>
              <img src={icon} alt="an illustration of a daily image" width="40" height="40" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
