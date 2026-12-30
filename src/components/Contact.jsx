import { links } from '../content'

export default function Contact() {
  return (
    <footer tabIndex={-1} id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="email" href={'mailto:' + links.email}>
          {links.email}
        </a>
        <div className="buttons">
          <a className="button" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="button" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="button" href={links.devpost} target="_blank" rel="noopener noreferrer">
            Devpost
          </a>
        </div>
      </div>
    </footer>
  )
}
