import { extras, jobs, photo, school } from '../content'
import Art from './Art'
import DoorGame from './DoorGame'

export default function Experience() {
  return (
    <>
      <div className="wrap page-title with-photo">
        <div>
          <h1>Experience</h1>
          <p>{school}</p>
        </div>
        <img src={photo.src} alt={photo.alt} width="1206" height="1608" />
      </div>
      {jobs.map(({ id, org, role, dates, text }) => (
        <section key={id} className={'job ' + id} aria-label={org}>
          <div className="wrap feature-inner">
            <div className="feature-text">
              <h2>{org}</h2>
              <h3>
                {role}, {dates}
              </h3>
              <p>{text}</p>
            </div>
            {id === 'katy' ? <DoorGame /> : <Art id={id} />}
          </div>
        </section>
      ))}
      <section className="wrap more thirds" aria-label="Outside of work">
        {extras.map(({ id, title, text }) => (
          <article key={id} className={'tile ' + id}>
            <Art id={id} />
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
