import { useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import { useSearchParams } from "react-router-dom"
import {
  revealClass,
  revealStyle,
  useScrollReveal,
} from "@/hooks/useScrollReveal"
import { usePageMeta } from "@/hooks/usePageMeta"
import { menuJsonLd } from "@/data/structuredData"
import {
  menuItems,
  menuCategories,
  groupBySubcategory,
  slugify,
} from "@/data/menu"
import type { MenuItem } from "@/data/menu"

/**
 * Full Menu page — /menu
 *
 * Dark page hero → category tabs → grouped menu cards.
 * Based on Menu.jsx reference, restyled with the café design system.
 *
 * Every category panel is rendered (inactive ones are `hidden`) so
 * crawlers see the whole menu. `?category=<slug>` picks the open tab.
 */
export function MenuPage() {
  const [searchParams] = useSearchParams()
  const requested = categoryFromSlug(searchParams.get("category"))
  const [activeTab, setActiveTab] = useState(requested)
  const [lastRequested, setLastRequested] = useState(requested)
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  // Arrow keys / Home / End move between tabs (roving tabindex)
  const handleTabKeyDown = (event: KeyboardEvent, index: number) => {
    const last = menuCategories.length - 1
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = targets[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActiveTab(menuCategories[next])
    tabRefs.current[next]?.focus()
  }

  // A new ?category (e.g. a footer link while already on /menu) switches the tab.
  if (requested !== lastRequested) {
    setLastRequested(requested)
    setActiveTab(requested)
  }

  usePageMeta({
    title: "Menu & Prices | Kape Al Vista (Punta Roj 39), Kabankalan City",
    description:
      "Full menu with prices in pesos: burgers, hot and iced coffee, matcha, Thai iced tea and Thai food like pad thai and mango sticky rice at Kape Al Vista (Punta Roj 39), a Kabankalan City cafe.",
    path: "/menu",
    jsonLd: [menuJsonLd],
  })

  return (
    <main>
      {/* ── PAGE HERO ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-cafe-dark pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cafe-charcoal/80 via-cafe-dark to-cafe-charcoal/60" />
          <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-cafe-tan/20 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-cafe-tan uppercase">
            Our Offerings
          </p>
          <h1 className="mb-4 font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            The Menu
          </h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-white/55 sm:text-lg">
            Handcrafted coffee, gourmet burgers, and authentic Thai cooking —
            prepared fresh to order. Prices are in Philippine peso.
          </p>
        </div>
      </section>

      {/* ── MENU CONTENT ───────────────────────────────────────── */}
      <section
        className="bg-cafe-cream py-16 lg:py-24"
        aria-label="Menu by category"
      >
        <div ref={ref} className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className={`mb-14 flex flex-wrap justify-center gap-2 ${revealClass(isVisible)}`}
            style={revealStyle(0)}
          >
            {menuCategories.map((category, index) => {
              const id = slugify(category)
              const isActive = category === activeTab
              return (
                <button
                  key={category}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  type="button"
                  id={`tab-${id}`}
                  onClick={() => setActiveTab(category)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`relative rounded-lg border px-6 py-2.5 text-sm font-semibold transition-press active:scale-[0.97] ${
                    isActive
                      ? "border-cafe-brown text-white"
                      : "border-cafe-border bg-cafe-warm-white text-cafe-charcoal/70 hover:border-cafe-tan/40 hover:text-cafe-brown"
                  }`}
                >
                  {/* Active indicator cross-fades between tabs (opacity + scale) */}
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-px rounded-lg bg-cafe-brown shadow-[0_4px_16px_rgba(107,66,38,0.25)] transition-[opacity,scale] duration-200 ease-(--ease-out-soft) ${
                      isActive ? "scale-100 opacity-100" : "scale-95 opacity-0"
                    }`}
                  />
                  <span className="relative">{category}</span>
                </button>
              )
            })}
          </div>

          {/* Tab Panels — all rendered, inactive ones hidden */}
          {menuCategories.map((category) => {
            const id = slugify(category)
            const entries = Object.entries(
              groupBySubcategory(menuItems, category)
            )
            return (
              <div
                key={category}
                id={`panel-${id}`}
                role="tabpanel"
                aria-labelledby={`tab-${id}`}
                tabIndex={0}
                hidden={category !== activeTab}
                className="animate-panel-in"
              >
                {entries.length === 0 ? (
                  <p className="py-12 text-center text-cafe-muted">
                    New dishes are simmering. Check back soon.
                  </p>
                ) : (
                  entries.map(([sub, items]) => (
                    <div key={sub} className="mb-12 last:mb-0">
                      {sub !== "" && (
                        <h2 className="mb-8 font-heading text-2xl font-semibold text-cafe-dark">
                          {sub}
                        </h2>
                      )}
                      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item, index) => (
                          <MenuCard
                            key={item.name}
                            item={item}
                            index={index}
                            isVisible={isVisible}
                          />
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )
          })}

          <p className="mt-16 text-center text-sm text-cafe-muted">
            Menu and prices may vary. Ask our team about seasonal specials and
            daily brews. Some photos are illustrative.
          </p>
        </div>
      </section>
    </main>
  )
}

/** Category name for a ?category slug; unknown or missing → first category. */
function categoryFromSlug(slug: string | null): string {
  return (
    menuCategories.find((category) => slugify(category) === slug) ??
    menuCategories[0]
  )
}

/* ── Menu Card ─────────────────────────────────────────────── */

function MenuCard({
  item,
  index,
  isVisible,
}: {
  item: MenuItem
  index: number
  isVisible: boolean
}) {
  const [imageFailed, setImageFailed] = useState(false)

  // Outer div carries the staggered reveal; the card inside owns hover,
  // so the reveal delay never makes hover feel laggy.
  return (
    <div className={revealClass(isVisible)} style={revealStyle(index + 1)}>
      <div className="surface group flex h-full flex-col overflow-hidden rounded-2xl border border-cafe-border/40 bg-cafe-warm-white shadow-[0_2px_16px_rgba(59,35,20,0.03)] transition-[translate,box-shadow] duration-300 ease-(--ease-out-soft) hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(59,35,20,0.08)]">
        {/* Image / Placeholder */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-cafe-cream-alt/60 to-cafe-cream-alt/20">
          {item.image && !imageFailed ? (
            <>
              <img
                src={item.image}
                alt={item.name}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cafe-dark/15 via-transparent to-transparent" />
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-cafe-muted/30">
              {item.category === "Burgers" ? (
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M3 11h18M3 11c0-3.5 3-6 9-6s9 2.5 9 6M2 13c1-1 2-1 3 0s2 1 3 0 2-1 3 0 2 1 3 0 2-1 3 0 2 1 3 0M3 15h18M4 19h16" />
                </svg>
              ) : item.category === "Coffee" ? (
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M17 8h1a3 3 0 1 1 0 6h-1M3 8h14v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                  <line x1="6" y1="2" x2="6" y2="4" />
                  <line x1="10" y1="2" x2="10" y2="4" />
                  <line x1="14" y1="2" x2="14" y2="4" />
                </svg>
              ) : (
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M2 10h20M4 10c0 5 3 9 8 9s8-4 8-9M8 4l2 4M16 4l-2 4" />
                </svg>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-1.5 font-heading text-lg font-bold text-cafe-dark transition-colors duration-300 group-hover:text-cafe-brown">
            {item.name}
          </h3>
          <p className="mb-4 flex-1 text-sm leading-relaxed text-cafe-muted">
            {item.description}
          </p>
          <div className="mt-auto border-t border-cafe-border/40 pt-3">
            <span className="font-heading text-xl font-bold text-cafe-brown">
              {item.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
