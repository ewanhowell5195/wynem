export function isInView(path, view) {
  return path.every((index, i) => String(index) === view[i])
}

export function scrollToView(elements, path, view) {
  if (view.length !== path.length + 1 || !isInView(path, view)) return
  setTimeout(() => elements[view[path.length]]?.scrollIntoView({ behavior: "smooth" }), 100)
}
