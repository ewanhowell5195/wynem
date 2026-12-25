<script setup>
  import { computed } from "vue"
  import NumberInput from "../ui/NumberInput.vue"
  import ChoiceBar from "../ui/ChoiceBar.vue"
  import Button from "../ui/Button.vue"
  import { boxValues, isDistorted, setBoxValue, setDistorted } from "../../lib/quads.js"

  const emit = defineEmits(["remove"])

  const area = defineModel({ type: Object })

  const shapes = [{ value: false, label: "Simple" }, { value: true, label: "Distorted" }]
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
  <div class="panel">
    <div class="choices">
      <div>
        <div class="label">Shape</div>
        <ChoiceBar label="Shape" :options="shapes" :model-value="distorted" @update:model-value="area = setDistorted(area, $event)" />
      </div>
      <div>
        <div class="label">Compared to the background</div>
        <ChoiceBar label="Compared to the background" :options="locations" :model-value="area.location" @update:model-value="area = Object.assign({}, area, { location: $event })" />
      </div>
    </div>
    <div class="groups">
      <div v-for="group of groups" :key="group.name" class="group">
        <div class="label">{{ group.name }}</div>
        <div class="inputs">
          <NumberInput v-for="input of group.inputs" :key="`${distorted}${input.index}`" :label="input.label" :aria-label="`${group.name} ${input.label}`" :model-value="values[input.index]" @update:model-value="setValue(input.index, $event)" />
        </div>
      </div>
    </div>
    <Button secondary @click="emit('remove')">Remove image</Button>
  </div>
</template>

<style lang="stylus" scoped>
  .panel
    display: flex
    flex-direction: column
    align-items: flex-start
    gap: 16px
    margin-top: 12px
    padding: 16px
    border: 2px solid var(--color-grey-lighter)
    border-radius: 8px

  .choices
    display: flex
    flex-wrap: wrap
    gap: 16px 24px

  .label
    margin-bottom: 6px
    font-size: .9rem
    color: var(--dc-text-muted)

  .groups
    display: grid
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))
    gap: 16px 24px
    width: 100%

  .inputs
    display: flex
    gap: 8px

    > *
      flex: 1

  .button
    padding: 6px 16px
    box-shadow: none
</style>
