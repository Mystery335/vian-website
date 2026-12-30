import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { agentbox, robot } from './content'
import { revealFrom } from './motion'
import { pages } from './pages'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Life from './components/Life'
import Experience from './components/Experience'
import Projects from './components/Projects'
import CaseFile from './components/CaseFile'
import Contact from './components/Contact'

// Home isn't listed: it shows the building and the projects
const contents = {
  '/work': { content: <Experience /> },
  '/my-life': { content: <Life /> },
  ...Object.fromEntries(
    [robot, agentbox].map((project) => [
      '/work/' + project.id,
      { current: '/#projects', content: <CaseFile key={project.id} project={project} /> },
    ]),
  ),
}
const missing = {
  content: (
    <div className="wrap page-title">
      <h1>Page not found</h1>
      <p>There’s nothing at this address.</p>
      <div className="buttons">
        <a className="button" href="/">
          Go to the home page
        </a>
      </div>
    </div>
  ),
}
const pageAt = (path) => (path === '/' ? undefined : (contents[path] ?? missing))

const here = () => ({
  path: window.location.pathname.replace(/(.)\/$/, '$1'),
  hash: window.location.hash,
})

// Scrolls to where the address points, or back to the place this history entry remembers
const settle = (hash, { first = false, behavior = 'auto' } = {}) => {
  const y = first ? undefined : window.history.state?.y
  const anchor = ['#projects', '#contact'].includes(hash) && document.getElementById(hash.slice(1))
  if (y !== undefined) {
    document.getElementById('main').focus({ preventScroll: true })
    window.scrollTo({ top: y, behavior })
  } else if (anchor) {
    anchor.focus({ preventScroll: true })
    anchor.scrollIntoView({ behavior })
  } else {
    window.scrollTo({ top: 0, behavior })
    if (!first) document.getElementById('main').focus({ preventScroll: true })
  }
}

export default function App() {
  const [{ path, hash }, setPlace] = useState(here)
  // Rooms stay lit when you leave the building and come back
  const [opened, setOpened] = useState([])
  const page = pageAt(path)
  const shown = useRef(null)
  useLayoutEffect(() => {
    // `from` is the clicked link's rectangle. Back and forward have none.
    const change = (from) => {
      const next = here()
      // Links within a page just scroll
      if (pageAt(next.path) === shown.current) return setPlace(next)
      // Stop a smooth scroll that is still running, or it carries over to the new page
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      // The update runs a frame later, when a quick second click may already have moved on
      revealFrom(from, () => flushSync(() => setPlace(here())))
    }
    const click = (e) => {
      const link = e.target.closest('a[href^="/"]')
      if (!link || link.target || e.defaultPrevented || e.button) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (link.href === window.location.href) {
        window.history.replaceState(null, '')
        return settle(link.hash)
      }
      // Remember the place in this history entry, so Back can return to it
      window.history.replaceState({ y: window.scrollY }, '')
      window.history.scrollRestoration = 'manual'
      window.history.pushState(null, '', link.href)
      change(link.getBoundingClientRect())
    }
    const back = () => change(null)
    window.addEventListener('click', click)
    window.addEventListener('popstate', back)
    return () => {
      window.removeEventListener('click', click)
      window.removeEventListener('popstate', back)
    }
  }, [])
  useLayoutEffect(() => {
    document.title = pages[path]?.title ?? 'Page not found · Vian Chen'
    const first = shown.current === null
    const behavior = shown.current === page ? 'auto' : 'instant'
    shown.current = page
    settle(hash, { first, behavior })
  }, [path, hash, page])

  return (
    <>
      <Navbar key={path + hash} current={page?.current ?? path + hash} />
      <main tabIndex={-1} id="main">
        {page?.content ?? (
          <>
            <Hero opened={opened} onOpen={setOpened} />
            <Projects />
          </>
        )}
      </main>
      <Contact />
    </>
  )
}
