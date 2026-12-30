import { useEffect, useRef } from 'react'
import { life, photo, slots } from '../content'
import { drag } from '../motion'

// Photos are matched to slots by file name, whatever their type
const files = import.meta.glob('../assets/life/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
})
const photos = Object.fromEntries(
  Object.entries(files).map(([path, src]) => [path.split('/').pop().split('.')[0].toLowerCase(), src]),
)
const shown = slots.filter((s) => import.meta.env.DEV || (photos[s.photo] && s.title))

let top = 0

// Cards can be picked up and moved around the board. Moving them is only for fun; everything reads in place.
function Card({ className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const at = { x: 0, y: 0 }
    let box, board
    const place = ({ x, y }) => ({
      x: Math.max(board.left - box.left, Math.min(board.right - box.right, x)) + at.x,
      y: Math.max(board.top - box.top, Math.min(board.bottom - box.bottom, y)) + at.y,
    })
    return drag(el, {
      start: () => {
        box = el.getBoundingClientRect()
        board = el.parentElement.getBoundingClientRect()
        // The last card picked up goes on top
        el.style.zIndex = ++top
        el.classList.add('held')
      },
      move: (d) => {
        const { x, y } = place(d)
        el.style.translate = `${x}px ${y}px`
      },
      end: (d) => {
        Object.assign(at, place(d))
        el.classList.remove('held')
      },
    })
  }, [])
  return (
    <article ref={ref} className={'card ' + className}>
      {children}
    </article>
  )
}

export default function Life() {
  return (
    <div className="life">
      <div className="wrap page-title">
        <h1>My Life</h1>
        <p>{life.intro}</p>
      </div>
      <div className="wrap board">
        {shown.length === 0 && (
          <Card className="photo">
            <img src={photo.src} alt={photo.alt} width="1206" height="1608" draggable="false" />
          </Card>
        )}
        {shown.map((slot) => (
          <Card key={slot.photo}>
            {photos[slot.photo] ? (
              <img src={photos[slot.photo]} alt={slot.alt ?? slot.title} loading="lazy" draggable="false" />
            ) : (
              <div className="empty">
                <b>{slot.photo}.jpg</b>
                goes here
              </div>
            )}
            <h2>{slot.title || slot.idea}</h2>
            <p>{slot.story || (import.meta.env.DEV && 'Your words go here.')}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
