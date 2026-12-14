import { useState, useEffect, useRef } from "react"
import type { CSSProperties } from "react"
import { Link, NavLink } from "react-router-dom"
import { site } from "@/data/site"

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/#about", label: "About Us", hash: true },
  { to: "/menu", label: "Menu" },
  { to: "/contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  // Dark logo and bars whenever they sit on cream: scrolled bar or open menu.
  const solid = scrolled || mobileOpen

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // While the mobile menu is open: no body scroll, and the page behind it is
  // inert so keyboard focus can't slip onto hidden content.
  useEffect(() => {
    const behind = [
      document.querySelector("main"),
      document.getElementById("footer"),
    ]
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    behind.forEach((el) => el?.toggleAttribute("inert", mobileOpen))
    return () => {
      document.body.style.overflow = ""
      behind.forEach((el) => el?.removeAttribute("inert"))
    }
  }, [mobileOpen])

  // Esc closes the mobile menu and returns focus to the toggle
  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [mobileOpen])

  // Scrolling to #hash targets and to the top lives in ScrollToTop.
  const closeMenu = () => setMobileOpen(false)

  // Sheet items rise 8px in a short stagger on open only; on close they
  // leave together with the sheet. The delay list matches the transition
  // list (opacity, translate, then color/background/scale at 0ms), so
  // hover and press never wait on the stagger.
  const sheetItem = (index: number): CSSProperties => {
    const delay = `${60 + index * 40}ms`
    return {
      opacity: mobileOpen ? 1 : 0,
      translate: mobileOpen ? "0 0" : "0 8px",
      transitionDelay: mobileOpen ? `${delay}, ${delay}, 0ms, 0ms` : "0ms",
    }
  }

  return (
    <>
      <header id="navbar" className="fixed top-0 right-0 left-0 z-50">
        {/* Translucent material, faded in (opacity only) once the page
            scrolls. Hidden while the solid mobile sheet is open so two
            light layers never stack. */}
        <div
          aria-hidden="true"
          className={`nav-material absolute inset-0 -z-10 bg-cafe-cream/75 shadow-[0_1px_20px_rgba(59,35,20,0.08)] backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-300 ease-(--ease-out-soft) ${
            scrolled && !mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                solid ? "border-cafe-brown" : "border-white/60"
              }`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke={solid ? "#6B4226" : "#FFFCF7"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-colors duration-300"
              >
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <line x1="6" y1="2" x2="6" y2="4" />
                <line x1="10" y1="2" x2="10" y2="4" />
                <line x1="14" y1="2" x2="14" y2="4" />
              </svg>
            </div>
            <div>
              <span
                className={`font-heading text-xl font-bold tracking-[0.04em] uppercase transition-colors duration-300 ${
                  solid ? "text-cafe-dark" : "text-white"
                }`}
              >
                {site.name}
              </span>
              <p
                className={`-mt-1 text-[0.6rem] font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${
                  solid ? "text-cafe-charcoal/80" : "text-white/70"
                }`}
              >
                {site.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links — current page: darker text plus underline */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const className = `relative px-4 py-2 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-4 after:bottom-0.5 after:h-0.5 after:rounded-full after:opacity-0 after:transition-opacity after:duration-200 aria-[current=page]:after:opacity-100 ${
                scrolled
                  ? "text-cafe-charcoal after:bg-cafe-brown hover:text-cafe-brown-hover aria-[current=page]:text-cafe-dark"
                  : "text-white/90 after:bg-cafe-tan-light hover:text-white aria-[current=page]:text-white"
              }`
              return (
                <li key={link.to}>
                  {link.hash ? (
                    <Link to={link.to} className={className}>
                      {link.label}
                    </Link>
                  ) : (
                    <NavLink to={link.to} end={link.end} className={className}>
                      {link.label}
                    </NavLink>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA */}
          <Link
            to="/menu"
            className={`hidden items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-press active:scale-[0.97] lg:inline-flex ${
              scrolled
                ? "bg-cafe-brown text-white shadow-[0_2px_12px_rgba(107,66,38,0.25)] hover:bg-cafe-brown-hover hover:shadow-[0_4px_20px_rgba(107,66,38,0.35)]"
                : "border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            }`}
          >
            View full menu
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>

          {/* Mobile Hamburger — never disabled, so the sheet can reverse mid-way */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-press active:scale-[0.97] lg:hidden ${
              solid
                ? "text-cafe-dark hover:bg-cafe-cream-alt"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {/* Bars morph to an X with translate/rotate only */}
            <div className="relative h-5 w-5">
              <span
                className={`absolute top-[3px] left-0 h-[2px] w-5 rounded-full transition-[translate,rotate,background-color] duration-300 ease-(--ease-sheet) ${
                  solid ? "bg-cafe-dark" : "bg-white"
                } ${mobileOpen ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`absolute top-[9px] left-0 h-[2px] w-5 rounded-full transition-[opacity,background-color] duration-300 ease-(--ease-sheet) ${
                  solid ? "bg-cafe-dark" : "bg-white"
                } ${mobileOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute top-[15px] left-0 h-[2px] w-5 rounded-full transition-[translate,rotate,background-color] duration-300 ease-(--ease-sheet) ${
                  solid ? "bg-cafe-dark" : "bg-white"
                } ${mobileOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile sheet — solid cream, below the header (z-40 < z-50) so the
          toggle stays on top. Grows from and shrinks back to the hamburger
          (top right) with opacity + a small scale/translate; a CSS
          transition on a class toggle, so it reverses cleanly mid-way.
          Inert while closed so its links aren't tabbable. Lives outside
          <header> so the header's backdrop-filter can't trap this fixed
          layer inside the bar. */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={`mobile-sheet fixed inset-0 z-40 origin-top-right bg-cafe-cream transition-[opacity,scale,translate] duration-300 ease-(--ease-sheet) lg:hidden ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.96] opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex h-full flex-col items-center justify-center gap-8"
        >
          {navLinks.map((link, index) => {
            const className =
              "mobile-sheet-item font-heading text-3xl font-semibold tracking-[-0.01em] text-cafe-dark decoration-cafe-brown decoration-2 underline-offset-8 transition-[opacity,translate,color] duration-300 ease-(--ease-sheet) hover:text-cafe-brown aria-[current=page]:text-cafe-brown aria-[current=page]:underline"
            return link.hash ? (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={className}
                style={sheetItem(index)}
              >
                {link.label}
              </Link>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={className}
                style={sheetItem(index)}
              >
                {link.label}
              </NavLink>
            )
          })}
          <Link
            to="/menu"
            onClick={closeMenu}
            className="mobile-sheet-item mt-4 inline-flex items-center gap-2 rounded-lg bg-cafe-brown px-8 py-3 text-base font-semibold text-white shadow-lg transition-[opacity,translate,background-color,scale] duration-300 ease-(--ease-sheet) hover:bg-cafe-brown-hover active:scale-[0.97] active:duration-100"
            style={sheetItem(navLinks.length)}
          >
            View full menu
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </nav>
      </div>
    </>
  )
}
