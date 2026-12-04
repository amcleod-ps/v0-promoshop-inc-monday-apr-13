import assert from "node:assert/strict"
import test from "node:test"

import { dutyClassForCategory, landedCadUnitPrice, siteCurrency, siteTiers } from "../../lib/pricing/landed"

test("landed CAD = USD x 1.45 x (1 + duty) x 1.05, rounded half-up to cents", () => {
  // 145.00 USD apparel: 145 * 1.45 * 1.18 * 1.05 = 260.495... -> 260.50 (half-up of 260.4953)
  assert.equal(landedCadUnitPrice("145.00", "Tops"), (145 * 1.45 * 1.18 * 1.05).toFixed(2))
  assert.equal(landedCadUnitPrice("100.00", "Pullovers"), "179.66") // 100*1.45*1.18*1.05 = 179.655
  assert.equal(landedCadUnitPrice("100.00", "Hats"), "172.04") // 100*1.45*1.13*1.05 = 172.0425
  assert.equal(landedCadUnitPrice("100.00", "Drinkware"), "161.39") // 100*1.45*1.06*1.05 = 161.385
  assert.equal(landedCadUnitPrice("10", "Bags"), "16.14") // 16.1385
  assert.equal(landedCadUnitPrice("not a price", "Tops"), null)
})

test("duty classes", () => {
  for (const c of ["Tops", "Pullovers", "Sweaters", "Jackets", "Vests"]) assert.equal(dutyClassForCategory(c), "apparel", c)
  assert.equal(dutyClassForCategory("Hats"), "hats")
  for (const c of ["Bags", "Drinkware", "Accessories", "Sports", "Tech", ""]) assert.equal(dutyClassForCategory(c), "hardGoods", c)
})

test("the Canadian site converts USD-priced SKUs only; the US site is unchanged", () => {
  const tiers = { "TOP 100": [{ tierStartQuantity: 1, unitPriceUsd: "100.00" }], "BAG 109": [{ tierStartQuantity: 1, unitPriceUsd: "168.00" }] }
  const cat = (sku: string) => (sku === "TOP 100" ? "Tops" : "Bags")
  assert.deepEqual(siteTiers(tiers, "USA", cat), tiers)
  const can = siteTiers(tiers, "CAN", cat)
  assert.equal(can["TOP 100"][0].unitPriceUsd, "179.66")
  assert.equal(can["BAG 109"][0].unitPriceUsd, "168.00")
  assert.equal(siteCurrency("TOP 100", "CAN"), "CAD")
  assert.equal(siteCurrency("TOP 100", "USA"), "USD")
  assert.equal(siteCurrency("BAG 109", "USA"), "CAD")
})
