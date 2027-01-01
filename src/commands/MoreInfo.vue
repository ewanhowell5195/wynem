<script setup>
  import Collapsible from "../kit/Collapsible.vue"
  import CommandText from "./CommandText.vue"

  defineProps({ sections: Array })
</script>

<template>
  <div class="more-info">
    <Collapsible v-for="(section, i) in sections" :key="i" :title="section.title ?? 'More information'" keep>
      <div class="section">
        <CommandText v-if="section.description" :text="section.description" />
        <dl v-if="section.fields">
          <div v-for="[name, value, inline] in section.fields" :key="name" :class="{ inline }">
            <dt>{{ name }}</dt>
            <dd><CommandText :text="value" /></dd>
          </div>
        </dl>
        <CommandText v-if="section.footer" class="footer" :text="section.footer[0]" />
      </div>
    </Collapsible>
  </div>
</template>

<style lang="stylus" scoped>
  .more-info
    display: flex
    flex-direction: column
    gap: var(--ui-space-3)

  .section
    display: flex
    flex-direction: column
    gap: var(--ui-space-5)
    padding: var(--ui-space-5)
    color: var(--ui-text-muted)

  dl
    display: grid
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr))
    gap: var(--ui-space-4) var(--ui-space-5)
    margin: 0

    > :not(.inline)
      grid-column: 1 / -1

  dt
    color: var(--ui-text)
    font: var(--ui-type-strong)

  dd
    margin: var(--ui-space-1) 0 0

  .footer
    font: var(--ui-type-small)
</style>
