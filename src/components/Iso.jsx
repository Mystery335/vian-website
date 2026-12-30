import { pts } from '../iso'

const shade = (c, amount) => `color-mix(in srgb, ${c} ${amount}%, #0b1636)`

export const Flat = ({ x, y, z = 0, w, d, c, ...rest }) => (
  <polygon points={pts([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z])} fill={c} {...rest} />
)
// Upright panels: Front faces down-left, Side faces down-right
export const Front = ({ x, y, z = 0, w, h, c, ...rest }) => (
  <polygon points={pts([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h])} fill={c} {...rest} />
)
export const Side = ({ x, y, z = 0, d, h, c, ...rest }) => (
  <polygon points={pts([x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h])} fill={c} {...rest} />
)
export const Box = ({ x, y, z = 0, w, d, h, c }) => (
  <>
    <Front x={x} y={y + d} z={z} w={w} h={h} c={shade(c, 86)} />
    <Side x={x + w} y={y} z={z} d={d} h={h} c={shade(c, 68)} />
    <Flat x={x} y={y} z={z + h} w={w} d={d} c={c} />
  </>
)
