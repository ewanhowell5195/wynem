const radians = degrees => degrees * Math.PI / 180

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export function rotate(x, y, degrees) {
  const cos = Math.cos(radians(degrees))
  const sin = Math.sin(radians(degrees))
  return [x * cos - y * sin, x * sin + y * cos]
}

export function toBox({ type, coords }) {
  if (type === "simple") return { x: coords[0] + coords[2] / 2, y: coords[1] + coords[3] / 2, w: coords[2], h: coords[3], r: 0 }
  if (type === "rotated") return { x: coords[0], y: coords[1], w: coords[2], h: coords[3], r: coords[4] }
  const xs = coords.filter((e, i) => i % 2 === 0)
  const ys = coords.filter((e, i) => i % 2)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  return { x: (left + right) / 2, y: (top + bottom) / 2, w: Math.max(1, right - left), h: Math.max(1, bottom - top), r: 0 }
}

function withBox(area, { x, y, w, h, r }) {
  if (r) return Object.assign({}, area, { type: "rotated", coords: [Math.round(x * 2) / 2, Math.round(y * 2) / 2, w, h, r] })
  return Object.assign({}, area, { type: "simple", coords: [Math.round(x - w / 2), Math.round(y - h / 2), w, h] })
}

function snapped({ x, y, w, h, r }) {
  return { x: Math.round(x - w / 2) + w / 2, y: Math.round(y - h / 2) + h / 2, w, h, r }
}

function boxCorners({ x, y, w, h, r }) {
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([hx, hy]) => {
    const [dx, dy] = rotate(hx * w / 2, hy * h / 2, r)
    return [x + dx, y + dy]
  })
}

export function areaCorners(area) {
  if (isDistorted(area)) return [0, 2, 4, 6].map(i => area.coords.slice(i, i + 2))
  return boxCorners(toBox(area))
}

export const isDistorted = area => area.type === "perspective"

export function setDistorted(area, distorted) {
  if (isDistorted(area) === distorted) return area
  const box = toBox(area)
  return distorted ? Object.assign({}, area, { type: "perspective", coords: boxCorners(box).flat().map(Math.round) }) : withBox(area, box)
}

export function boxValues(area) {
  const { x, y, w, h, r } = toBox(area)
  return [x - w / 2, y - h / 2, w, h, r]
}

export function setBoxValue(area, index, value) {
  const [left, top, w, h, r] = boxValues(area).with(index, index === 4 ? value : Math.round(value))
  return withBox(area, { x: left + w / 2, y: top + h / 2, w, h, r })
}

export function scaleArea(area, sx, sy) {
  if (sx === 1 && sy === 1) return area
  if (isDistorted(area)) return Object.assign({}, area, { coords: area.coords.map((value, i) => Math.round(value * (i % 2 ? sy : sx))) })
  const { x, y, w, h, r } = toBox(area)
  return withBox(area, snapped({ x: x * sx, y: y * sy, w: Math.max(1, Math.round(w * sx)), h: Math.max(1, Math.round(h * sy)), r }))
}

export function moveArea(area, dx, dy, { width, height }) {
  const moved = isDistorted(area) ? area.coords.length : 2
  const allowed = (delta, axis, size) => {
    const values = area.coords.slice(0, moved).filter((e, i) => i % 2 === axis)
    return clamp(Math.round(delta), -size - Math.min(...values), size * 2 - Math.max(...values))
  }
  const by = [allowed(dx, 0, width), allowed(dy, 1, height)]
  return Object.assign({}, area, { coords: area.coords.map((value, i) => i < moved ? value + by[i % 2] : value) })
}

export function resizeArea(area, [hx, hy], dx, dy, { width, height }) {
  const box = toBox(area)
  const [lx, ly] = rotate(dx, dy, -box.r)
  let w = box.w + hx * lx
  let h = box.h + hy * ly
  if (hx && hy) {
    const scale = clamp((w * box.w + h * box.h) / (box.w ** 2 + box.h ** 2), 1 / Math.min(box.w, box.h), Math.min(width * 2 / box.w, height * 2 / box.h))
    w = box.w * scale
    h = box.h * scale
  }
  w = clamp(Math.round(w), 1, width * 2)
  h = clamp(Math.round(h), 1, height * 2)
  const [mx, my] = rotate(hx * (w - box.w) / 2, hy * (h - box.h) / 2, box.r)
  return withBox(area, snapped({ x: box.x + mx, y: box.y + my, w, h, r: box.r }))
}

export function resetStretch(area, [hx], { width, height }) {
  const box = toBox(area)
  if (hx) box.w = clamp(Math.round(box.h * width / height), 1, width * 2)
  else box.h = clamp(Math.round(box.w * height / width), 1, height * 2)
  return withBox(area, snapped(box))
}

export const resetRotation = area => setBoxValue(area, 4, 0)

export function resetCorner(area, corner, size) {
  const [xFrom, yFrom] = corner % 2 ? [(corner + 1) % 4, corner - 1] : [(corner + 3) % 4, corner + 1]
  return placeCorner(area, corner, area.coords[xFrom * 2], area.coords[yFrom * 2 + 1], size)
}

export function rotateArea(area, degrees, snap) {
  const step = snap ? 15 : 1
  const turned = Math.round((toBox(area).r + degrees) / step) * step
  return setBoxValue(area, 4, ((turned + 180) % 360 + 360) % 360 - 180)
}

const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])

const turns = corners => corners.map((corner, i) => turn(corner, corners[(i + 1) % 4], corners[(i + 2) % 4]))

const isConvex = corners => turns(corners).every((e, i, all) => e * all[0] > 0)

function placeCorner(area, corner, x, y, { width, height }) {
  return Object.assign({}, area, { coords: area.coords.with(corner * 2, clamp(Math.round(x), -width, width * 2)).with(corner * 2 + 1, clamp(Math.round(y), -height, height * 2)) })
}

export const moveCorner = (area, corner, dx, dy, size) => placeCorner(area, corner, area.coords[corner * 2] + dx, area.coords[corner * 2 + 1] + dy, size)

export function quadTransform(corners, size) {
  if (!isConvex(corners)) return
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners
  const [ax, ay] = [x1 - x2, y1 - y2]
  const [bx, by] = [x3 - x2, y3 - y2]
  const [cx, cy] = [x0 - x1 + x2 - x3, y0 - y1 + y2 - y3]
  const divisor = ax * by - bx * ay
  if (Math.abs(divisor) < 1e-6) return
  const g = (cx * by - bx * cy) / divisor
  const h = (ax * cy - cx * ay) / divisor
  const across = [x1 - x0 + g * x1, y1 - y0 + g * y1, 0, g].map(e => e / size)
  const down = [x3 - x0 + h * x3, y3 - y0 + h * y3, 0, h].map(e => e / size)
  return `matrix3d(${across.concat(down, [0, 0, 1, 0, x0, y0, 0, 1]).map(e => e.toFixed(10)).join()})`
}
