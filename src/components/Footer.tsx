import { Link } from 'react-router'
import { EMAIL, INSTAGRAM_URL, NAME } from '../content'
import ExternalLink from './ExternalLink'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-bar">
        <span>© {new Date().getFullYear()} {NAME}</span>
        <ul>
          {EMAIL && (
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          )}
          <li><ExternalLink href={INSTAGRAM_URL}>Instagram</ExternalLink></li>
          <li><Link to="/privacy">Privacy</Link></li>
        </ul>
      </div>
    </footer>
  )
}
