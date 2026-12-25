import ExternalLink from '../components/ExternalLink'
import ProjectCard from '../components/ProjectCard'
import { GITHUB_URL, PROJECTS } from '../content'

export default function Projects() {
  return (
    <div className="page">
      <div className="prose">
        <h1>Projects</h1>
        <p>
          For now, I've only been making projects for university, but in the next few months I want to
          start creating my own personal projects. If you want to take a look at my projects, they are
          on my GitHub.
        </p>
        <ExternalLink href={GITHUB_URL} className="button primary">GitHub</ExternalLink>
      </div>
      <ul className="cards">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.repo} {...project} />
        ))}
      </ul>
    </div>
  )
}
