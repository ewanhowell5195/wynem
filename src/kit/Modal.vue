<script setup>
  import { ref, watch, nextTick } from "vue"

  defineProps({ title: String })

  const open = defineModel({ type: Boolean })

  const box = ref()

  watch(open, async value => {
    if (!value) return
    await nextTick()
    box.value.focus()
  })
</script>

<template>
  <Transition name="modal">
    <div v-if="open" class="backdrop" @mousedown.self="open = false" @keydown.esc="open = false">
      <div class="modal ui-level-3" ref="box" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1">
        <h3>{{ title }}</h3>
        <div class="body"><slot></slot></div>
        <div v-if="$slots.actions" class="actions"><slot name="actions"></slot></div>
      </div>
    </div>
  </Transition>
</template>

<style lang="stylus" scoped>
  .backdrop
    position: fixed
    inset: 0
    z-index: 100
    display: flex
    align-items: center
    justify-content: center
    padding: var(--ui-space-4)
    background-color: rgba(0, 0, 0, .6)

  .modal
    width: 100%
    max-width: 420px
    padding: var(--ui-space-5)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius-panel)
    outline: none
    background-color: var(--ui-surface)
    box-shadow: var(--ui-shadow-raised)

  h3
    margin: 0
    font: var(--ui-type-subheading)

  .body
    margin-top: var(--ui-space-2)
    font: var(--ui-type-small)
    color: var(--ui-text-muted)

  .actions
    display: flex
    flex-wrap: wrap
    justify-content: flex-end
    gap: var(--ui-space-3)
    margin-top: var(--ui-space-5)

  .modal-enter-active, .modal-leave-active
    transition: opacity var(--ui-speed)

  .modal-enter-from, .modal-leave-to
    opacity: 0
</style>
