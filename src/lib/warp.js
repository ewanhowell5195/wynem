const outside = (u, v) => Math.max(-u, u - 1, -v, v - 1)

export function warp(source, target, [[ax, ay], [bx, by], [cx, cy], [dx, dy]]) {
  const from = new Uint32Array(source.data.buffer)
  const to = new Uint32Array(target.data.buffer)
  const { width: columns, height: rows } = source
  const { width, height } = target
  const ex = bx - ax
  const ey = by - ay
  const fx = dx - ax
  const fy = dy - ay
  const gx = ax - bx + cx - dx
  const gy = ay - by + cy - dy
  const a = gx * fy - gy * fx

  function findU(hx, hy, v) {
    const px = ex + gx * v
    const py = ey + gy * v
    return Math.abs(px) > Math.abs(py) ? (hx - fx * v) / px : (hy - fy * v) / py
  }

  for (let y = 0; y < height; y++) {
    const hy = y + .5 - ay
    for (let x = 0; x < width; x++) {
      const hx = x + .5 - ax
      const b = ex * fy - ey * fx + hx * gy - hy * gx
      const root = Math.sqrt(Math.max(0, b * b - 4 * a * (hx * ey - hy * ex)))
      const q = -.5 * (b < 0 ? b - root : b + root)
      let v = (hx * ey - hy * ex) / q
      let u = findU(hx, hy, v)
      const otherV = q / a
      const otherU = findU(hx, hy, otherV)
      if (outside(otherU, otherV) < outside(u, v)) {
        u = otherU
        v = otherV
      }
      const column = Math.max(0, Math.min(columns - 1, u * columns | 0))
      const row = Math.max(0, Math.min(rows - 1, v * rows | 0))
      to[y * width + x] = from[row * columns + column]
    }
  }
}
