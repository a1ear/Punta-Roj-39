import { useEffect } from "react"
import { absoluteUrl, restaurantJsonLd } from "@/data/structuredData"

interface PageMeta {
  title: string
  description: string
  /** Canonical path, e.g. "/menu". Leave out on pages that shouldn't be indexed. */
  path?: string
  noindex?: boolean
  /** Extra JSON-LD nodes for this page. The Restaurant node is always included. */
  jsonLd?: object[]
}

/**
 * Sets the document title, description, canonical, Open Graph tags,
 * robots and JSON-LD for the current page.
 *
 * Tags already in index.html are updated in place and restored on
 * unmount; tags this hook creates are removed on unmount. Navigating
 * between pages therefore never leaves duplicates behind.
 */
export function usePageMeta({
  title,
  description,
  path,
  noindex = false,
  jsonLd,
}: PageMeta) {
  const jsonLdText = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [restaurantJsonLd, ...(jsonLd ?? [])],
  })

  useEffect(() => {
    const undo: Array<() => void> = []
    const url = path ? absoluteUrl(path) : null

    const previousTitle = document.title
    document.title = title
    undo.push(() => {
      document.title = previousTitle
    })

    const upsert = (
      selector: string,
      create: () => HTMLElement,
      attr: string,
      value: string
    ) => {
      const existing = document.head.querySelector<HTMLElement>(selector)
      if (existing) {
        const previous = existing.getAttribute(attr)
        existing.setAttribute(attr, value)
        undo.push(() => {
          if (previous === null) existing.removeAttribute(attr)
          else existing.setAttribute(attr, previous)
        })
        return
      }
      const element = create()
      element.setAttribute(attr, value)
      document.head.appendChild(element)
      undo.push(() => element.remove())
    }

    const meta = (key: "name" | "property", name: string, content: string) =>
      upsert(
        `meta[${key}="${name}"]`,
        () => {
          const element = document.createElement("meta")
          element.setAttribute(key, name)
          return element
        },
        "content",
        content
      )

    meta("name", "description", description)
    meta("property", "og:title", title)
    meta("property", "og:description", description)

    if (url) {
      meta("property", "og:url", url)
      upsert(
        'link[rel="canonical"]',
        () => {
          const element = document.createElement("link")
          element.setAttribute("rel", "canonical")
          return element
        },
        "href",
        url
      )
    }

    if (noindex) meta("name", "robots", "noindex")

    const script = document.createElement("script")
    script.type = "application/ld+json"
    script.text = jsonLdText
    document.head.appendChild(script)
    undo.push(() => script.remove())

    return () => {
      for (const restore of undo.reverse()) restore()
    }
  }, [title, description, path, noindex, jsonLdText])
}
