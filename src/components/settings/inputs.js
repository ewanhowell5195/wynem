import CommandInput from "./CommandInput.vue"
import EmojiInput from "./EmojiInput.vue"
import ImageInput from "./ImageInput.vue"
import MinecraftAccountInput from "./MinecraftAccountInput.vue"
import WynemAvatarInput from "./WynemAvatarInput.vue"
import ImageAreasInput from "../image/ImageAreasInput.vue"
import ButtonsInput from "../lists/ButtonsInput.vue"
import ItemsInput from "../lists/ItemsInput.vue"
import PicksInput from "../lists/PicksInput.vue"
import RolesInput from "../lists/RolesInput.vue"
import TextListInput from "../lists/TextListInput.vue"
import CodeInput from "../ui/CodeInput.vue"
import ColourInput from "../ui/ColourInput.vue"
import DateInput from "../ui/DateInput.vue"
import LongTextInput from "../ui/LongTextInput.vue"
import TextInput from "../ui/TextInput.vue"
import Select from "../ui/Select.vue"
import NumberField from "../ui/NumberField.vue"
import SuggestInput from "../ui/SuggestInput.vue"
import Toggle from "../ui/Toggle.vue"

const choices = field => (field.optional ? [{ value: "", label: "None" }] : []).concat(field.options, field.current)
const chooser = { component: Select, props: (field, name) => ({ options: choices(field), label: name, placeholder: field.placeholder ?? `Choose a ${field.input}` }) }
const picker = { component: PicksInput, props: field => ({ field }), wide: () => true }
const nested = (field, name, errors) => ({ field, errors })

const inputs = {
  text: { component: TextInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, clearable: field.optional, inserts: field.placeholders, "aria-label": name }), wide: field => !!field.placeholders || field.placeholder?.length > 25 },
  longText: { component: LongTextInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, inserts: field.placeholders, "aria-label": name }), wide: () => true },
  code: { component: CodeInput, props: (field, name) => ({ placeholder: field.placeholder, maxlength: field.maxLength, "aria-label": name }) },
  date: { component: DateInput, props: (field, name) => ({ "aria-label": name }) },
  colour: { component: ColourInput, props: field => ({ default: field.default }) },
  suggested: { component: SuggestInput, props: (field, name) => ({ suggestions: field.suggestions, placeholder: field.placeholder, maxlength: field.maxLength, "aria-label": name }) },
  number: { component: NumberField, props: (field, name) => ({ min: field.min, max: field.max, unit: field.unit, integer: field.integer, "aria-label": name }) },
  minecraftAccount: { component: MinecraftAccountInput, props: (field, name) => ({ placeholder: field.placeholder, clearable: field.optional, "aria-label": name }) },
  select: { component: Select, props: (field, name) => ({ options: field.options, default: field.default, label: name }) },
  command: { component: CommandInput, props: (field, name) => ({ placeholder: field.placeholder, label: name }) },
  channel: chooser,
  channels: picker,
  emoji: { component: EmojiInput, props: (field, name) => ({ options: field.options, label: name }) },
  emojis: picker,
  role: chooser,
  roles: { component: RolesInput, props: field => ({ field }), wide: () => true },
  toggle: { component: Toggle, props: (field, name) => ({ "aria-label": name }), inline: true },
  items: { component: ItemsInput, props: nested, wide: () => true },
  textList: { component: TextListInput, props: (field, name, errors) => ({ field, errors, "aria-label": name }), wide: () => true },
  buttons: { component: ButtonsInput, props: nested },
  image: { component: ImageInput, props: (field, name) => ({ field, name }) },
  imageAreas: { component: ImageAreasInput, props: nested },
  wynemAvatar: { component: WynemAvatarInput, props: field => ({ default: field.default }) }
}

export const findInput = field => field.suggestions ? inputs.suggested : inputs[field.input]
