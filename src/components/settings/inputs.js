import MinecraftAccountInput from "./MinecraftAccountInput.vue"
import TextInput from "../ui/TextInput.vue"
import Select from "../ui/Select.vue"
import Toggle from "../ui/Toggle.vue"

export const inputs = {
  text: { component: TextInput, props: (field, name) => ({ placeholder: field.placeholder, clearable: field.optional, "aria-label": name }) },
  minecraftAccount: { component: MinecraftAccountInput, props: (field, name) => ({ placeholder: field.placeholder, clearable: field.optional, "aria-label": name }) },
  select: { component: Select, props: (field, name) => ({ options: field.options, default: field.default, label: name }) },
  toggle: { component: Toggle, props: (field, name) => ({ "aria-label": name }), inline: true }
}
