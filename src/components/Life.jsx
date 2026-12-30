import { life, photo, slots } from '../content'

// Photos are matched to slots by file name, whatever their type
const files = import.meta.glob('../assets/life/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
})
const photos = Object.fromEntries(
  Object.entries(files).map(([path, src]) => [path.split('/').pop().split('.')[0].toLowerCase(), src]),
)
const shown = slots.filter((s) => import.meta.env.DEV || (photos[s.photo] && s.title))

export default function Life() {
  return (
    <div className="life">
      <div className="wrap page-title">
        <h1>My Life</h1>
        <p>{life.intro}</p>
      </div>
      <div className="wrap board">
        {shown.length === 0 && (
          <article className="card photo">
            <img src={photo.src} alt={photo.alt} width="1206" height="1608" />
          </article>
        )}
        {shown.map((slot) => (
          <article className="card" key={slot.photo}>
            {photos[slot.photo] ? (
              <img src={photos[slot.photo]} alt={slot.alt ?? slot.title} loading="lazy" />
            ) : (
              <div className="empty">
                <b>{slot.photo}.jpg</b>
                goes here
              </div>
            )}
            <h2>{slot.title || slot.idea}</h2>
            <p>{slot.story || (import.meta.env.DEV && 'Your words go here.')}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
