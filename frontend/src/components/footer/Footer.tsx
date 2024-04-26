import { Link } from 'react-router-dom'
import './footer.scss'

function Footer() {
  return (
    <footer className="footer">
      <div className="navigation">
        <div>
          <span className="pr-1">
            © {new Date().getFullYear()} {import.meta.env.VITE_APP_NAME}
          </span>
        </div>
        <div>•</div>
        <div>
          <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`}>Contact</a>
        </div>
        <div>•</div>
        <div>
          <Link to="/terms">Terms</Link>
          <span> & </span>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
