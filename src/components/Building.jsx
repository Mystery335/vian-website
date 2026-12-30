import { useEffect, useReducer, useRef } from 'react'
import { rooms } from '../content'
import { p, U } from '../iso'
import { prefersStill } from '../motion'
import { Box, Flat, Front, Side } from './Iso'

const SIZE = 12
const VIEW = { x: -500, y: -110, w: 1000, h: 640 }
const START = { x: 8, y: 13 }
const START_ROOM = { x: 9, y: 8 }
const STEP_MS = 140

// Each thing in a room blocks the cells it stands on. x and y are measured from the room's back corner.
const furniture = {
  experience: [
    { x: 1, y: 0, w: 3, d: 1, art: <Desk /> },
    { x: 0, y: 2, w: 1, d: 2, art: <Batteries /> },
  ],
  agentbox: [
    { x: 1, y: 0, w: 3, d: 1, art: <Racks /> },
    { x: 4, y: 3, w: 1, d: 1, art: <OldComputer /> },
  ],
  roborowdy: [
    { x: 0, y: 1, w: 1, d: 3, art: <Printers /> },
    { x: 3, y: 3, w: 1, d: 1, art: <MiniRobot /> },
  ],
  'my-life': [
    { x: 3, y: 0, w: 2, d: 1, art: <Shelf /> },
    { x: 1, y: 3, w: 1, d: 1, art: <Camera /> },
    { x: 4, y: 3, w: 1, d: 2, art: <Couch /> },
  ],
}
// Where each room's name hangs, clear of the furniture
const labels = {
  experience: [1, 1, 2.75],
  agentbox: [9.2, 0, 2.6],
  roborowdy: [0, 9.2, 2.6],
  'my-life': [11.8, 11.8, -0.9],
}
const floors = { experience: '#c3d8f7', agentbox: '#a9c3f1', roborowdy: '#d9e6fb', 'my-life': '#ffc9b0' }

function Desk() {
  return (
    <>
      <Box x={0} y={0} z={0.75} w={3} d={0.95} h={0.1} c="#fff" />
      <Front x={0.2} y={0.9} w={0.1} h={0.75} c="#dfe5f2" />
      <Front x={2.7} y={0.9} w={0.1} h={0.75} c="#dfe5f2" />
      <Box x={0.9} y={0.3} z={0.95} w={1.3} d={0.1} h={0.85} c="#12224a" />
      <Front x={1} y={0.41} z={1.05} w={1.1} h={0.65} c="#dfebfa" />
      <Front x={1.1} y={0.42} z={1.15} w={0.2} h={0.25} c="#12224a" />
      <Front x={1.45} y={0.42} z={1.15} w={0.2} h={0.42} c="#12224a" />
      <Front x={1.8} y={0.42} z={1.15} w={0.2} h={0.33} c="#ef5b2a" />
    </>
  )
}
function Batteries() {
  return [0, 1].map((i) => (
    <g key={i}>
      <Box x={0.1} y={i + 0.1} w={0.8} d={0.7} h={1.1} c="#33426f" />
      <Side x={0.91} y={i + 0.25} z={0.75} d={0.4} h={0.15} c="#8dffb0" />
    </g>
  ))
}
function Racks() {
  return [0, 1, 2].map((i) => (
    <g key={i}>
      <Box x={i + 0.05} y={0} w={0.9} d={0.9} h={2} c="#26366b" />
      {[0.3, 0.7, 1.1, 1.5].map((z, j) => (
        <g key={z}>
          <Front x={i + 0.15} y={0.91} z={z} w={0.7} h={0.26} c="#0d1734" />
          <Front
            className="blink"
            style={{ animationDelay: `${(i * 5 + j * 3) * 0.17}s` }}
            x={i + 0.22}
            y={0.92}
            z={z + 0.07}
            w={0.14}
            h={0.12}
            c={(i + j) % 3 ? '#8dffb0' : '#ffb38f'}
          />
        </g>
      ))}
    </g>
  ))
}
function OldComputer() {
  return (
    <>
      <Box x={0} y={0.05} w={0.95} d={0.9} h={0.3} c="#e6d3ad" />
      <Box x={0.05} y={0.15} z={0.3} w={0.85} d={0.65} h={0.75} c="#f1e1c0" />
      <Front x={0.15} y={0.81} z={0.42} w={0.65} h={0.5} c="#0d2b1d" />
      <Front className="blink" x={0.24} y={0.82} z={0.66} w={0.35} h={0.1} c="#6dff9c" />
    </>
  )
}
function Printers() {
  return [0, 1.5].map((y, i) => (
    <g key={y}>
      <Box x={0} y={y} w={0.95} d={1.2} h={0.4} c="#12224a" />
      <Box x={0} y={y} z={0.4} w={0.1} d={1.2} h={1.1} c="#33426f" />
      <Box x={0.25} y={y + 0.35} z={0.4} w={0.45} d={0.45} h={i ? 0.25 : 0.55} c="#ef5b2a" />
      <Box x={0} y={y} z={1.4} w={0.95} d={1.2} h={0.12} c="#33426f" />
    </g>
  ))
}
function MiniRobot() {
  return (
    <>
      <Box x={-0.5} y={0.3} z={0.5} w={0.3} d={0.14} h={0.05} c="#414a66" />
      <Box x={-0.5} y={0.56} z={0.5} w={0.3} d={0.14} h={0.05} c="#414a66" />
      <Box x={-0.2} y={0.27} z={0.45} w={0.12} d={0.46} h={0.2} c="#414a66" />
      <Box x={0} y={0.05} z={0.06} w={0.95} d={0.9} h={0.16} c="#33426f" />
      <Box x={-0.08} y={0.4} z={0.48} w={0.5} d={0.2} h={0.14} c="#3557d6" />
      <Box x={0.38} y={0.2} z={0.22} w={0.12} d={0.1} h={1.35} c="#3557d6" />
      <Box x={0.38} y={0.7} z={0.22} w={0.12} d={0.1} h={1.35} c="#3557d6" />
      <Box x={0.38} y={0.2} z={1.55} w={0.12} d={0.6} h={0.1} c="#3557d6" />
      <Box x={0.65} y={0.3} z={0.22} w={0.2} d={0.4} h={0.08} c="#fff" />
    </>
  )
}
function Shelf() {
  const books = ['#12224a', '#ffb38f', '#a9c3f1', '#fff', '#ef5b2a', '#5a74e0']
  return (
    <>
      <Box x={0} y={0} w={2} d={0.6} h={1.9} c="#5a74b8" />
      {[0.15, 1.05].map((z, row) => (
        <g key={z}>
          <Front x={0.12} y={0.61} z={z} w={1.76} h={0.72} c="#26366b" />
          {books.map((c, i) => (
            <Front
              key={c}
              x={0.2 + i * 0.26}
              y={0.62}
              z={z}
              w={0.2}
              h={0.42 + ((i * 7 + row * 5) % 4) * 0.07}
              c={c}
            />
          ))}
        </g>
      ))}
    </>
  )
}
function Camera() {
  const [x, y] = p(0.5, 0.5, 1.1)
  const [, floor] = p(0.5, 0.5)
  return (
    <>
      <path
        d={`M${x} ${y}L${x - 15} ${floor + 3}M${x} ${y}L${x + 15} ${floor + 3}M${x} ${y}V${floor + 10}`}
        stroke="#12224a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <Box x={0.2} y={0.3} z={1.05} w={0.7} d={0.4} h={0.42} c="#33426f" />
      <Side x={0.91} y={0.38} z={1.14} d={0.24} h={0.24} c="#bde2f1" />
      <Front className="blink" x={0.3} y={0.71} z={1.28} w={0.12} h={0.1} c="#ff5747" />
    </>
  )
}
function Couch() {
  return (
    <>
      <Box x={0.1} y={0} w={0.85} d={2} h={0.42} c="#3557d6" />
      <Box x={0.75} y={0} z={0.42} w={0.2} d={2} h={0.45} c="#3557d6" />
    </>
  )
}

const roomAt = ({ x, y }) =>
  x < SIZE && y < SIZE ? rooms.find((r) => r.x === (x < 6 ? 0 : 6) && r.y === (y < 6 ? 0 : 6)) : undefined
const items = rooms.flatMap((room) =>
  furniture[room.id].map((f) => ({ ...f, room, x: f.x + room.x, y: f.y + room.y })),
)
const taken = new Set(
  items.flatMap(({ x, y, w, d }) =>
    Array.from({ length: w * d }, (_, i) => [x + (i % w), y + Math.floor(i / w)].join()),
  ),
)
// Doorways are two cells wide, in the middle of every inside wall and at the front
const isDoor = (n) => [2, 3, 8, 9].includes(n)
const onMat = ({ x, y }) => (x === 8 || x === 9) && (y === 12 || y === 13)
const canStep = (a, b) => {
  const inside = b.x >= 0 && b.y >= 0 && b.x < SIZE && b.y < SIZE
  if (!(inside || onMat(b)) || taken.has([b.x, b.y].join())) return false
  if (Math.min(a.x, b.x) === 5 && Math.max(a.x, b.x) === 6) return isDoor(a.y)
  if (Math.min(a.y, b.y) === 5 && Math.max(a.y, b.y) === 6) return isDoor(a.x)
  return true
}
const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]
function route(from, to) {
  const key = (c) => c.x + ',' + c.y
  const cameFrom = new Map([[key(from), null]])
  const queue = [from]
  for (const cell of queue) {
    if (key(cell) === key(to)) {
      const path = []
      for (let c = cell; cameFrom.get(key(c)); c = cameFrom.get(key(c))) path.unshift(c)
      return path
    }
    for (const [x, y] of directions) {
      const next = { x: cell.x + x, y: cell.y + y }
      if (cameFrom.has(key(next)) || !canStep(cell, next)) continue
      cameFrom.set(key(next), cell)
      queue.push(next)
    }
  }
  return []
}

const enter = (opened, cell) => {
  const id = roomAt(cell)?.id
  return id && !opened.includes(id) ? [...opened, id] : opened
}
function walk(state, action) {
  const path = action.type === 'go' ? route(state.cell, action.to) : state.path
  if (action.type === 'go' && action.jump)
    return { cell: path.at(-1) ?? state.cell, path: [], opened: path.reduce(enter, state.opened) }
  if (action.type === 'go') return { ...state, path }
  if (action.type === 'press') {
    const next = { x: state.cell.x + action.by[0], y: state.cell.y + action.by[1] }
    return canStep(state.cell, next) ? { cell: next, path: [], opened: enter(state.opened, next) } : state
  }
  const [cell, ...rest] = path
  return cell ? { cell, path: rest, opened: enter(state.opened, cell) } : state
}

// Low inside walls, cut into one-cell pieces so a person can pass behind some and in front of others
const walls = Array.from({ length: SIZE }, (_, n) => n)
  .filter((n) => !isDoor(n))
  .flatMap((n) => [
    { depth: 6.5 + n, art: <Box x={5.94} y={n} w={0.12} d={1} h={0.8} c="#f4f7ff" />, id: 'a' + n },
    { depth: 6.5 + n, art: <Box x={n} y={5.94} w={1} d={0.12} h={0.8} c="#f4f7ff" />, id: 'b' + n },
  ])
// A card reader beside every doorway: x, y and the rooms on either side
const readers = [
  { x: 5.88, y: 3.98, ids: ['experience', 'agentbox'] },
  { x: 5.88, y: 9.98, ids: ['roborowdy', 'my-life'] },
  { x: 3.98, y: 5.88, ids: ['experience', 'roborowdy'] },
  { x: 9.98, y: 5.88, ids: ['agentbox', 'my-life'] },
  { x: 10, y: 11.8, ids: ['my-life'] },
]

function Person({ cell, walking }) {
  const [x, y] = p(cell.x + 0.5, cell.y + 0.5)
  return (
    <g className="person" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <ellipse rx="15" ry="7" fill="#0b163655" />
      <g className={walking ? 'walking' : undefined}>
        <path d="M-5-4v-20M5-4v-20" stroke="#0f1830" strokeWidth="8" strokeLinecap="round" />
        <rect x="-12" y="-52" width="24" height="32" rx="9" fill="#1d2336" stroke="#fff" strokeWidth="2" />
        <path d="M-5-51L0-37 5-51" stroke="#4aa3ff" strokeWidth="2.5" fill="none" />
        <rect x="-4.5" y="-38" width="9" height="11" rx="1.5" fill="#fff" />
        <circle cy="-62" r="11" fill="#eebd96" />
        <path d="M-11-61q-2-14 11-14t11 14q-4-6-9-6-6 3-13 6z" fill="#17130f" />
      </g>
    </g>
  )
}

const keys = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }

export default function Building({ opened: seen, onOpen }) {
  const [{ cell, path, opened }, act] = useReducer(walk, { cell: START, path: [], opened: seen })
  const root = useRef(null)
  const svg = useRef(null)
  const room = roomAt(cell)

  useEffect(() => {
    if (!path.length) return
    const timer = setTimeout(() => act({ type: 'step' }), STEP_MS)
    return () => clearTimeout(timer)
  }, [path])
  useEffect(() => onOpen(opened), [opened, onOpen])

  const go = (to) => act({ type: 'go', to, jump: prefersStill() })
  const pick = (e) => {
    const box = svg.current.getBoundingClientRect()
    const sx = VIEW.x + ((e.clientX - box.left) / box.width) * VIEW.w
    const sy = VIEW.y + ((e.clientY - box.top) / box.height) * VIEW.h
    go({ x: Math.floor((sy * 2 + sx) / (2 * U)), y: Math.floor((sy * 2 - sx) / (2 * U)) })
  }

  const here = cell.x + cell.y + 1
  const solids = [
    ...items.map((f) => ({
      id: f.room.id + f.x + f.y,
      depth: f.x + f.w / 2 + f.y + f.d / 2,
      art: (
        <g className={opened.includes(f.room.id) ? 'lit' : 'unlit'}>
          <g transform={`translate(${p(f.x, f.y).join()})`}>{f.art}</g>
        </g>
      ),
    })),
    ...walls,
    ...readers.map((r) => ({
      id: 'reader' + r.x + r.y,
      depth: r.x + r.y + 0.3,
      art: (
        <>
          <Box x={r.x} y={r.y} w={0.24} d={0.24} h={1.25} c="#33426f" />
          <Box
            x={r.x}
            y={r.y}
            z={1.25}
            w={0.24}
            d={0.24}
            h={0.22}
            c={r.ids.every((id) => opened.includes(id)) ? '#4dff94' : '#ff5747'}
          />
        </>
      ),
    })),
  ].sort((a, b) => a.depth - b.depth)
  const draw = (list) => list.map(({ id, art }) => <g key={id}>{art}</g>)

  return (
    <>
      <div
        ref={root}
        className="building"
        role="group"
        tabIndex={0}
        aria-label="Building. Use the arrow keys to walk around, or choose a room."
        onKeyDown={(e) => {
          if (!keys[e.key]) return
          e.preventDefault()
          act({ type: 'press', by: keys[e.key] })
        }}
      >
        <svg
          ref={svg}
          viewBox={Object.values(VIEW).join(' ')}
          fill="none"
          strokeLinejoin="round"
          aria-hidden="true"
          onClick={pick}
        >
          <Box x={0} y={0} z={-0.5} w={SIZE} d={SIZE} h={0.5} c="#dfe7fb" />
          <Box x={8} y={12} z={-0.5} w={2} d={2} h={0.5} c="#7d8cc0" />
          <Flat x={8.2} y={12.3} w={1.6} d={1.4} c="#ef5b2a" />
          {rooms.map((r) => {
            const lit = opened.includes(r.id) ? 'lit' : 'unlit'
            return (
              <g key={r.id} className={lit}>
                <Flat className="floor" x={r.x} y={r.y} w={6} d={6} c={floors[r.id]} />
                {r.y === 0 && (
                  <Front x={r.x} y={0} w={6} h={2.3} c={floors[r.id]} style={{ filter: 'brightness(.84)' }} />
                )}
                {r.x === 0 && (
                  <Side x={0} y={r.y} d={6} h={2.3} c={floors[r.id]} style={{ filter: 'brightness(.7)' }} />
                )}
              </g>
            )
          })}
          {draw(solids.filter((s) => s.depth < here))}
          <Person cell={cell} walking={path.length > 0} />
          {draw(solids.filter((s) => s.depth >= here))}
        </svg>
        {rooms.map((r) => {
          const [x, y] = p(...labels[r.id])
          return (
            <button
              key={r.id}
              type="button"
              className="room-label"
              aria-pressed={room === r}
              style={{
                left: `clamp(3.9rem, ${((x - VIEW.x) / VIEW.w) * 100}%, calc(100% - 3.9rem))`,
                top: `${((y - VIEW.y) / VIEW.h) * 100}%`,
              }}
              onClick={() => go({ x: r.x + 3, y: r.y + 2 })}
            >
              {r.name}
            </button>
          )
        })}
      </div>
      <div className="room-card" aria-live="polite">
        {room ? (
          <>
            <h2>{room.name}</h2>
            <p>{room.text}</p>
            <a className="button" href={room.href}>
              {room.action}
            </a>
          </>
        ) : (
          <>
            <h2>Walk in</h2>
            <p>Pick a room or any spot on the floor to walk there.</p>
            <button
              type="button"
              className="button"
              onClick={() => {
                // This button goes away once you're inside, so hand the keyboard to the building
                root.current.focus({ preventScroll: true })
                go(START_ROOM)
              }}
            >
              Open the door
            </button>
          </>
        )}
      </div>
    </>
  )
}
