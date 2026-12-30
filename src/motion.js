export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Changes the page with the new one opening out of `from` (a link's rectangle) as a floor tile. See "Page change" in
// index.css. Browsers without view transitions just switch.
export const revealFrom = (from, update) => {
  if (!document.startViewTransition || prefersStill()) return update()
  const { innerWidth: w, innerHeight: h } = window
  const x = from ? from.x + from.width / 2 : w / 2
  const y = from ? from.y + from.height / 2 : h / 2
  const { style } = document.documentElement
  style.setProperty('--x', x + 'px')
  style.setProperty('--y', y + 'px')
  // Tiles are twice as wide as tall, so this is how far one must reach to cover the farthest corner
  style.setProperty('--reach', Math.max(x, w - x) + 2 * Math.max(y, h - y) + 'px')
  // `ready` rejects when a quick second click skips the animation, which is fine
  document.startViewTransition(update).ready.catch(() => {})
}

// Pointer dragging for mouse, touch and pen. `move` and `end` get the distance travelled in screen pixels and the
// time taken; a drag never also counts as a click. Text stays selectable. Give `el` `touch-pan-y` so it can't block page scrolling.
export const drag = (el, { start, move, end }) => {
  let from = null
  const travel = (e) => ({ x: e.clientX - from.x, y: e.clientY - from.y, ms: performance.now() - from.t })

  const onMove = (e) => {
    if (e.pointerId !== from.id) return
    const d = travel(e)
    if (!from.moved) {
      if (Math.hypot(d.x, d.y) < 5) return
      from.moved = true
      start?.()
    }
    move(d)
  }
  const stop = (e) => {
    if (e.pointerId !== from.id) return
    const { moved } = from
    const d = travel(e)
    unlisten()
    from = null
    if (!moved) return
    // The browser fires a click right after the release
    const swallow = (c) => {
      c.preventDefault()
      c.stopPropagation()
    }
    el.addEventListener('click', swallow, { capture: true, once: true })
    setTimeout(() => el.removeEventListener('click', swallow, { capture: true }))
    end({ ...d, cancelled: e.type === 'pointercancel' })
  }
  const unlisten = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)
  }
  const down = (e) => {
    if (from || e.button !== 0 || e.target.closest('input, a, h2, p')) return
    from = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
  }
  el.addEventListener('pointerdown', down)
  return () => {
    el.removeEventListener('pointerdown', down)
    unlisten()
  }
}
