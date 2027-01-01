<script setup>
  import { ref, onMounted, onUnmounted } from "vue"
  import ChatWindow from "./ChatWindow.vue"
  import { useChat, createTimer } from "./chat.js"
  import { script, images } from "./script.js"

  defineProps({ fill: Boolean })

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
    observer.observe(stage.value.$el)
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
  <ChatWindow ref="stage" channel="bot-commands" :chat="state" :fill="fill" />
</template>
