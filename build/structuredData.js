import { extras, links } from "../src/frame/links.js"

export function structuredData(origin, page) {
  if (page.path === "/") {
    const developer = { "@type": "Person", "@id": `${origin}/#developer`, name: "Ewan Howell", url: links.developer.href, sameAs: ["https://github.com/ewanhowell5195"] }
    const author = { "@id": developer["@id"] }
    return [
      { "@type": "WebSite", "@id": `${origin}/#website`, name: "Wynem", url: `${origin}/`, inLanguage: "en-GB", publisher: author },
      developer,
      { "@type": "SoftwareApplication", "@id": `${origin}/#wynem`, name: "Wynem", url: `${origin}/`, description: page.description, image: `${origin}/assets/images/logo/logo.webp`, applicationCategory: "CommunicationApplication", operatingSystem: "Discord", author, sameAs: extras.filter(link => link !== links.developer).map(link => link.href) }
    ]
  }
  if (!page.parents) return
  const trail = page.parents.concat([[page.title, page.path]])
  return [{ "@type": "BreadcrumbList", itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: origin + path })) }]
}
