// Isometric projection shared by every drawing on the site. x runs down-right, y runs down-left, z is up.
export const U = 40
export const p = (x, y, z = 0) => [(x - y) * U, ((x + y) * U) / 2 - z * U]
export const pts = (...corners) => corners.map((c) => p(...c).join()).join(' ')
export const shift = (x, y, z = 0) => {
  const [a, b] = p(x, y, z)
  return { transform: `translate(${a}px, ${b}px)` }
}

// RoboRowdy's printers sit 4 units apart. The robot lines up with one when its position equals that printer's.
export const PRINTERS = [1, 5, 9]
export const RAIL = 10
