<script setup>
  import { ref, computed, watch, onMounted } from "vue"
  import { coloursFromOne, drawWynemLogo } from "../../../lib/wynemLogo.js"
  import Button from "../../../kit/Button.vue"
  import ColourPicker from "../../../kit/ColourPicker.vue"
  import Panel from "../../../kit/Panel.vue"
  import SectionHead from "../SectionHead.vue"
  import CopyCommand from "../CopyCommand.vue"

  const swatches = ["6C80F6", "E5484D", "F0913B", "3DD68C", "3DB8D6", "B07CF7"]
  const colour = ref(swatches[0])

  const avatar = ref()

  const hex = computed(() => `#${colour.value || swatches[0]}`)

  onMounted(() => watch(hex, () => drawWynemLogo(avatar.value, coloursFromOne(hex.value)), { immediate: true }))
</script>

<template>
  <section class="home-section">
    <div class="frame-column">
      <div class="text">
        <SectionHead label="Customisation" title="Make it yours" text="Give Wynem a custom avatar, embed colour, and prefix in your server." />
        <p class="ui-large">You can also add custom commands, auto-responses, and command aliases.</p>
        <Button secondary to="/features/customisation">View customisation</Button>
      </div>
      <Panel class="demo" padded :style="{ '--pick': hex }">
        <div class="preview">
          <figure>
            <div class="tile ui-level-3"><canvas ref="avatar" role="img" aria-label="Avatar preview"></canvas></div>
            <figcaption class="ui-caption">Avatar</figcaption>
          </figure>
          <figure>
            <div class="card ui-level-3">
              <i class="bar title"></i>
              <i class="bar"></i>
              <i class="bar"></i>
              <i class="bar short"></i>
            </div>
            <figcaption class="ui-caption">Embed colour</figcaption>
          </figure>
        </div>
        <div class="picker">
          <ColourPicker v-model="colour" label="Colour" :default="swatches[0]" />
          <div class="swatches">
            <button v-for="swatch in swatches" :key="swatch" type="button" class="swatch" :class="{ selected: swatch === colour }" :style="{ backgroundColor: `#${swatch}` }" :aria-label="`#${swatch}`" :aria-pressed="swatch === colour" @click="colour = swatch"></button>
          </div>
        </div>
        <dl class="commands">
          <div>
            <dt>Avatar</dt>
            <dd><CopyCommand plain :command="`/botconfig avatar vertical-bars:${hex}`" /></dd>
          </div>
          <div>
            <dt>Embed colour</dt>
            <dd><CopyCommand plain :command="`/botconfig embedcolour colour:${hex}`" /></dd>
          </div>
        </dl>
      </Panel>
    </div>
  </section>
</template>

<style lang="stylus" scoped>
  .frame-column
    display: grid
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)
    align-items: center
    gap: var(--ui-space-7) var(--ui-space-9)

  .text
    justify-self: end
    order: 1
    max-width: 520px

    .section-head
      margin-bottom: var(--ui-space-4)

    > p
      margin: 0 0 var(--ui-space-7)
      color: var(--ui-text-soft)

  .demo
    display: flex
    flex-direction: column
    gap: var(--ui-space-6)
    width: 100%
    max-width: 520px
    padding: var(--ui-space-6)

  .preview
    display: grid
    grid-template-columns: 148px minmax(0, 1fr)
    gap: var(--ui-space-4)

  figure
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)
    margin: 0

  .tile, .card
    border-radius: var(--ui-radius-panel)
    background-color: var(--ui-surface)

  .tile
    display: flex
    align-items: center
    justify-content: center
    flex: none
    height: 148px

    canvas
      width: 104px
      height: 104px
      border-radius: 50%

  .card
    display: flex
    flex-direction: column
    justify-content: center
    flex: 1
    gap: var(--ui-space-3)
    padding: 0 var(--ui-space-5)
    border-left: 4px solid var(--pick)
    transition: border-color var(--ui-speed)

  .bar
    width: 100%
    height: 8px
    border-radius: var(--ui-radius-small)
    background-color: var(--ui-field)

    &.title
      width: 45%
      height: 10px
      margin-bottom: var(--ui-space-1)
      background-color: var(--ui-field-hover)

    &.short
      width: 62%

  .picker
    display: flex
    flex-wrap: wrap
    align-items: flex-end
    gap: var(--ui-space-3) var(--ui-space-5)

    .field
      flex: 1 1 180px

  .swatches
    display: flex
    flex-wrap: wrap
    align-items: center
    gap: var(--ui-space-2)
    min-height: var(--ui-control)

  .swatch
    width: 32px
    height: 32px
    padding: 0
    border: none
    border-radius: var(--ui-radius)
    cursor: pointer
    user-select: none
    transition: box-shadow var(--ui-speed)

    &:hover
      box-shadow: 0 0 0 2px var(--ui-surface), 0 0 0 4px var(--ui-line-control)

    &:focus-visible
      outline: none
      box-shadow: 0 0 0 2px var(--ui-surface), 0 0 0 4px var(--ui-blue-ring)

    &.selected
      box-shadow: 0 0 0 2px var(--ui-surface), 0 0 0 4px var(--ui-text)

  .commands
    display: flex
    flex-direction: column
    margin: 0
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)
    background-color: var(--ui-field)

    div
      display: flex
      flex-wrap: wrap
      align-items: center
      justify-content: space-between
      gap: 2px var(--ui-space-4)
      padding: var(--ui-space-3) var(--ui-space-3)

      & + div
        border-top: 1px solid var(--ui-line)

    dt
      color: var(--ui-text-muted)
      font: var(--ui-type-small)

    dd
      min-width: 0
      margin: 0

  @media (max-width: 900px)
    .frame-column
      grid-template-columns: minmax(0, 1fr)

    .text
      justify-self: start
      order: 0
      max-width: none

  @media (max-width: 480px)
    .demo
      padding: var(--ui-space-4)

    .preview
      grid-template-columns: 116px minmax(0, 1fr)
      gap: var(--ui-space-3)

    .tile
      height: 116px

      canvas
        width: 84px
        height: 84px
</style>
