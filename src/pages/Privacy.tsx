import ExternalLink from '../components/ExternalLink'
import { EMAIL, NAME } from '../content'

export default function Privacy() {
  return (
    <article className="page prose">
      <h1>Privacy notice</h1>
      <p>This is a personal portfolio run by {NAME}, who is the data controller.</p>
      {EMAIL && (
        <p>
          Contact: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      )}

      <h2>What this site collects</h2>
      <p>
        This site has no forms, no accounts, no analytics and no advertising, and it sets no cookies.
        Fonts and images are served from the site itself.
      </p>
      <p>
        If you switch between the light and dark theme, your choice is saved in your browser's local
        storage. It stays on your device and you can delete it by clearing the site's data.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Vercel Inc., based in the United States. To deliver and protect the pages,
        Vercel processes technical data such as your IP address, browser type and the time of the
        request. The legal basis is the legitimate interest in running a working and secure website. See{' '}
        <ExternalLink href="https://vercel.com/legal/privacy-policy">Vercel's privacy policy</ExternalLink>{' '}
        for retention and international transfers.
      </p>

      <h2>If you write to me</h2>
      <p>
        If you send me an email, I use your address and message only to reply, and keep them for as long
        as the conversation requires.
      </p>

      <h2>Links to other sites</h2>
      <p>GitHub, LinkedIn and Instagram have their own privacy policies.</p>

      <h2>Your rights</h2>
      <p>
        Under the GDPR you can ask to access, correct or delete your personal data, or to restrict or
        object to its processing, by contacting the data controller. You can also lodge a complaint with
        the Italian data protection authority,{' '}
        <ExternalLink href="https://www.garanteprivacy.it">Garante per la protezione dei dati personali</ExternalLink>.
      </p>
      <p>Last updated: December 2026.</p>
    </article>
  )
}
