import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { agentbox, robot } from './content'
import { revealFrom } from './motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Life from './components/Life'
import Experience from './components/Experience'
import Projects from './components/Projects'
import CaseFile from './components/CaseFile'
import Contact from './components/Contact'

const homeTitle = document.title
// The original job and project URLs are bookmarked, so keep them working.
const pages = {
  '#/work': { title: 'Experience', content: <Experience /> },
  '#/experience': { title: 'Projects', content: <Projects standalone />, current: '#projects' },
  '#/my-life': { title: 'My Life', content: <Life /> },
  '#about': { title: 'My Life', content: <Life />, current: '#/my-life' },
  ...Object.fromEntries(
    [robot, agentbox].map((project) => [
      '#/work/' + project.id,
      {
        title: project.name,
        current: '#projects',
        content: <CaseFile key={project.id} project={project} />,
      },
    ]),
  ),
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  // Rooms stay lit when you leave the building and come back
  const [opened, setOpened] = useState([])
  const page = pages[hash]
  const shown = useRef(null)
  useLayoutEffect(() => {
    let click = null
    const remember = (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      click = { hash: link.hash, rect: link.getBoundingClientRect(), at: e.timeStamp }
      // Remember the place in this history entry, so Back can return to it
      window.history.replaceState({ y: window.scrollY }, '')
      window.history.scrollRestoration = 'manual'
    }
    const change = (e) => {
      const next = window.location.hash
      // Links within a page just scroll
      if (pages[next] === shown.current) return setHash(next)
      // Stop a smooth scroll that is still running, or it carries over to the new page
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      // Back and forward have no click to grow from
      const from = click?.hash === next && e.timeStamp - click.at < 500 ? click.rect : null
      // The update runs a frame later, when a quick second click may already have moved on
      revealFrom(from, () => flushSync(() => setHash(window.location.hash)))
    }
    window.addEventListener('click', remember, true)
    window.addEventListener('hashchange', change)
    return () => {
      window.removeEventListener('click', remember, true)
      window.removeEventListener('hashchange', change)
    }
  }, [])
  useLayoutEffect(() => {
    document.title = page ? page.title + ' · Vian Chen' : homeTitle
    const first = shown.current === null
    const y = first ? undefined : window.history.state?.y
    const behavior = shown.current === page ? 'auto' : 'instant'
    shown.current = page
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
  }, [hash, page])

  return (
    <>
      <Navbar key={hash} current={page?.current ?? hash} />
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
