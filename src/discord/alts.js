import alts from "./alts.json"

export const altFor = url => alts[url.replace("/assets/images/", "")] ?? ""
