import { Link } from "react-router-dom"
import { usePageMeta } from "@/hooks/usePageMeta"

/**
 * Not found — any path the router doesn't know.
 *
 * Direct hits on unknown URLs get Vercel's static public/404.html;
 * this page covers in-app navigation to a path that doesn't exist.
 */
export function NotFoundPage() {
  usePageMeta({
    title: "Page not found | Kape Al Vista",
    description:
      "This page doesn't exist. Browse the Kape Al Vista menu or find us in Kabankalan City.",
    noindex: true,
  })

  return (
    <main>
      <section className="relative overflow-hidden bg-cafe-dark pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cafe-charcoal/80 via-cafe-dark to-cafe-charcoal/60" />
          <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-cafe-tan/20 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-2xl px-6 text-center lg:px-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-cafe-tan uppercase">
            Page not found
          </p>
          <h1 className="mb-4 font-heading text-4xl font-bold text-white sm:text-5xl">
            This page isn&rsquo;t on the menu
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            The link may be old or mistyped. Our burgers, coffee and Thai dishes
            are right where we left them.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-cafe-brown px-7 py-3.5 text-sm font-semibold text-white transition-press hover:bg-cafe-brown-hover active:scale-[0.97]"
            >
              Back to the home page
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-press hover:border-white/50 hover:bg-white/10 active:scale-[0.97]"
            >
              View full menu
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
