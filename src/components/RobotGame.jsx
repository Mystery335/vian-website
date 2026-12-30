import { useEffect, useRef, useState } from 'react'
import { drag } from '../motion'
import { PRINTERS, RAIL, U } from '../iso'
import RobotScene from './RobotScene'

const CLOSE = 0.35
const after = { lift: 'reach', reach: 'carry', carry: 'drive' }

export default function RobotGame() {
  const [at, setAt] = useState(3.2)
  const [target, setTarget] = useState(2)
  const [phase, setPhase] = useState('drive')
  const [cleared, setCleared] = useState(0)
  const [missed, setMissed] = useState(false)
  const [dragging, setDragging] = useState(false)
  const scene = useRef(null)
  const position = useRef(at)
  const busy = phase !== 'drive'
  const lined = Math.abs(at - PRINTERS[target]) <= CLOSE

  const steer = (x) => {
    position.current = Math.max(0, Math.min(RAIL, x))
    setAt(position.current)
    setMissed(false)
  }

  useEffect(() => {
    if (busy) return
    let from = 0
    return drag(scene.current, {
      start: () => {
        from = position.current
        setDragging(true)
      },
      // The rail runs diagonally, so one unit along it is U pixels across in the drawing's own scale
      move: ({ x }) => steer(from + (x * 830) / scene.current.clientWidth / U),
      end: () => setDragging(false),
    })
  }, [busy])

  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => {
      setPhase(after[phase])
      if (phase !== 'carry') return
      setCleared((n) => n + 1)
      setTarget((n) => (n + 1) % PRINTERS.length)
    }, 700)
    return () => clearTimeout(timer)
  }, [phase, busy])

  const grab = () => {
    if (!lined) return setMissed(true)
    steer(PRINTERS[target])
    setPhase('lift')
  }

  const status = busy
    ? 'Got it. Taking the part off.'
    : missed
      ? 'Missed. Line up with the finished part first.'
      : lined
        ? 'The camera sees the tag. Grab it!'
        : cleared
          ? `${cleared} ${cleared === 1 ? 'print' : 'prints'} cleared. Another one just finished.`
          : 'Drag the robot over to the finished print.'

  return (
    <div className="game">
      <div ref={scene} className={'stage' + (dragging ? ' dragging' : '')}>
        <RobotScene {...{ at, target, phase, missed, dragging }} spotted={lined} />
      </div>
      <p className="status" aria-live="polite">
        {status}
      </p>
      <div className="controls">
        <input
          type="range"
          aria-label="Drive the robot along the printers"
          min="0"
          max={RAIL}
          step="0.1"
          value={at}
          disabled={busy}
          onChange={(e) => steer(Number(e.target.value))}
        />
        <button type="button" className="button" disabled={busy} onClick={grab}>
          Grab the print
        </button>
      </div>
    </div>
  )
}
