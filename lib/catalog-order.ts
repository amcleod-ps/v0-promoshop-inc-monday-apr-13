/**
 * Default ("Recommended") catalogue order for the Studio and Canadian
 * Sourced pages, on both sites: pullovers first, then hoodies, polos,
 * t-shirts, then everything else. Groups are matched by category and name,
 * so products added later (in /admin or in code) fall into place on their own.
 */
const ZIP = /\b(1\/4|1\/2|quarter|half)[\s-]?zip\b/i
const HOODIE = /\bhood(ie|y)s?\b/i
const POLO = /\bpolo\b/i
const TEE = /\bt[\s-]?shirt\b|\btee\b/i

export const CATALOG_GROUPS = ["Pullovers", "Hoodies", "Polos", "T-Shirts", "Everything else"] as const

export function catalogGroupRank(product: { name: string; category: string }): number {
  const { name, category } = product
  if (category === "Jackets") return 4
  if (category === "Pullovers" || ZIP.test(name)) return 0
  if (HOODIE.test(name)) return 1
  if (POLO.test(name)) return 2
  if (TEE.test(name)) return 3
  return 4
}

/** Stable sort by group; ties keep their incoming order. */
export function sortByCatalogGroup<T extends { name: string; category: string }>(products: readonly T[]): T[] {
  return products
    .map((p, i) => ({ p, i, g: catalogGroupRank(p) }))
    .sort((a, b) => a.g - b.g || a.i - b.i)
    .map((x) => x.p)
}
