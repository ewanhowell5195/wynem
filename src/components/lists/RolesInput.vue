<script setup>
  import { computed } from "vue"
  import SortableList from "./SortableList.vue"
  import Icon from "../Icon.js"
  import Select from "../ui/Select.vue"

  const props = defineProps({ field: Object, invalid: Boolean })

  const ids = defineModel({ type: Array })

  const known = computed(() => props.field.options.concat(props.field.current))
  const available = computed(() => known.value.filter(role => !ids.value.includes(role.value)))
  const roleOf = id => known.value.find(role => role.value === id)
</script>

<template>
  <div class="roles">
    <SortableList v-if="ids.length" v-slot="{ entry, index }" v-model="ids" item="role" :ordered="field.ordered">
      <span class="role"><span class="dot" :style="{ backgroundColor: roleOf(entry).colour }"></span><span class="name">{{ roleOf(entry).label }}</span></span>
      <button type="button" class="remove" :title="`Remove ${roleOf(entry).label}`" @click="ids = ids.toSpliced(index, 1)"><Icon name="close" /></button>
    </SortableList>
    <Select v-if="ids.length < field.max" :model-value="''" :options="available" :invalid="invalid" label="Add a role" placeholder="Add a role" @update:model-value="ids = ids.concat($event)" />
    <div class="count">{{ ids.length }} of {{ field.max }}</div>
  </div>
</template>

<style lang="stylus" scoped>
  .roles
    display: flex
    flex-direction: column
    gap: 8px

  .role
    flex: 1
    min-width: 0
    display: flex
    align-items: center
    gap: 10px
    min-height: 40px
    padding: 0 12px

  .dot
    flex-shrink: 0
    width: 12px
    height: 12px
    border-radius: 50%
    background-color: var(--dc-text-faint)

  .name
    min-width: 0
    white-space: nowrap
    overflow: hidden
    text-overflow: ellipsis

  .remove
    display: flex
    align-items: center
    padding: 0 10px
    border: none
    border-radius: 0 8px 8px 0
    background: none
    cursor: pointer
    user-select: none

    svg
      width: 18px
      height: 18px
      fill: var(--dc-text-soft)

    &:hover
      background-color: var(--color-grey-lighter)

  .count
    font-size: .9rem
    color: var(--dc-text-faint)
</style>
