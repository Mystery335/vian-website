import { p } from '../iso'
import { Box, Front, Side } from './Iso'

const art = {
  // A board of cards
  blueprint: (
    <>
      <Box x={0} y={0} z={0} w={6} d={0.4} h={4} c="#3557d6" />
      {[0.3, 2.2, 4.1].map((x, i) => (
        <g key={x}>
          <Front x={x} y={0.41} z={0.3} w={1.6} h={3.4} c="#22398f" />
          {[2.7, 1.7, 0.7].slice(0, 3 - i).map((z, j) => (
            <Front
              key={z}
              className="lift"
              x={x + 0.15}
              y={0.42}
              z={z}
              w={1.3}
              h={0.8}
              c={['#ffb38f', '#fff', '#ef5b2a'][(i + j) % 3]}
            />
          ))}
        </g>
      ))}
    </>
  ),
  // One host towers over the other ten
  traffic: (
    <>
      <Box x={0} y={0} z={-0.3} w={6} d={4} h={0.3} c="#fff" />
      {Array.from({ length: 11 }, (_, i) => {
        const big = i === 5
        return (
          <g key={i} className={big ? 'lift' : undefined}>
            <Box
              x={0.4 + (i % 4) * 1.4}
              y={0.4 + Math.floor(i / 4) * 1.2}
              w={0.8}
              d={0.7}
              h={big ? 4 : 0.18}
              c={big ? '#ef5b2a' : '#3557d6'}
            />
          </g>
        )
      })}
    </>
  ),
  // Three networks around a firewall
  'home-lab': (
    <>
      <path
        d={`M${p(3, 3)}L${p(0.9, 0.9)}M${p(3, 3)}L${p(6, 1.2)}M${p(3, 3)}L${p(1.2, 6)}`}
        stroke="#12224a"
        strokeWidth="6"
        strokeDasharray="4 12"
        strokeLinecap="round"
      />
      <Box x={0} y={0} z={0} w={1.7} d={1.7} h={0.3} c="#fff" />
      <Box x={0.5} y={0.5} z={0.3} w={0.8} d={0.8} h={1} c="#7fa4ff" />
      <Box x={5.2} y={0.4} z={0} w={1.7} d={1.7} h={0.3} c="#fff" />
      <Box x={5.7} y={0.9} z={0.3} w={0.8} d={0.8} h={1} c="#ef5b2a" />
      <Box x={0.4} y={5.2} z={0} w={1.7} d={1.7} h={0.3} c="#fff" />
      <Box x={0.9} y={5.7} z={0.3} w={0.8} d={0.8} h={1} c="#3557d6" />
      <g className="lift">
        <Box x={2.2} y={2.2} z={0} w={1.7} d={1.7} h={1.7} c="#12224a" />
        <Front x={2.75} y={3.91} z={0.45} w={0.6} h={0.55} c="#ffb38f" />
        <Side x={3.91} y={2.6} z={0.7} d={0.9} h={0.2} c="#8dffb0" />
      </g>
    </>
  ),
  // A browser window
  acm: (
    <>
      <Box x={0} y={0} z={0} w={6} d={0.3} h={4.2} c="#fff" />
      <Front x={0} y={0.31} z={3.6} w={6} h={0.6} c="#12224a" />
      {['#ff5747', '#ffb38f', '#4dff94'].map((c, i) => (
        <Front key={c} x={0.25 + i * 0.4} y={0.32} z={3.8} w={0.22} h={0.22} c={c} />
      ))}
      <Front className="lift" x={0.4} y={0.32} z={1.9} w={5.2} h={1.4} c="#7fa4ff" />
      {[0.4, 2.25, 4.1].map((x) => (
        <Front key={x} x={x} y={0.32} z={0.4} w={1.5} h={1.1} c="#c3d8f7" />
      ))}
    </>
  ),
  siemens: (
    <>
      <Box x={2.4} y={0} z={0} w={1.2} d={1.2} h={0.15} c="#33426f" />
      <Box x={2.8} y={0.1} z={0.15} w={0.4} d={0.2} h={0.25} c="#33426f" />
      <Box x={0} y={0} z={0.4} w={6} d={0.4} h={3.8} c="#12224a" />
      <Front x={0.25} y={0.41} z={0.65} w={5.5} h={3.3} c="#3557d6" />
      <Front x={0.6} y={0.42} z={3.1} w={3.6} h={0.5} c="#fff" />
      <Front x={4.4} y={0.42} z={3.1} w={1} h={0.5} c="#ffb38f" />
      {[2.35, 1.65, 0.95].map((z, i) => (
        <g key={z}>
          <Front x={0.6} y={0.42} z={z} w={0.45} h={0.45} c="#c3d8f7" />
          <Front x={1.25} y={0.42} z={z + 0.12} w={2.4 - i * 0.4} h={0.22} c="#fff" />
          <Front className="lift" x={4.6} y={0.42} z={z} w={0.8} h={0.42} c="#ef5b2a" />
        </g>
      ))}
    </>
  ),
  utsa: (
    <>
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3].map((col) => (
          <g key={row + '-' + col} className={row === 1 && col === 2 ? 'lift' : undefined}>
            <Box
              x={col * 1.5}
              y={row * 1.7}
              w={1.1}
              d={1.2}
              h={1.5}
              c={row === 1 && col === 2 ? '#ef5b2a' : '#33426f'}
            />
            <Side x={col * 1.5 + 1.11} y={row * 1.7 + 0.2} z={1} d={0.8} h={0.25} c="#8dffb0" />
            <Front x={col * 1.5 + 0.2} y={row * 1.7 + 1.21} z={0.25} w={0.7} h={0.18} c="#0b1636" />
            <Front x={col * 1.5 + 0.2} y={row * 1.7 + 1.21} z={0.6} w={0.7} h={0.18} c="#0b1636" />
          </g>
        )),
      )}
    </>
  ),
  camera: (
    <>
      <Box x={2.4} y={2.1} z={0} w={0.6} d={0.6} h={1.2} c="#7d8cc0" />
      <Box x={1} y={1.6} z={1.2} w={3.6} d={1.6} h={2} c="#33426f" />
      <Box x={4.6} y={1.9} z={1.6} w={0.8} d={1} h={1.1} c="#12224a" />
      <Side x={5.41} y={2.05} z={1.75} d={0.7} h={0.8} c="#bde2f1" />
      <Front className="blink" x={1.4} y={3.21} z={2.5} w={0.4} h={0.35} c="#ff5747" />
      <Box x={1.6} y={2} z={3.2} w={1.8} d={0.5} h={0.3} c="#12224a" />
    </>
  ),
  books: (
    <>
      <Box x={0.2} y={0.4} z={0} w={4.4} d={3} h={0.7} c="#3557d6" />
      <Box x={0.5} y={0.6} z={0.7} w={4} d={2.8} h={0.6} c="#ffb38f" />
      <Box x={0} y={0.3} z={1.3} w={4.4} d={3} h={0.8} c="#ef5b2a" />
      <Box x={0.6} y={0.7} z={2.1} w={3.6} d={2.6} h={0.5} c="#7fa4ff" />
    </>
  ),
  certs: (
    <>
      {['#3557d6', '#ef5b2a', '#7fa4ff'].map((c, i) => (
        <g key={c}>
          <Front x={0.2 + i * 1.1} y={0.6 + i * 1.2} z={0} w={3} h={2.2} c={['#fff', '#ffc9b0', '#fff'][i]} />
          <Front x={0.45 + i * 1.1} y={0.61 + i * 1.2} z={1.55} w={1.7} h={0.3} c="#12224a" />
          <Front x={0.45 + i * 1.1} y={0.61 + i * 1.2} z={0.35} w={0.7} h={0.7} c={c} />
        </g>
      ))}
    </>
  ),
}

// Each drawing's own bounds
const views = {
  blueprint: '-60 -190 350 340',
  traffic: '-190 -130 460 360',
  'home-lab': '-280 -70 560 270',
  acm: '-60 -190 350 340',
  siemens: '-60 -190 350 350',
  utsa: '-200 -90 440 310',
  camera: '-125 -105 290 280',
  books: '-160 -110 360 290',
  certs: '-95 -90 290 280',
}

export default function Art({ id }) {
  return (
    <svg className="art" viewBox={views[id]} fill="none" aria-hidden="true">
      {art[id]}
    </svg>
  )
}
