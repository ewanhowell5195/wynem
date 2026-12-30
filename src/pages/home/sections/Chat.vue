<script setup>
  import { ref, onMounted, onUnmounted } from "vue"
  import Button from "../../../kit/Button.vue"
  import SectionHead from "../SectionHead.vue"
  import ChatWindow from "../chat/ChatWindow.vue"
  import { useChat, createTimer } from "../chat/chat.js"
  import { script, images } from "../chat/script.js"

  const { state, show, run } = useChat()
  const timer = createTimer()
  const stage = ref()
  let observer
  let visible = false
  let started = false
  let loaded

  script.slice(-2).forEach(show)

  async function load(url) {
    const image = new Image()
    image.src = url
    await image.decode()
    return image
  }

  async function play() {
    loaded = await Promise.all(images.map(load))
    await timer.wait(900)
    while (true) {
      for (const step of script) {
        await run(step, timer.wait)
        await timer.wait(2400)
      }
    }
  }

  function update() {
    timer.setActive(visible && !document.hidden)
    if (!visible || started) return
    started = true
    play()
  }

  onMounted(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return script.slice(0, -2).forEach(show)
    observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting
      update()
    }, { threshold: .3 })
    observer.observe(stage.value)
    document.addEventListener("visibilitychange", update)
  })

  onUnmounted(() => {
    timer.cancel()
    timer.setActive(false)
    observer?.disconnect()
    document.removeEventListener("visibilitychange", update)
  })
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="top">
        <SectionHead title="See it in a server" text="Run commands from the slash command menu, or type them in chat with a prefix." />
        <Button to="/commands">View commands</Button>
      </div>
      <div ref="stage"><ChatWindow channel="bot-commands" :chat="state" /></div>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .top
    display: flex
    flex-wrap: wrap
    align-items: flex-end
    justify-content: space-between
    gap: var(--ui-space-5) var(--ui-space-7)
    margin-bottom: var(--ui-space-7)

    .section-head
      margin-bottom: 0
</style>
