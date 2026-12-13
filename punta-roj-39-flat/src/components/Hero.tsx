import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { revealClass, revealStyle } from "@/hooks/useScrollReveal"

export function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-svh overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-landing.jpg"
          srcSet="/images/hero-landing-1024.jpg 1024w, /images/hero-landing.jpg 1920w"
          sizes="100vw"
          width={1920}
          height={1080}
          fetchPriority="high"
          alt="Premium café dining experience with burgers, coffee, and Thai cuisine"
          className="h-full w-full object-cover"
        />
        {/* Warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D2016]/85 via-[#3B2314]/60 to-[#2D2016]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D2016]/50 via-transparent to-[#2D2016]/20" />
        {/* Top scrim: keeps the transparent navbar's white text at 4.5:1+
            even where the photo is light (top right) */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#2D2016]/80 via-[#2D2016]/60 via-40% to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl items-center px-6 lg:px-8">
        <div className="max-w-2xl pt-32 pb-20">
          {/* Eyebrow */}
          <p
            className={`mb-4 text-xs font-semibold tracking-[0.12em] text-cafe-tan uppercase ${revealClass(loaded)}`}
            style={revealStyle(0)}
          >
            Good Food. Great Coffee.
          </p>

          {/* Headline */}
          <h1
            className={`mb-6 font-heading text-[length:clamp(2.75rem,1.6rem+4.8vw,4.5rem)] leading-[1.08] font-bold tracking-[-0.02em] text-white ${revealClass(loaded)}`}
            style={revealStyle(1)}
          >
            Burgers, Coffee
            <br />
            <span className="text-cafe-tan-light">&amp; Thai Cuisine</span>
          </h1>

          {/* Description */}
          <p
            className={`mb-10 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg ${revealClass(loaded)}`}
            style={revealStyle(2)}
          >
            A perfect blend of bold flavors, quality ingredients, and warm
            hospitality. Every dish is crafted with care, every cup brewed with
            precision.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap items-center gap-4 ${revealClass(loaded)}`}
            style={revealStyle(3)}
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-cafe-brown px-7 py-3.5 text-sm font-semibold text-white shadow-[0_4px_24px_rgba(107,66,38,0.4)] transition-press hover:-translate-y-0.5 hover:bg-cafe-brown-hover hover:shadow-[0_6px_32px_rgba(107,66,38,0.5)] active:translate-y-0 active:scale-[0.97]"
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
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-press hover:border-white/50 hover:bg-white/10 active:scale-[0.97]"
            >
              Our story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 transition-opacity delay-[420ms] duration-500 ease-(--ease-out-soft) ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[0.65rem] font-medium tracking-[0.12em] text-white/50 uppercase">
          Scroll Down
        </span>
        <div className="flex h-8 w-5 animate-scroll-bounce items-start justify-center rounded-full border border-white/30 pt-1.5">
          <div className="h-1.5 w-1 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  )
}
