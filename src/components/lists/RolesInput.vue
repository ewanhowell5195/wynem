<script setup>
  import { computed } from "vue"
  import SortableList from "./SortableList.vue"
  import Icon from "../Icon.js"
  import Chip from "../ui/Chip.vue"
  import Select from "../ui/Select.vue"

  const props = defineProps({ field: Object, invalid: Boolean })

  const ids = defineModel({ type: Array })

  const known = computed(() => props.field.options.concat(props.field.current))
  const available = computed(() => known.value.filter(role => !ids.value.includes(role.value)))
  const roleOf = id => known.value.find(role => role.value === id)
</script>

<template>
  <div class="roles">
    <div v-if="ids.length && !field.ordered" class="chips">
      <Chip v-for="(id, i) of ids" :key="id" :name="roleOf(id).label" @remove="ids = ids.toSpliced(i, 1)"><span class="dot" :style="{ backgroundColor: roleOf(id).colour }"></span>{{ roleOf(id).label }}</Chip>
    </div>
    <SortableList v-else-if="ids.length" v-slot="{ entry, index }" v-model="ids" item="role" ordered>
      <span class="role"><span class="dot" :style="{ backgroundColor: roleOf(entry).colour }"></span><span class="name">{{ roleOf(entry).label }}</span></span>
      <button type="button" class="remove" :title="`Remove ${roleOf(entry).label}`" @click="ids = ids.toSpliced(index, 1)"><Icon name="close" /></button>
    </SortableList>
    <div class="add">
      <Select v-if="ids.length < field.max" :model-value="''" :options="available" :invalid="invalid" label="Add a role" placeholder="Add a role" @update:model-value="ids = ids.concat($event)" />
      <span class="count">{{ ids.length }} of {{ field.max }}</span>
    </div>
  </div>
</template>

<style lang="stylus" scoped>
  .roles
    display: flex
    flex-direction: column
    gap: 8px

  .chips
    display: flex
    flex-wrap: wrap
    gap: 6px

    .dot
      display: inline-block
      margin-right: 8px
      vertical-align: -1px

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

  .add
    display: flex
    align-items: center
    gap: 12px

    > :first-child:not(.count)
      flex: 1
      min-width: 0

  .count
    flex-shrink: 0
    font-size: .9rem
    color: var(--dc-text-faint)
</style>
