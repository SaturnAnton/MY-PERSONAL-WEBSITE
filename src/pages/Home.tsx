import avatarLarge from '../assets/avatar-1100.webp'
import avatarSmall from '../assets/avatar-560.webp'
import ExternalLink from '../components/ExternalLink'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, LOCATION, NAME, ROLE } from '../content'

export default function Home() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">{NAME}</h1>
        <p className="hero-role">{ROLE}</p>
        <p className="hero-location">{LOCATION}</p>
        <p className="hero-intro">
          I'm 22 years old and I study Computer Engineering at Politecnico of Turin (PoliTo). I am a
          sociable person with a natural sense of humor, although I can sometimes be slightly reserved.
        </p>
        <ul className="actions">
          <li><ExternalLink href={GITHUB_URL} className="button primary">GitHub</ExternalLink></li>
          <li><ExternalLink href={LINKEDIN_URL} className="button">LinkedIn</ExternalLink></li>
          {EMAIL && (
            <li><a href={`mailto:${EMAIL}`} className="button">Email</a></li>
          )}
        </ul>
      </div>
      <div className="hero-portrait">
        <img
          src={avatarLarge}
          srcSet={`${avatarSmall} 560w, ${avatarLarge} 1100w`}
          sizes="(min-width: 820px) 520px, 90vw"
          width="1100"
          height="1059"
          alt={`Illustrated portrait of ${NAME}`}
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
