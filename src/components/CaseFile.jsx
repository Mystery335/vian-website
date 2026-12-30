import { useEffect, useState } from 'react'
import { robot } from '../content'
import { PRINTERS } from '../iso'
import RobotScene from './RobotScene'
import MatchGame from './MatchGame'

const poses = [
  { at: 2.6, phase: 'drive', spotted: true },
  { at: PRINTERS[1], phase: 'drive', spotted: true },
  { at: PRINTERS[1], phase: 'lift', spotted: true },
  { at: PRINTERS[1], phase: 'carry' },
]

function Sequence() {
  const [step, setStep] = useState(0)
  // The arms reach in for a moment before they come back with the part
  const [reaching, setReaching] = useState(false)
  const active = robot.steps[step]

  useEffect(() => {
    if (!reaching) return
    const timer = setTimeout(() => setReaching(false), 650)
    return () => clearTimeout(timer)
  }, [reaching])

  return (
    <div className="game">
      <RobotScene target={1} {...poses[step]} {...(reaching && { phase: 'reach' })} />
      <div className="choices" role="group" aria-label="Steps">
        {robot.steps.map(({ label }, i) => (
          <button
            type="button"
            className="button"
            key={label}
            aria-pressed={i === step}
            onClick={() => {
              if (i === step) return
              setStep(i)
              setReaching(i === 3)
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="step" aria-live="polite" aria-atomic="true">
        <h2>{active.title}</h2>
        <p>{active.text}</p>
      </div>
    </div>
  )
}

export default function CaseFile({ project }) {
  const isRobot = project === robot
  const sections = isRobot
    ? [
        ['On the real robot', robot.timing],
        [robot.resultTitle, robot.result],
      ]
    : project.sections
  return (
    <article>
      <div className={'feature ' + project.id}>
        <div className="wrap feature-inner">
          <div className="feature-text">
            <h1>{project.name}</h1>
            <p>{project.role}</p>
            <p>{project.dates}</p>
            {project.link && (
              <a className="button" href={project.link} target="_blank" rel="noopener noreferrer">
                View the code on GitHub
              </a>
            )}
          </div>
          {isRobot ? <Sequence /> : <MatchGame />}
        </div>
      </div>
      <div className="wrap story">
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <a className="button" href="/#projects">
          Back to all projects
        </a>
      </div>
    </article>
  )
}
