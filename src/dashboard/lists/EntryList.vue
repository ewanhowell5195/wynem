<script setup>
  import { computed } from "vue"
  import Table from "../../kit/Table.vue"

  const props = defineProps({ groups: Array, columns: Object, types: Array, path: String, icon: String })

  const typeOf = entry => props.types.find(type => type.id === entry.type)

  const tableColumns = computed(() => [
    { id: "title", label: props.columns.title },
    { id: "summary", label: props.columns.summary, empty: "No description" }
  ].concat(props.types.length > 1 ? { id: "type", label: "Type", width: "auto", wideOnly: true } : []))
</script>

<template>
  <Table :columns="tableColumns" :groups="groups.map(({ name, entries }) => ({ name, rows: entries }))" :row-key="entry => entry.name" :icon="entry => typeOf(entry).icon" :to="entry => `${path}/${encodeURIComponent(entry.name)}`" :link-icon="icon">
    <template #title="{ row }">
      <span class="title">
        <span class="name">{{ row.title }}</span>
        <span v-if="row.subtitle" class="aliases">{{ row.subtitle }}</span>
      </span>
    </template>
    <template #type="{ row }">{{ typeOf(row).name }}</template>
    <template v-if="$slots.default" #actions="{ row }"><slot :entry="row"></slot></template>
  </Table>
</template>

<style lang="stylus" scoped>
  .title
    display: flex
    align-items: baseline
    gap: var(--ui-space-2)

  .name, .aliases
    overflow: hidden
    text-overflow: ellipsis

  .aliases
    flex: 1
    min-width: 40px
    color: var(--ui-text-faint)
    font: var(--ui-type-small)
</style>
