import { hero, links, rooms } from '../content'
import Building from './Building'

export default function Hero({ opened, onOpen }) {
  return (
    <section id="top" className={'hero' + (opened.length === rooms.length ? ' day' : '')}>
      <div className="wrap hero-inner">
        <div className="hero-text">
          <h1>{hero.name}</h1>
          <p>{hero.intro}</p>
          <div className="buttons">
            <a className="button" href={links.resume} target="_blank" rel="noopener noreferrer">
              Read my résumé
            </a>
            <a className="button quiet" href={'mailto:' + links.email}>
              Email me
            </a>
          </div>
        </div>
        <Building opened={opened} onOpen={onOpen} />
      </div>
    </section>
  )
}
