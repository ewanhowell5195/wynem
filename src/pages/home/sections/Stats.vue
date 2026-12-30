<script setup>
  import { onBeforeUnmount, onMounted, ref } from "vue"
  import Icon from "../../../components/Icon.js"
  import { bot } from "../../../frame/bot.js"
  import RollingNumber from "../RollingNumber.vue"

  const line = ref()
  const seen = ref(false)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return
      seen.value = true
      observer.disconnect()
    }, { threshold: .6 })
    observer.observe(line.value)
  })

  onBeforeUnmount(() => observer.disconnect())
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <p ref="line" class="line" :class="{ shown: bot.servers }">
        Wynem is in <span class="stat"><Icon name="group" /><RollingNumber v-if="bot.servers" :value="bot.servers" :rolled="seen" /> servers</span>, has <span class="stat"><Icon name="slash" /><RollingNumber v-if="bot.commands" :value="bot.commands" :rolled="seen" /> commands</span> that have been run <span class="stat"><Icon name="bolt" /><RollingNumber v-if="bot.commandsRun" :value="bot.commandsRun" :rolled="seen" /> times</span>, and is <span class="stat"><Icon name="heart" />free</span>.
      </p>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .line
    max-width: 920px
    margin: 0 auto
    color: var(--ui-text-soft)
    font: unquote("500 calc(var(--ui-size-headline) * .8)/1.75 var(--ui-font)")
    letter-spacing: -.02em
    text-align: center
    opacity: 0
    transition: opacity .3s

    &.shown
      opacity: 1

  .stat
    display: inline-flex
    align-items: baseline
    gap: .2em
    margin-left: .16em
    color: var(--ui-text)
    font-weight: 700
    line-height: 1.3
    white-space: nowrap

    svg
      flex: none
      align-self: center
      width: .8em
      height: .8em
      fill: var(--ui-blue-text)

  @media (max-width: 700px)
    .line
      line-height: 1.9
</style>
