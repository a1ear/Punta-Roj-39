import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

/**
 * Scroll position on every navigation:
 * - a #hash (e.g. /#about) scrolls to that section,
 * - anything else starts at the top.
 * Moving to another page jumps instantly; links within the current page
 * follow the CSS scroll-behavior (smooth, or instant for reduced motion).
 */
export function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation()
  const lastPathname = useRef<string | null>(null)

  useEffect(() => {
    const samePage = lastPathname.current === pathname
    lastPathname.current = pathname
    const behavior: ScrollBehavior = samePage ? "auto" : "instant"

    if (hash) {
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        // Malformed escape (e.g. "#%"): keep the raw id instead of crashing the app.
      }
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior })
  }, [pathname, search, hash, key])

  return null
}
