import { useState } from 'react'

const wires = [
  { id: 'orange', color: '#ef5b2a', shape: <path d="M-10 9L0-10 10 9z" /> },
  { id: 'blue', color: '#7fa4ff', shape: <circle r="10" /> },
  { id: 'white', color: '#fff', shape: <path d="M-9-9H9V9H-9z" /> },
]
const sockets = ['white', 'orange', 'blue']
const y = (i) => 80 + i * 75

// Rewire a card reader: pick a wire, then the terminal with the same shape. A drawing, not a real wiring diagram.
export default function DoorGame() {
  const [held, setHeld] = useState(null)
  const [done, setDone] = useState([])
  const [wrong, setWrong] = useState(false)
  const open = done.length === wires.length

  const connect = (id) => {
    if (!held || done.includes(id)) return
    setWrong(held !== id)
    if (held === id) setDone([...done, id])
    setHeld(null)
  }
  const reset = () => {
    setDone([])
    setWrong(false)
  }
  const pressed = (action) => ({
    role: 'button',
    tabIndex: 0,
    onClick: action,
    onKeyDown: (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      action()
    },
  })

  return (
    <div className="game">
      <svg className="scene" viewBox="0 0 520 330" fill="none" role="group" aria-label="Card reader wiring">
        <path d="M340 22h160v296H340z" fill="#0b1636" />
        <path d="M352 34h136v284H352z" fill="#ffe6a3" />
        <g className={'door' + (open ? ' open' : '')}>
          <path d="M352 34h136v284H352z" fill="#3557d6" />
          <path d="M376 58h88v96h-88z" fill="#bde2f1" />
          <path d="M366 190h26" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        </g>
        <rect x="170" y="22" width="130" height="260" rx="16" fill="#1f3166" />
        <rect x="205" y="38" width="60" height="12" rx="6" fill={open ? '#4dff94' : '#ff5747'} />
        {wires.map((w, i) =>
          done.includes(w.id) ? (
            <path
              key={w.id}
              d={`M0 ${y(i)}C120 ${y(i)} 110 ${y(sockets.indexOf(w.id))} 235 ${y(sockets.indexOf(w.id))}`}
              stroke={w.color}
              strokeWidth="11"
              strokeLinecap="round"
            />
          ) : null,
        )}
        {sockets.map((id, i) => {
          const wire = wires.find((w) => w.id === id)
          return (
            <g
              key={id}
              transform={`translate(235 ${y(i)})`}
              aria-label={`${id} terminal${done.includes(id) ? ', connected' : ''}`}
              aria-disabled={!held || done.includes(id) || undefined}
              className="part-button"
              {...pressed(() => connect(id))}
              tabIndex={held && !done.includes(id) ? 0 : -1}
            >
              <circle r="36" fill="transparent" />
              <circle r="27" fill="#0b1636" stroke={held ? '#fff' : '#5a6da8'} strokeWidth="4" />
              <g fill={wire.color}>{wire.shape}</g>
            </g>
          )
        })}
        {wires.map(
          (w, i) =>
            !done.includes(w.id) && (
              <g
                key={w.id}
                aria-label={w.id + ' wire'}
                aria-pressed={held === w.id}
                className={'part-button wire' + (held === w.id ? ' held' : '')}
                {...pressed(() => {
                  setWrong(false)
                  setHeld(held === w.id ? null : w.id)
                })}
              >
                <path d={`M0 ${y(i) - 36}h124v72H0z`} fill="transparent" />
                <path d={`M-40 ${y(i)}H70`} stroke={w.color} strokeWidth="11" />
                <circle cx="88" cy={y(i)} r="25" fill="#0b1636" stroke={w.color} strokeWidth="5" />
                <g transform={`translate(88 ${y(i)})`} fill={w.color}>
                  {w.shape}
                </g>
              </g>
            ),
        )}
      </svg>
      <p className="status" aria-live="polite">
        {open
          ? 'Green light. Door’s open.'
          : wrong
            ? 'Wrong terminal. Match the shapes.'
            : held
              ? `Now tap the terminal that matches the ${held} wire.`
              : done.length
                ? `${wires.length - done.length} to go.`
                : 'This reader is dead. Tap a wire to start fixing it.'}
      </p>
      {open && (
        <button type="button" className="button" onClick={reset}>
          Break it again
        </button>
      )}
    </div>
  )
}
