import { useState } from 'react'
import { links } from '../content'

export default function Contact() {
  const [copied, setCopied] = useState('')
  const copy = () =>
    navigator.clipboard.writeText(links.email).then(
      () => setCopied('Copied'),
      () => setCopied('Couldn’t copy'),
    )
  return (
    <footer tabIndex={-1} id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="email" href={'mailto:' + links.email}>
          {links.email}
        </a>
        <div className="buttons">
          <button type="button" className="button" onClick={copy} aria-live="polite">
            {copied || 'Copy my email'}
          </button>
          <a className="button" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="button" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="button" href={links.resume} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </div>
      </div>
    </footer>
  )
}
