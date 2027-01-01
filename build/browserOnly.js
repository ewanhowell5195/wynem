const stubs = {
  "easy-tooltips": "",
  "fluid-tabs": "",
  "popupable-vue": "export const vPopupable = {}, vPopupableGroup = {}"
}

export default function browserOnly() {
  return {
    name: "browser-only",
    enforce: "pre",
    resolveId: (id, importer, { ssr }) => ssr && Object.hasOwn(stubs, id) ? `\0${id}` : null,
    load: id => stubs[id.slice(1)] ?? null
  }
}
