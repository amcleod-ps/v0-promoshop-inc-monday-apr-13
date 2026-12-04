import type { Locale } from "@/lib/cms/locale"
import { normalizeUnitPriceUsd } from "./money"
import { productPriceCurrency, type PricingCurrency } from "./source"
import type { PriceTier, PricingTierMap } from "./types"

/**
 * Landed CAD pricing for U.S.-sourced products on the Canadian site:
 *
 *   CAD = USD × 1.45 (exchange) × (1 + duty) × 1.05 (GST)
 *
 * Duty depends on what the product is: 18% apparel, 13% hats/beanies,
 * 6% hard goods. Arithmetic is exact (BigInt ten-thousandths) and the unit
 * price is rounded once, half-up, to cents.
 */
export const LANDED_EXCHANGE_RATE = "1.45"
export const LANDED_GST_RATE = "0.05"
export const LANDED_DUTY = { apparel: "0.18", hats: "0.13", hardGoods: "0.06" } as const

const APPAREL = new Set(["tops", "pullovers", "sweaters", "jackets", "vests", "outerwear", "pants", "shorts", "apparel", "polos", "hoodies"])
const HATS = new Set(["hats", "headwear", "beanies", "caps"])

export type DutyClass = keyof typeof LANDED_DUTY

export function dutyClassForCategory(category: string | undefined | null): DutyClass {
  const c = (category ?? "").trim().toLowerCase()
  if (HATS.has(c)) return "hats"
  if (APPAREL.has(c)) return "apparel"
  return "hardGoods"
}

/** "0.18" -> BigInt(18) (hundredths) */
function hundredths(rate: string): bigint {
  const [whole, frac = ""] = rate.split(".")
  return BigInt(whole) * BigInt(100) + BigInt((frac + "00").slice(0, 2))
}

/** Converts one USD unit price to landed CAD, or null for an invalid price. */
export function landedCadUnitPrice(unitPriceUsd: string, category: string | undefined | null): string | null {
  const normalized = normalizeUnitPriceUsd(unitPriceUsd)
  if (normalized === null) return null
  const [w, f = ""] = normalized.split(".")
  const usd4 = BigInt(w) * BigInt(10000) + BigInt((f + "0000").slice(0, 4)) // ten-thousandths
  const fx = hundredths(LANDED_EXCHANGE_RATE) // 145
  const duty = BigInt(100) + hundredths(LANDED_DUTY[dutyClassForCategory(category)]) // 118 / 113 / 106
  const gst = BigInt(100) + hundredths(LANDED_GST_RATE) // 105
  // usd4 × fx/100 × duty/100 × gst/100, in ten-thousandths; then half-up to cents.
  const num = usd4 * fx * duty * gst
  const den = BigInt(100) * BigInt(100) * BigInt(100) * BigInt(100) // also converts ten-thousandths -> cents
  const cents = (num * BigInt(2) + den) / (den * BigInt(2))
  return `${cents / BigInt(100)}.${(cents % BigInt(100)).toString().padStart(2, "0")}`
}

export function landedCadTiers(tiers: readonly PriceTier[], category: string | undefined | null): PriceTier[] | null {
  const out: PriceTier[] = []
  for (const t of tiers) {
    const cad = landedCadUnitPrice(t.unitPriceUsd, category)
    if (cad === null) return null
    out.push({ tierStartQuantity: t.tierStartQuantity, unitPriceUsd: cad })
  }
  return out
}

/** The currency a SKU is shown and quoted in on a given site. */
export function siteCurrency(sku: string, site: Locale): PricingCurrency {
  return site === "CAN" ? "CAD" : productPriceCurrency(sku)
}

/**
 * Tiers as the given site shows them: on the Canadian site every USD-priced
 * SKU is converted to landed CAD (using its category); everything else is
 * returned unchanged. A SKU whose tiers cannot be converted is dropped, so it
 * reads as unpriced rather than showing a wrong currency.
 */
export function siteTiers(
  tiersBySku: PricingTierMap,
  site: Locale,
  categoryBySku: (sku: string) => string | undefined | null,
): PricingTierMap {
  if (site !== "CAN") return tiersBySku
  const out: Record<string, readonly PriceTier[]> = {}
  for (const [sku, tiers] of Object.entries(tiersBySku)) {
    if (productPriceCurrency(sku) !== "USD") {
      out[sku] = tiers
      continue
    }
    const converted = landedCadTiers(tiers, categoryBySku(sku))
    if (converted) out[sku] = converted
  }
  return out
}
