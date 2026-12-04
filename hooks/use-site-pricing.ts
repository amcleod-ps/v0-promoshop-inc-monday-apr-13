"use client"

import { useMemo } from "react"

import { useLocale } from "@/lib/locale-context"
import { siteTiers } from "@/lib/pricing/landed"
import type { CustomerPricingState } from "@/lib/supabase/pricing"

/**
 * Pricing as the current site shows it. On the Canadian site, U.S.-sourced
 * (USD) tiers become landed CAD (exchange, duty by category, GST); the US site
 * is unchanged. Every price display and the price sort read through this.
 */
export function useSitePricing(
  pricing: CustomerPricingState,
  products: ReadonlyArray<{ sku: string; category?: string }>,
): CustomerPricingState {
  const { locale } = useLocale()
  return useMemo(() => {
    if (!pricing.enabled || locale !== "CAN") return pricing
    const categoryBySku = new Map(products.map((p) => [p.sku, p.category]))
    return { enabled: true, tiersBySku: siteTiers(pricing.tiersBySku, locale, (sku) => categoryBySku.get(sku)) }
  }, [pricing, products, locale])
}
