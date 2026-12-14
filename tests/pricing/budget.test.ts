import assert from "node:assert/strict"
import test from "node:test"

import { matchesBudget } from "../../lib/pricing/budget"

const tiers = {
  A: [{ tierStartQuantity: 1, unitPriceUsd: "49.99" }, { tierStartQuantity: 48, unitPriceUsd: "40.00" }],
  B: [{ tierStartQuantity: 1, unitPriceUsd: "50.00" }],
  C: [{ tierStartQuantity: 1, unitPriceUsd: "149.99" }],
  D: [{ tierStartQuantity: 1, unitPriceUsd: "150.00" }],
}

test("budget ranges use the starting price, min inclusive and max exclusive", () => {
  assert.equal(matchesBudget("A", tiers, "under-50"), true)
  assert.equal(matchesBudget("B", tiers, "under-50"), false)
  assert.equal(matchesBudget("B", tiers, "50-100"), true)
  assert.equal(matchesBudget("C", tiers, "100-150"), true)
  assert.equal(matchesBudget("D", tiers, "150-plus"), true)
  assert.equal(matchesBudget("D", tiers, "100-150"), false)
})

test("unpriced products never match a budget", () => {
  assert.equal(matchesBudget("Z", tiers, "under-50"), false)
})
