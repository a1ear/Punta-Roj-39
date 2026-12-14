import { Hero } from "@/components/Hero"
import { PopularFoods } from "@/components/PopularFoods"
import { AboutUs } from "@/components/AboutUs"
import { MenuCTA } from "@/components/MenuCTA"
import { usePageMeta } from "@/hooks/usePageMeta"

/**
 * Homepage — /
 *
 * Section order: Hero → Best Sellers → About Us → Menu CTA
 * Categories and inline Menu sections removed.
 */
export function HomePage() {
  usePageMeta({
    title: "Kape Al Vista (Punta Roj 39) | Kabankalan City Cafe",
    description:
      "Kape Al Vista (Punta Roj 39) is a Kabankalan City cafe on Rojas Street serving handcrafted burgers, Thai food, espresso, iced coffee and Vietnamese coffee. Walk-ins welcome.",
    path: "/",
  })

  return (
    <main>
      <Hero />
      <PopularFoods />
      <AboutUs />
      <MenuCTA />
    </main>
  )
}
