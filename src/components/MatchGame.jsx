import { useState } from 'react'
import { p } from '../iso'
import { Box, Flat, Front } from './Iso'

// A toy payroll program: $20 an hour, and time and a half after 40 hours. The buggy rewrite forgets the overtime.
const RATE = 20
const original = (hours) => hours * RATE + Math.max(0, hours - 40) * RATE * 0.5
const buggy = (hours) => hours * RATE

// Lettering that lies on an upright, front-facing panel
function Sign({ x, y, z, size, fill, children }) {
  const [a, b] = p(x, y, z)
  return (
    <text
      transform={`matrix(1 .5 0 1 ${a} ${b})`}
      fontSize={size}
      fontWeight="800"
      textAnchor="middle"
      dominantBaseline="central"
      fill={fill}
    >
      {children}
    </text>
  )
}

function OldComputer({ value }) {
  return (
    <>
      <Box x={0} y={0} z={0} w={3.6} d={2.4} h={0.7} c="#e6d3ad" />
      <Front x={0.3} y={2.41} z={0.32} w={1.3} h={0.1} c="#0f1a3a" />
      <Front x={2.9} y={2.41} z={0.25} w={0.3} h={0.2} c="#ef5b2a" />
      <Box x={0.25} y={0.3} z={0.7} w={3.1} d={1.8} h={2.6} c="#f1e1c0" />
      <Front x={0.5} y={2.11} z={1.05} w={2.6} h={1.95} c="#8a7a59" />
      <Front x={0.65} y={2.12} z={1.2} w={2.3} h={1.65} c="#0d2b1d" />
      <Sign x={1.8} y={2.12} z={2.02} size={32} fill="#fff">
        ${value}
      </Sign>
      <Box x={0.3} y={2.9} z={0} w={3} d={1} h={0.22} c="#e6d3ad" />
      <Flat x={0.5} y={3.05} z={0.23} w={2.6} d={0.7} c="#8a7a59" />
    </>
  )
}

function NewComputer({ value }) {
  return (
    <>
      <Box x={8.4} y={0.8} z={0} w={1.6} d={1} h={0.12} c="#c3cbea" />
      <Box x={9} y={1.1} z={0.12} w={0.4} d={0.2} h={0.9} c="#c3cbea" />
      <Box x={7.3} y={1.3} z={0.85} w={3.8} d={0.16} h={2.5} c="#26366b" />
      <Front x={7.42} y={1.47} z={0.97} w={3.56} h={2.26} c="#fff" />
      <Front x={7.42} y={1.48} z={2.9} w={3.56} h={0.33} c="#3557d6" />
      <Sign x={9.2} y={1.48} z={1.95} size={36} fill="#0f1a3a">
        ${value}
      </Sign>
      <Box x={7.7} y={2.9} z={0} w={2.8} d={0.9} h={0.1} c="#a9c3f1" />
    </>
  )
}

export default function MatchGame() {
  const [hours, setHours] = useState(38)
  const [bug, setBug] = useState(false)
  const before = original(hours)
  const after = bug ? buggy(hours) : before
  const match = before === after
  const [cx, cy] = p(5.7, 2, 0.55)

  return (
    <div className="game">
      <svg
        className="scene"
        viewBox="-200 -150 690 510"
        fill="none"
        aria-hidden="true"
        strokeLinejoin="round"
      >
        <Box x={-0.4} y={-0.4} z={-0.4} w={11.9} d={4.8} h={0.4} c="#fff" />
        <path
          className="cable"
          d={`M${p(3.6, 2)}L${p(5.7, 2)}M${p(8.4, 2)}L${p(5.7, 2)}`}
          stroke={match ? '#7fa4ff' : '#ef5b2a'}
          strokeWidth="9"
          strokeDasharray="14 9"
        />
        <OldComputer value={before} />
        <g transform={`translate(${cx} ${cy})`} strokeWidth="8" strokeLinecap="round">
          <circle cy="7" r="38" fill={match ? '#0b1636' : '#a63d1c'} />
          <circle r="38" fill={match ? '#14234d' : '#ef5b2a'} />
          <path
            d={match ? 'M-15-8H15M-15 9H15' : 'M-15-8H15M-15 9H15M11-22L-11 23'}
            stroke={match ? '#fff' : '#0f1a3a'}
          />
        </g>
        <NewComputer value={after} />
      </svg>
      <p className="status" aria-live="polite">
        {match
          ? bug
            ? `Both say $${before}, so the bug is still hiding. Try more hours.`
            : `The old program and the rewrite both say $${before}. They match.`
          : `Caught it. The old program says $${before} and the rewrite says $${after}. It forgot overtime.`}
      </p>
      <label className="hours">
        <span>{hours} hours worked</span>
        <input
          type="range"
          min="30"
          max="50"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        />
      </label>
      <button type="button" className="button" aria-pressed={bug} onClick={() => setBug(!bug)}>
        {bug ? 'Fix the rewrite' : 'Put a bug in the rewrite'}
      </button>
    </div>
  )
}
