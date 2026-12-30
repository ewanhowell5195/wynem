export function insertText(element, added) {
  const selected = element.selectionEnd - element.selectionStart
  if (element.maxLength !== -1 && element.value.length - selected + added.length > element.maxLength) return
  element.focus()
  document.execCommand("insertText", false, added)
}
