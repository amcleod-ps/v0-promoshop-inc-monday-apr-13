import assert from "node:assert/strict"
import test from "node:test"

import { catalogGroupRank, sortByCatalogGroup } from "../../lib/catalog-order"

const p = (name: string, category: string) => ({ name, category })

test("groups match the live catalogue's naming", () => {
  assert.equal(catalogGroupRank(p("Peter Millar Men's Perth Performance Quarter-Zip", "Pullovers")), 0)
  assert.equal(catalogGroupRank(p("Stio Divide Half Zip", "Sweaters")), 0)
  assert.equal(catalogGroupRank(p("TravisMathew Balboa Chest Stripe 1/4-Zip", "Pullovers")), 0)
  assert.equal(catalogGroupRank(p("Roots73 Men's MAPLEGROVE Fleece Hoodie", "Sweaters")), 1)
  assert.equal(catalogGroupRank(p("Patagonia Women's Tropic Comfort Natural UPF Hoody", "Sweaters")), 1)
  assert.equal(catalogGroupRank(p("Levelwear Ashby Men's Polo", "Tops")), 2)
  assert.equal(catalogGroupRank(p("Johnnie-O Men's Course Short Sleeve T-Shirt", "Tops")), 3)
  assert.equal(catalogGroupRank(p("Johnnie-O Men's Course Long Sleeve T Shirt", "Tops")), 3)
  assert.equal(catalogGroupRank(p("Rhone Origin Tee - Classic", "Tops")), 3)
  assert.equal(catalogGroupRank(p("TravisMathew Balboa Hooded Full-Zip Jacket", "Jackets")), 4)
  assert.equal(catalogGroupRank(p("Stanley Quencher ProTour Tumbler 30oz", "Drinkware")), 4)
})

test("sorting is stable within each group", () => {
  const items = [p("Tumbler", "Drinkware"), p("A Polo", "Tops"), p("B Hoodie", "Sweaters"), p("C Tee", "Tops"), p("D 1/4 Zip", "Pullovers"), p("E Polo", "Tops")]
  assert.deepEqual(sortByCatalogGroup(items).map((x) => x.name), ["D 1/4 Zip", "B Hoodie", "A Polo", "E Polo", "C Tee", "Tumbler"])
})
