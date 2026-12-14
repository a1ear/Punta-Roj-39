/**
 * Schema.org JSON-LD built from site.ts and menu.ts, so search engines
 * read the same name, address, hours and prices the page shows.
 *
 * Telephone and social profiles are left out on purpose: the phone
 * number is still a placeholder and the Facebook page is unconfirmed.
 */

import { site } from "@/data/site"
import { menuCategories, menuItems } from "@/data/menu"

const WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]

/** Absolute URL on the canonical origin. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href
}

/** "Monday – Friday" → ["Monday", …, "Friday"]; "Saturday" → ["Saturday"]. */
function expandDays(days: string): string[] {
  const [from, to = from] = days.split(/\s*[–-]\s*/)
  const start = WEEK.indexOf(from.trim())
  const end = WEEK.indexOf(to.trim())
  if (start === -1 || end === -1 || end < start) return []
  return WEEK.slice(start, end + 1)
}

/** "9:00 AM" → "09:00"; returns null when the text isn't a clock time. */
function to24h(time: string): string | null {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return null
  let hours = Number(match[1]) % 12
  if (match[3].toUpperCase() === "PM") hours += 12
  return `${String(hours).padStart(2, "0")}:${match[2]}`
}

function openingHours() {
  return site.hours.flatMap(({ days, time }) => {
    const [opens, closes] = time.split(/\s*[–-]\s*/).map(to24h)
    const dayOfWeek = expandDays(days)
    if (!opens || !closes || dayOfWeek.length === 0) return []
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek, opens, closes }]
  })
}

/** "₱125" → 125 */
function priceValue(price: string): number | null {
  const value = Number(price.replace(/[^\d.]/g, ""))
  return Number.isFinite(value) && value > 0 ? value : null
}

export const restaurantJsonLd = {
  "@type": "Restaurant",
  "@id": absoluteUrl("/#restaurant"),
  name: site.name,
  alternateName: ["Punta Roj 39", "Punta Rojas"],
  description: site.description,
  keywords:
    "Kape Al Vista, Punta Roj 39, Punta Rojas, Kabankalan City cafe, burgers, Thai food, coffee, Vietnamese coffee",
  url: absoluteUrl("/"),
  image: absoluteUrl("/images/og-image.jpg"),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "PH",
  },
  servesCuisine: menuCategories,
  priceRange: "₱",
  openingHoursSpecification: openingHours(),
  hasMenu: absoluteUrl("/menu"),
  // The contact page says walk-ins only, no reservations.
  acceptsReservations: false,
}

export const menuJsonLd = {
  "@type": "Menu",
  "@id": absoluteUrl("/menu#menu"),
  name: `${site.name} menu`,
  url: absoluteUrl("/menu"),
  hasMenuSection: menuCategories.map((category) => ({
    "@type": "MenuSection",
    name: category,
    hasMenuItem: menuItems
      .filter((item) => item.category === category)
      .map((item) => {
        const price = priceValue(item.price)
        return {
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(item.image && { image: absoluteUrl(item.image) }),
          ...(price !== null && {
            offers: { "@type": "Offer", price, priceCurrency: "PHP" },
          }),
        }
      }),
  })),
}
