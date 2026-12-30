<script setup>
  import { computed } from "vue"
  import Chip from "./Chip.vue"
  import Field from "./Field.vue"
  import List from "./List.vue"
  import Select from "./Select.vue"
  import { toItems } from "./options.js"

  const props = defineProps({ options: { type: Array, default: () => [] }, label: String, ariaLabel: String, help: String, error: String, invalid: Boolean, item: { type: String, default: "item" }, placeholder: String, searchable: Boolean, reorderable: Boolean, max: { type: Number, default: Infinity }, nameOf: Function })

  const values = defineModel({ type: Array })

  const items = computed(() => toItems(props.options))
  const available = computed(() => items.value.filter(item => !values.value.includes(item.value)))

  const find = value => items.value.find(item => item.value === value)
  const describe = value => props.nameOf?.(value) ?? find(value)?.label ?? value

  function add(value) {
    values.value = values.value.concat(value)
  }
</script>

<template>
  <Field :label="label" :help="help" :error="error" v-slot="{ id }">
    <div class="multi-select">
      <List v-if="reorderable && values.length" v-slot="{ entry }" v-model="values" reorderable removable :item="item" :names="values.map(describe)">
        <i v-if="find(entry)?.colour" :style="{ backgroundColor: find(entry).colour }"></i>
        <span class="name"><slot name="entry" :value="entry">{{ describe(entry) }}</slot></span>
      </List>
      <div v-else-if="values.length" class="chips">
        <Chip v-for="(value, i) in values" :key="value" removable :name="describe(value)" :colour="find(value)?.colour" @remove="values = values.toSpliced(i, 1)"><slot name="entry" :value="value">{{ describe(value) }}</slot></Chip>
      </div>
      <div class="add">
        <div v-if="values.length < max" class="picker">
          <slot name="picker" :add="add"><Select :id="id" :model-value="''" :options="available" :searchable="searchable" :invalid="invalid || !!error" :aria-label="ariaLabel ?? label" :placeholder="placeholder" @update:model-value="add" /></slot>
        </div>
        <span v-if="max < Infinity" class="count">{{ values.length }} of {{ max }}</span>
      </div>
    </div>
  </Field>
</template>

<style lang="stylus" scoped>
  .multi-select
    display: flex
    flex-direction: column
    gap: var(--ui-space-2)

  .chips
    display: flex
    flex-wrap: wrap
    gap: 6px

  i
    flex: none
    width: 10px
    height: 10px
    margin-right: var(--ui-space-2)
    border-radius: 50%

  .name
    min-width: 0
    overflow: hidden
    text-overflow: ellipsis
    white-space: nowrap

  .add
    display: flex
    align-items: center
    gap: var(--ui-space-3)

  .picker
    flex: 1
    min-width: 0

  .count
    flex: none
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
</style>
