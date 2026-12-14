import { catalogStartingPrice } from "./catalog-sort"
import type { PricingTierMap } from "./types"

/**
 * Studio "Budget per item" filter. A product matches on its starting unit
 * price (the smallest listed quantity, as the site shows it), so the filter
 * agrees with the price sort and the product modal. Unpriced products never
 * match a budget range.
 */
export const BUDGET_RANGES = [
  { id: "under-50", label: "Under $50", min: 0, max: 50 },
  { id: "50-100", label: "$50 to $100", min: 50, max: 100 },
  { id: "100-150", label: "$100 to $150", min: 100, max: 150 },
  { id: "150-plus", label: "$150 and up", min: 150, max: Infinity },
] as const

export type BudgetRangeId = (typeof BUDGET_RANGES)[number]["id"]

/** min is inclusive, max exclusive: $50.00 is in "$50 to $100". */
export function matchesBudget(sku: string, tiersBySku: PricingTierMap, rangeId: BudgetRangeId): boolean {
  const range = BUDGET_RANGES.find((r) => r.id === rangeId)
  const price = catalogStartingPrice(sku, tiersBySku)
  if (!range || price === null) return false
  const amount = Number(price)
  return amount >= range.min && amount < range.max
}
