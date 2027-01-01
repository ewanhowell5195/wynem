<script setup>
  import { computed } from "vue"
  import Button from "../../kit/Button.vue"
  import ChoiceBar from "../../kit/ChoiceBar.vue"
  import NumberInput from "../../kit/NumberInput.vue"
  import { boxValues, isDistorted, setBoxValue, setDistorted } from "../../lib/quads.js"

  const emit = defineEmits(["remove"])

  const area = defineModel({ type: Object })

  const types = [{ value: false, label: "Simple" }, { value: true, label: "Distorted" }]
  const shapes = [{ value: "square", label: "Square" }, { value: "round", label: "Round" }]
  const locations = [{ value: "infront", label: "In front" }, { value: "behind", label: "Behind" }]

  const boxLabels = [["Position", ["X", "Y"]], ["Size", ["Width", "Height"]], ["Rotation", ["Degrees"]]]
  const cornerLabels = [["Top left", ["X", "Y"]], ["Top right", ["X", "Y"]], ["Bottom right", ["X", "Y"]], ["Bottom left", ["X", "Y"]]]

  const distorted = computed(() => isDistorted(area.value))
  const values = computed(() => distorted.value ? area.value.coords : boxValues(area.value))

  const groups = computed(() => {
    let index = 0
    return (distorted.value ? cornerLabels : boxLabels).map(([name, inputs]) => ({ name, inputs: inputs.map(label => ({ label, index: index++ })) }))
  })

  function setValue(index, value) {
    area.value = distorted.value ? Object.assign({}, area.value, { coords: area.value.coords.with(index, value) }) : setBoxValue(area.value, index, value)
  }
</script>

<template>
  <div class="area-panel">
    <div class="groups">
      <div>
        <div class="label">Type</div>
        <ChoiceBar label="Type" :options="types" :model-value="distorted" @update:model-value="area = setDistorted(area, $event)" />
      </div>
      <div>
        <div class="label">Shape</div>
        <ChoiceBar label="Shape" :options="shapes" :model-value="area.shape" @update:model-value="area = Object.assign({}, area, { shape: $event })" />
      </div>
      <div>
        <div class="label">Compared to the background</div>
        <ChoiceBar label="Compared to the background" :options="locations" :model-value="area.location" @update:model-value="area = Object.assign({}, area, { location: $event })" />
      </div>
      <div v-for="group in groups" :key="group.name">
        <div class="label">{{ group.name }}</div>
        <div class="inputs">
          <NumberInput v-for="input in group.inputs" :key="`${distorted}${input.index}`" :prefix="input.label" :aria-label="`${group.name} ${input.label}`" :model-value="values[input.index]" @update:model-value="setValue(input.index, $event)" />
        </div>
      </div>
    </div>
    <Button small secondary danger icon="bin" @click="emit('remove')">Remove image</Button>
  </div>
</template>

<style lang="stylus" scoped>
  .area-panel
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: var(--ui-space-4)
    margin-top: var(--ui-space-3)
    padding: var(--ui-space-4)
    border: 1px solid var(--ui-line-strong)
    border-radius: var(--ui-radius)

  .groups
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))
    gap: var(--ui-space-4) var(--ui-space-5)
    width: 100%

  .label
    margin-bottom: var(--ui-space-2)
    color: var(--ui-text-soft)
    font: var(--ui-type-small)
    font-weight: 500

  .inputs
    display: flex
    gap: var(--ui-space-2)

    > *
      flex: 1
      min-width: 0
</style>
