import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks'
import Logo from '@/assets/images/logos/logo.png'
import './header.scss'

function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="header">
      <div>
        <Link to="/">
          <img src={Logo} alt="logo" className="h-12" />
        </Link>
      </div>

      <div className="flex flex-row items-center gap-4 p-1">
        <Button variant="outline" size="icon" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </Button>
      </div>
    </div>
  )
}

export default Header
