import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"

import { STAGED_BRANDS, STAGED_BRAND_LIFESTYLE, STAGED_PRICE_TIERS, STAGED_PRODUCTS } from "../../lib/seed-data/canadian-additions"
import { productPriceCurrency } from "../../lib/pricing/source"
import { isCanadianSourced } from "../../lib/canadian-sourced"

test("staged Canadian products are CAD-priced and Canadian sourced", () => {
  assert.equal(STAGED_PRODUCTS.length, 23)
  for (const p of STAGED_PRODUCTS) {
    assert.equal(productPriceCurrency(p.sku), "CAD", p.sku)
    assert.equal(isCanadianSourced(p), true, p.sku)
  }
})

test("every staged product has a known brand, sizes, colours and existing images", () => {
  const slugs = new Set(STAGED_BRANDS.map((b) => b.slug))
  const skus = new Set<string>()
  for (const p of STAGED_PRODUCTS) {
    assert.ok(!skus.has(p.sku), `duplicate ${p.sku}`)
    skus.add(p.sku)
    assert.ok(p.brandSlugs.every((s) => slugs.has(s)), p.sku)
    assert.ok(p.sizes.length > 0, p.sku)
    assert.ok(p.colours.length > 0, p.sku)
    for (const c of p.colours) {
      assert.match(c.hex, /^#[0-9a-f]{6}$/, `${p.sku} ${c.name}`)
      for (const img of c.images) assert.ok(existsSync(join("public", img)), img)
    }
  }
})

test("staged price tiers start at 1 unit, increase, and decrease in price", () => {
  for (const p of STAGED_PRODUCTS) {
    const tiers = STAGED_PRICE_TIERS[p.sku]
    assert.ok(tiers && tiers.length === 4, p.sku)
    assert.deepEqual(tiers.map((t) => t.tierStartQuantity), [1, 12, 24, 48], p.sku)
    const prices = tiers.map((t) => Number(t.unitPriceUsd))
    for (let i = 1; i < prices.length; i++) assert.ok(prices[i] < prices[i - 1], p.sku)
    for (const t of tiers) assert.match(t.unitPriceUsd, /^\d+\.\d{2}$/, p.sku)
  }
})

test("every staged brand header photo points at an existing file", () => {
  const slugs = new Set(STAGED_BRANDS.map((b) => b.slug))
  for (const [slug, src] of Object.entries(STAGED_BRAND_LIFESTYLE)) {
    assert.ok(slugs.has(slug), slug)
    assert.ok(existsSync(join("public", src)), src)
  }
})
