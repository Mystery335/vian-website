import { p, PRINTERS, shift } from '../iso'
import { Box, Flat, Front } from './Iso'

const BED = 1.3

function Printer({ x, printed, spotted }) {
  return (
    <>
      <Box x={x} y={0} w={2.4} d={2} h={BED} c="#12224a" />
      <Box x={x + 0.1} y={0} z={BED} w={0.2} d={0.2} h={2.1} c="#33426f" />
      <Box x={x + 2.1} y={0} z={BED} w={0.2} d={0.2} h={2.1} c="#33426f" />
      <Box x={x + 0.1} y={0} z={BED + 2} w={2.2} d={0.3} h={0.25} c="#33426f" />
      <Box x={x + 0.9} y={0.2} z={BED + 1.6} w={0.5} d={0.4} h={0.6} c="#ef5b2a" />
      <Flat x={x + 0.3} y={0.4} z={BED + 0.01} w={1.8} d={1.4} c="#7d8cc0" />
      {!printed && <Box x={x + 0.8} y={0.7} z={BED + 0.02} w={0.8} d={0.8} h={0.25} c="#ef5b2a" />}
      <Front x={x + 0.8} y={2.01} z={0.25} w={0.8} h={0.8} c={spotted ? '#2ee07d' : '#fff'} />
      <Front x={x + 0.89} y={2.02} z={0.34} w={0.62} h={0.62} c="#0b1636" />
      <Front x={x + 1} y={2.03} z={0.45} w={0.2} h={0.2} c="#fff" />
      <Front x={x + 1.2} y={2.03} z={0.65} w={0.2} h={0.2} c="#fff" />
    </>
  )
}

const line = (...points) => 'M' + points.map((c) => p(...c).join(' ')).join('L')
const BLUE = '#3557d6'
const INNER = '#5f7ee6'
const BLACK = '#414a66'

// The gripper's two plates, drawn before the print that rests on them
const Plates = () => (
  <>
    <Box x={0.75} y={2.2} z={0.42} w={0.28} d={0.9} h={0.08} c={BLACK} />
    <Box x={1.37} y={2.2} z={0.42} w={0.28} d={0.9} h={0.08} c={BLACK} />
  </>
)

// Drawn from a photo of the real robot: a low base full of electronics, a tall blue mast in two stages held up by
// cables, and a boom with a black gripper. `arms` moves everything that rides on the elevator.
function Robot({ arms }) {
  const holes = { stroke: '#14234d', strokeWidth: 3, strokeLinecap: 'round', strokeDasharray: '0.1 8' }
  const cable = { stroke: '#5b6785', strokeWidth: 2 }
  return (
    <>
      <g className="glide" style={arms}>
        <Box x={0.65} y={3.1} z={0.4} w={1.1} d={0.3} h={0.42} c={BLACK} />
      </g>
      {[
        [0.15, 3.75],
        [1.95, 3.75],
        [0.15, 5.35],
        [1.95, 5.35],
      ].map(([x, y]) => (
        <Box key={x + '-' + y} x={x} y={y} z={0} w={0.3} d={0.4} h={0.3} c="#0b1636" />
      ))}
      <Box x={0.2} y={3.75} z={0.14} w={2} d={2} h={0.26} c="#33426f" />
      <path
        d={line([0.3, 3.85, 0.4], [0.55, 4.6, 2.7]) + line([2.1, 3.85, 0.4], [1.85, 4.6, 2.7])}
        {...cable}
      />
      <g className="glide" style={arms}>
        <Box x={0.9} y={3.4} z={0.5} w={0.6} d={1.17} h={0.34} c={BLUE} />
        <Box x={1.51} y={3.6} z={0.54} w={0.06} d={0.3} h={0.26} c="#ef5b2a" />
      </g>
      <Box x={0.48} y={4.55} z={0.4} w={0.2} d={0.24} h={2.4} c={BLUE} />
      <Box x={0.68} y={4.55} z={0.4} w={1.04} d={0.24} h={0.1} c={BLUE} />
      {/* The inner stage slides between the two posts, and the boom is bolted to its lower bar */}
      <g className="glide" style={arms}>
        <Box x={0.68} y={4.57} z={0.5} w={0.16} d={0.2} h={2.7} c={INNER} />
        <Box x={0.84} y={4.57} z={0.5} w={0.72} d={0.2} h={0.34} c={INNER} />
        <Box x={1.56} y={4.57} z={0.5} w={0.16} d={0.2} h={2.7} c={INNER} />
        <Box x={0.68} y={4.57} z={3.2} w={1.04} d={0.2} h={0.16} c={INNER} />
      </g>
      <Box x={1.72} y={4.55} z={0.4} w={0.2} d={0.24} h={2.4} c={BLUE} />
      <path
        d={line([0.58, 4.8, 0.55], [0.58, 4.8, 2.75]) + line([1.82, 4.8, 0.55], [1.82, 4.8, 2.75])}
        {...holes}
      />
      <path
        d={line([0.3, 5.65, 0.4], [0.5, 4.8, 2.7]) + line([2.1, 5.65, 0.4], [1.9, 4.8, 2.7])}
        {...cable}
      />
      <Box x={0.46} y={4.79} z={2.5} w={0.42} d={0.06} h={0.2} c="#dfebfa" />
      <Box x={1.52} y={4.79} z={2.5} w={0.42} d={0.06} h={0.2} c="#dfebfa" />
      <Box x={0.45} y={5.05} z={0.4} w={0.5} d={0.4} h={0.16} c="#fff" />
      <Box x={1.2} y={5} z={0.4} w={0.6} d={0.45} h={0.12} c="#0b1636" />
      <Front x={1.3} y={5.46} z={0.43} w={0.16} h={0.07} c="#8dffb0" />
    </>
  )
}

// phase: 'drive', 'lift', 'reach' or 'carry'
export default function RobotScene({ at, target, phase, spotted, missed, dragging }) {
  const held = phase === 'carry'
  // The mast lifts the gripper to the bed, then the robot drives in and backs out with the part.
  const body = shift(0, phase === 'reach' ? -1.6 : 0)
  const arms = shift(0, 0, phase === 'drive' ? 0 : BED - 0.4)
  const part = (y, z) => <Box x={0.8} y={y} z={z} w={0.8} d={0.8} h={0.8} c="#ef5b2a" />
  const ride = (children) => (
    <g className={dragging ? undefined : 'glide'} style={shift(at, 0)}>
      <g className={missed ? 'shake' : undefined}>
        <g className="glide" style={body}>
          {children}
        </g>
      </g>
    </g>
  )
  return (
    <svg className="scene" viewBox="-290 -140 830 550" fill="none" aria-hidden="true">
      <Box x={0} y={-0.6} z={-0.4} w={12.4} d={7.2} h={0.4} c="#dfebfa" />
      <Flat x={0.3} y={5.05} w={11.8} d={0.12} c="#a9c3f1" />
      <Flat x={0.3} y={4.05} w={11.8} d={0.12} c="#a9c3f1" />
      {PRINTERS.map((x, i) => (
        <Printer key={x} x={x} printed={i === target} spotted={spotted && i === target} />
      ))}
      {ride(
        <g className="glide" style={arms}>
          <Plates />
        </g>,
      )}
      {held ? (
        ride(
          <g className="glide" style={arms}>
            {part(2.3, 0.5)}
          </g>,
        )
      ) : (
        <g style={shift(PRINTERS[target], 0)}>{part(0.7, BED + 0.02)}</g>
      )}
      {ride(<Robot arms={arms} />)}
    </svg>
  )
}
