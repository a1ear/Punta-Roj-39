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
    title: "Kape Al Vista | Burgers, Coffee & Thai Food in Kabankalan City",
    description:
      "Handcrafted burgers, espresso and iced coffee, and Thai dishes like pad thai at Kape Al Vista on Rojas Street, Kabankalan City, Negros Occidental. Walk-ins welcome.",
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
