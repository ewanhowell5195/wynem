const SIZE = 512

const colours = [["#6C80F6", "#3E4BB0"], ["#2FB573", "#136B40"], ["#F0913B", "#A8500D"]]

export const sampleColours = colours.map(([from, to]) => `linear-gradient(135deg, ${from}, ${to})`)

const drawn = {}

export function samplePixels(index, round) {
  const key = `${index} ${round}`
  if (drawn[key]) return drawn[key]
  const canvas = new OffscreenCanvas(SIZE, SIZE)
  const ctx = canvas.getContext("2d")
  if (round) {
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2)
    ctx.clip()
  }
  const gradient = ctx.createLinearGradient(0, 0, SIZE, SIZE)
  colours[index].forEach((colour, i) => gradient.addColorStop(i, colour))
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, SIZE, SIZE)
  const style = getComputedStyle(document.body)
  Object.assign(ctx, { fillStyle: "#FFFFFF", font: `700 ${SIZE * .55}px ${style.fontFamily}`, textAlign: "center", textBaseline: "middle", shadowColor: "#00000080", shadowOffsetX: -8, shadowOffsetY: 8, shadowBlur: 3 })
  ctx.fillText(index + 1, SIZE / 2, SIZE / 2)
  return drawn[key] = ctx.getImageData(0, 0, SIZE, SIZE)
}
