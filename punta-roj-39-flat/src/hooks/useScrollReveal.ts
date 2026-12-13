import { useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"

/** Class for a scroll-reveal wrapper (see .reveal in index.css). */
export function revealClass(isVisible: boolean): string {
  return isVisible ? "reveal is-visible" : "reveal"
}

/** Stagger for the nth revealed item: 70ms steps, capped at the 6th item. */
export function revealStyle(index: number): CSSProperties {
  return { "--reveal-delay": `${Math.min(index, 5) * 70}ms` } as CSSProperties
}

export function useScrollReveal<T extends HTMLElement>(
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px"
) {
  const ref = useRef<T>(null)
  // Start visible when motion is reduced or IntersectionObserver is missing,
  // so content never waits on an animation that won't play.
  const [isVisible, setIsVisible] = useState(
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
  )

  useEffect(() => {
    const element = ref.current
    if (!element || isVisible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [threshold, rootMargin, isVisible])

  return { ref, isVisible }
}
