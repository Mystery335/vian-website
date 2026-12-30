import { useEffect, useRef, useState } from 'react'
import { links, nav } from '../content'

// `current` is the href of the open page's link, if it has one
const Navbar = ({ current }) => {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 56rem)')
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [open])

  // Contact and the skip link belong to every page. They scroll without changing the address.
  const navigate = (e) => {
    close()
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const { hash } = e.currentTarget
    if (hash === '#main' || hash === '#contact') {
      e.preventDefault()
      const target = document.getElementById(hash.slice(1))
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }
  }

  return (
    <>
      <a className="skip" href="#main" onClick={navigate}>
        Skip to content
      </a>
      <header
        className="masthead"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close()
        }}
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            close()
            toggle.current.focus()
          }
        }}
      >
        <nav className="wrap" aria-label="Main">
          <a className="logo" href="/" onClick={close}>
            Vian Chen
          </a>
          <button
            ref={toggle}
            type="button"
            id="menu"
            aria-expanded={open}
            aria-controls="links"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <div id="links" className={open ? 'open' : ''}>
            {nav.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={current === href ? 'page' : undefined}
                onClick={navigate}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="resume" href={links.resume} target="_blank" rel="noopener noreferrer" onClick={close}>
            Résumé
          </a>
        </nav>
      </header>
    </>
  )
}
export default Navbar
