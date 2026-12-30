import { agentbox, projects, robot } from '../content'
import Art from './Art'
import RobotGame from './RobotGame'
import MatchGame from './MatchGame'

function Feature({ project, title: Title, action, children }) {
  return (
    <section className={'feature ' + project.id} aria-label={project.name}>
      <div className="wrap feature-inner">
        <div className="feature-text">
          <Title>{project.name}</Title>
          <p>{project.text}</p>
          <a className="button" href={'#/work/' + project.id}>
            {action}
          </a>
        </div>
        {children}
      </div>
    </section>
  )
}

export default function Projects({ standalone = false }) {
  return (
    <div id="projects" tabIndex={-1}>
      <Feature project={robot} title={standalone ? 'h1' : 'h2'} action="See how RoboRowdy works">
        <RobotGame />
      </Feature>
      <Feature project={agentbox} title="h2" action="See how I built it">
        <MatchGame />
      </Feature>
      <section className="wrap more" aria-label="More projects">
        {projects.map(({ id, name, text, link }) => (
          <article key={id} className={'tile ' + id}>
            <Art id={id} />
            <h2>{name}</h2>
            <p>{text}</p>
            {link && (
              <a className="button" href={link} target="_blank" rel="noopener noreferrer">
                View {name} on GitHub
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  )
}
