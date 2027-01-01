import { reactive } from "vue"

const limit = 20

const now = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })

export function useChat() {
  const state = reactive({ messages: [], typing: null, input: null })
  let nextId = 0

  function add(entry) {
    state.messages.push(Object.assign({ id: nextId++, time: now() }, entry))
    if (state.messages.length > limit) state.messages.shift()
    return state.messages[state.messages.length - 1]
  }

  const post = step => add({ author: step.member, text: step.text })

  const answer = (step, reply) => add(Object.assign(step.text ? { reply: { image: step.member.avatar, name: step.member.name, message: step.text.replace(/{{(.+?)}}/g, "@$1") } } : { command: { image: step.member.avatar, user: step.member.name, name: step.command, options: step.options } }, reply))

  function show(step) {
    if (step.text) post(step).settled = true
    answer(step, step.edits?.[step.edits.length - 1] ?? step.reply).settled = true
  }

  async function write(target, key, text, wait) {
    for (const letter of text) {
      target[key] += letter
      await wait(28)
    }
  }

  async function compose(step, wait) {
    state.input = { command: "", options: [] }
    await write(state.input, "command", `/${step.command}`, wait)
    for (const [name, value] of step.options) {
      await wait(250)
      state.input.options.push({ name, value: "" })
      await write(state.input.options[state.input.options.length - 1], "value", value, wait)
    }
    await wait(500)
    state.input = null
  }

  async function type(name, wait) {
    state.typing = name
    await wait(1400)
    state.typing = null
  }

  async function runSlash(step, wait) {
    await compose(step, wait)
    const entry = answer(step, { pending: true })
    await wait(900)
    return Object.assign(entry, step.reply, { pending: false })
  }

  async function runPrefix(step, wait) {
    await type(step.member.name, wait)
    post(step)
    await wait(300)
    await type("Wynem", wait)
    return answer(step, step.reply)
  }

  async function run(step, wait) {
    const entry = await (step.text ? runPrefix : runSlash)(step, wait)
    for (const edit of step.edits ?? []) {
      await wait(550)
      Object.assign(entry, edit)
    }
  }

  return { state, show, run }
}

export function createTimer() {
  let active = false
  let timer, finish, left, started

  function arm() {
    started = performance.now()
    timer = setTimeout(() => {
      const done = finish
      finish = null
      done()
    }, left)
  }

  function wait(ms) {
    return new Promise(resolve => {
      left = ms
      finish = resolve
      if (active) arm()
    })
  }

  function setActive(value) {
    if (value === active) return
    active = value
    if (!finish) return
    if (active) return arm()
    clearTimeout(timer)
    left -= performance.now() - started
  }

  function cancel() {
    clearTimeout(timer)
    finish = null
  }

  return { wait, setActive, cancel }
}
