import ExternalLink from '../components/ExternalLink'
import ProjectCard from '../components/ProjectCard'
import { GITHUB_URL, PROJECTS } from '../content'

export default function Projects() {
  return (
    <div className="page">
      <div className="prose">
        <h1>Projects</h1>
        <p>Here are some university and personal projects I've made over the last few years.</p>
      </div>
      <ul className="cards">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.repo} {...project} />
        ))}
      </ul>
      <div className="prose more-projects">
        <p>You can find more projects here.</p>
        <ExternalLink href={GITHUB_URL} className="button primary">GitHub</ExternalLink>
      </div>
    </div>
  )
}
