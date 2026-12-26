import CommandInput from "./CommandInput.vue"
import ImageInput from "./ImageInput.vue"
import MinecraftAccountInput from "./MinecraftAccountInput.vue"
import WynemAvatarInput from "./WynemAvatarInput.vue"
import ImageAreasInput from "../image/ImageAreasInput.vue"
import ButtonsInput from "../lists/ButtonsInput.vue"
import ItemsInput from "../lists/ItemsInput.vue"
import ListLink from "../lists/ListLink.vue"
import RolesInput from "../lists/RolesInput.vue"
import TextListInput from "../lists/TextListInput.vue"
import CodeInput from "../ui/CodeInput.vue"
import ColourInput from "../ui/ColourInput.vue"
import DateInput from "../ui/DateInput.vue"
import LongTextInput from "../ui/LongTextInput.vue"
import TextInput from "../ui/TextInput.vue"
import Select from "../ui/Select.vue"
import SliderInput from "../ui/SliderInput.vue"
import Toggle from "../ui/Toggle.vue"

const choices = field => (field.optional ? [{ value: "", label: "None" }] : []).concat(field.options, field.current)
const chooser = { component: Select, props: (field, name) => ({ options: choices(field), label: name }) }
const nested = (field, name, errors) => ({ field, errors })

export const inputs = {
  text: { component: TextInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, clearable: field.optional, inserts: field.placeholders, "aria-label": name }), wide: field => !!field.placeholders || field.placeholder?.length > 25 },
  longText: { component: LongTextInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, inserts: field.placeholders, "aria-label": name }), wide: () => true },
  code: { component: CodeInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, "aria-label": name }) },
  date: { component: DateInput, props: (field, name) => ({ "aria-label": name }) },
  colour: { component: ColourInput, props: field => ({ default: field.default }) },
  number: { component: SliderInput, props: (field, name) => ({ min: field.min, max: field.max, unit: field.unit, "aria-label": name }) },
  minecraftAccount: { component: MinecraftAccountInput, props: (field, name) => ({ placeholder: field.placeholder, clearable: field.optional, "aria-label": name }) },
  select: { component: Select, props: (field, name) => ({ options: field.options, default: field.default, label: name }) },
  command: { component: CommandInput, props: (field, name) => ({ placeholder: field.placeholder, label: name }) },
  channel: chooser,
  role: chooser,
  roles: { component: RolesInput, props: field => ({ field }) },
  toggle: { component: Toggle, props: (field, name) => ({ "aria-label": name }), inline: true },
  list: { component: ListLink, props: nested, inline: true },
  items: { component: ItemsInput, props: nested, wide: () => true },
  textList: { component: TextListInput, props: (field, name, errors) => ({ field, errors, "aria-label": name }) },
  buttons: { component: ButtonsInput, props: nested },
  image: { component: ImageInput, props: (field, name) => ({ field, name }) },
  imageAreas: { component: ImageAreasInput, props: nested },
  wynemAvatar: { component: WynemAvatarInput, props: field => ({ default: field.default }) }
}
