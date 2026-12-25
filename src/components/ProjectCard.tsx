import { GITHUB_URL, type Project } from '../content'
import ExternalLink from './ExternalLink'

export default function ProjectCard({ repo, description, language, lang }: Project) {
  return (
    <li className="card">
      <h2>
        <ExternalLink href={`${GITHUB_URL}/${repo}`} translate="no">
          {/* <wbr> permette di andare a capo nei nomi lunghi */}
          {repo.split(/(?<=[_-])/).map((part, index) => (
            <span key={index}>
              {part}
              <wbr />
            </span>
          ))}
        </ExternalLink>
      </h2>
      <p lang={lang}>{description}</p>
      <p className="card-language">{language}</p>
    </li>
  )
}
