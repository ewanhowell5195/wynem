const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
const maxColours = 1024
const units = [255, 85, 17, 1]

const unzigzag = value => value & 1 ? -(value + 1) / 2 : value / 2

const transforms = [
  (r, g, b) => [r, g, b],
  (r, first, second) => [r, r + first, r + first + second],
  (g, first, second) => [g + first, g, g + second],
  (b, first, second) => [b + first + second, b + first, b]
]

const central = [1n]
for (let i = 1; i <= maxColours; i++) central[i] = central[i - 1] * BigInt(4 * i - 2) / BigInt(i)

const toHex = number => number.toString(16).padStart(2, "0")

// keep in sync with functions/images/packPalette.js in the bot repo
export function unpackPalette(text) {
  if (!/^[\w-]+$/.test(text)) throw new Error("The palette in the link is not valid")
  let value = 0n
  for (const character of Array.from(text).reverse()) value = value * 64n + BigInt(alphabet.indexOf(character))

  function take(total) {
    const taken = value % total
    value /= total
    return Number(taken)
  }

  function read(total, sizeOf) {
    const position = value % total
    let start = 0n
    let symbol = 0
    while (position >= start + sizeOf(symbol)) start += sizeOf(symbol++)
    value = value / total * sizeOf(symbol) + position - start
    return symbol
  }

  const mode = take(32n)
  const count = take(BigInt(maxColours)) + 1
  const hasAlpha = mode & 1
  const unit = mode >> 1 & 3
  const transform = transforms[mode >> 3]
  const bits = 8 >> 3 - unit
  const order = Array.from({ length: hasAlpha ? 8 : 0 }, (e, i) => [3, 7 - i]).concat(Array.from({ length: bits * 3 }, (e, i) => [i % 3, bits - 1 - Math.floor(i / 3)]))
  const seen = order.map(() => [1, 1])
  const colours = []

  function walk(count, depth, point) {
    if (depth === order.length) {
      const [first, second, third, alpha] = point
      const channels = mode >> 3 ? transform(first, unzigzag(second), unzigzag(third)) : [first, second, third]
      const colour = channels.map(channel => (channel & (1 << bits) - 1) * units[unit])
      for (let i = 0; i < count; i++) colours.push(colour.concat(255 - alpha))
      return
    }
    const [channel, bit] = order[depth]
    const counts = seen[depth]
    const ones = count === 1 ? read(BigInt(counts[0] + counts[1]), i => BigInt(counts[i])) : read(1n << BigInt(2 * count), i => central[i] * central[count - i])
    if (count === 1) counts[ones]++
    if (ones < count) walk(count - ones, depth + 1, point)
    if (ones) walk(ones, depth + 1, point.with(channel, point[channel] | 1 << bit))
  }

  walk(count, 0, [0, 0, 0, 0])
  return colours.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]).map(colour => `#${colour.map(toHex).join("")}`)
}
