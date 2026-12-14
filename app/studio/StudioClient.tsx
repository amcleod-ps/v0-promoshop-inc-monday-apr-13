"use client"

import { useState, useMemo, useEffect, useDeferredValue } from "react"
import Link from "next/link"
import { Search, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/studio/product-card"
import { ProductDetailModal } from "@/components/studio/product-detail-modal"
import { ProductSort } from "@/components/studio/product-sort"
import { sortProductsByPrice, type ProductSortOrder } from "@/lib/pricing/catalog-sort"
import { useLocale } from "@/lib/locale-context"
import { MapleLeaf } from "@/components/maple-leaf"
import { catalogGroupRank } from "@/lib/catalog-order"
import { CANADIAN_SOURCED_CATEGORY, isCanadianSourced } from "@/lib/canadian-sourced"
import { useSiteText } from "@/components/site-content-provider"
import { textFallback } from "@/lib/cms/text-slots"
import type { Product } from "@/lib/products"
import type { CustomerPricingState } from "@/lib/supabase/pricing"
import { useSitePricing } from "@/hooks/use-site-pricing"
import { BUDGET_RANGES, matchesBudget, type BudgetRangeId } from "@/lib/pricing/budget"
import { displayTag, regionTagForLocale, hasAnyRegionTag } from "@/lib/tags"

interface Props {
  products: Product[]
  categories: string[]
  brands: string[]
  /** Distinct team-managed filter tags across the catalog (canonical form). */
  tags: string[]
  pricing: CustomerPricingState
  /** Pre-selected category (from /studio?category=… deep links). */
  initialCategory?: string
  /** "canadian" renders the /canadian-sourced page: same catalog, opened on
   *  the Canadian Sourced category with its own heading. */
  view?: "studio" | "canadian"
}

/**
 * The selected-option marker for the sidebar filters, defined once so every
 * group matches and the shape is a one-line change. Abigail (Jul 7) asked to
 * replace the previous mark — a full-height red left border that bent around
 * the button's rounded corners into a "little red parenthesis" and grew with
 * wrapped labels — with "a line or little circle" sitting at the same
 * distance from the start of every label. This is the little circle; for a
 * short line use e.g. "w-2.5 h-0.5" instead.
 */
const FILTER_MARKER_SHAPE = "w-1.5 h-1.5 rounded-full"

function FilterOption({
  label,
  active,
  onClick,
  icon,
}: {
  label: string
  active: boolean
  onClick: () => void
  icon?: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-8 items-start gap-2 text-left text-[13px] font-semibold tracking-wide uppercase py-2 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef473f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ededed] ${
        active ? "text-black font-extrabold" : "text-[#6b6b6b] hover:text-black"
      }`}
    >
      {/* The marker keeps its slot in both states (transparent when idle) so
          labels never shift on selection; mt centres the dot on the first
          text line when a long label wraps. */}
      <span
        aria-hidden="true"
        className={`${FILTER_MARKER_SHAPE} mt-[6px] flex-shrink-0 ${
          active ? "bg-[#ef473f]" : "bg-transparent"
        }`}
      />
      {icon ? (
        <span className="flex items-center gap-1.5">
          {icon}
          <span>{label}</span>
        </span>
      ) : (
        <span>{label}</span>
      )}
    </button>
  )
}

export default function StudioClient({ products, categories: baseCategories, brands, tags, pricing, initialCategory, view = "studio" }: Props) {
  const { t, locale } = useLocale()
  const sitePricing = useSitePricing(pricing, products)
  const canadianView = view === "canadian"
  // The Canadian site (and the Canadian Sourced page) adds a "Canadian
  // Sourced" category right after "All", shown with a maple leaf.
  const showCanadianCategory = locale === "CAN" || canadianView
  const categories = useMemo(
    () =>
      showCanadianCategory
        ? [baseCategories[0], CANADIAN_SOURCED_CATEGORY, ...baseCategories.slice(1)]
        : baseCategories,
    [baseCategories, showCanadianCategory],
  )
  const pageEyebrow = useSiteText(
    "studio.page.eyebrow",
    `PromoShop Studio — Product ${t("Catalog")}`,
  )
  const studioHeading = useSiteText("studio.page.heading", textFallback("studio.page.heading"))
  const pageHeading = canadianView ? CANADIAN_SOURCED_CATEGORY : studioHeading
  const bannerHeading = useSiteText("studio.banner.heading", textFallback("studio.banner.heading"))
  const bannerBody = useSiteText(
    "studio.banner.body",
    `Start a quote to select quantities and full ${t("customization")} options for your project.`,
  )
  const bannerCta = useSiteText("studio.banner.cta", textFallback("studio.banner.cta"))
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState<ProductSortOrder>("recommended")
  const deferredSearchTerm = useDeferredValue(searchTerm)
  const [activeCategory, setActiveCategory] = useState(
    canadianView
      ? CANADIAN_SOURCED_CATEGORY
      : initialCategory && categories.includes(initialCategory)
        ? initialCategory
        : "All",
  )

  // Same-route navigations (the footer's Collections links render on
  // /studio itself, and back/forward moves between ?category= URLs) re-render
  // this mounted instance with a new prop — the useState initializer never
  // re-runs, so the prop change must be synced into state explicitly.
  useEffect(() => {
    if (initialCategory && categories.includes(initialCategory)) {
      setActiveCategory(initialCategory)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCategory])
  const [activeGender, setActiveGender] = useState("All")
  const [activeBrand, setActiveBrand] = useState("All")
  const [activeTag, setActiveTag] = useState("All")
  const [activeBudget, setActiveBudget] = useState<BudgetRangeId | "All">("All")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const activeFilterCount = [activeCategory, activeGender, activeBrand, activeTag, activeBudget].filter((value) => value !== "All").length

  const genders = ["All", "Men's", "Women's", "Unisex"]

  // The active region's tag ("canada"/"usa"). The US/Canada toggle drives a
  // SOFT prioritization (region products float up), not a hard filter — every
  // product stays visible, matching "mostly see Canada products first".
  const regionTag = regionTagForLocale(locale)
  const catalogHasRegionTags = useMemo(
    () => hasAnyRegionTag(products.map((p) => p.tags)),
    [products],
  )

  const filteredProducts = useMemo(() => {
    const searchLower = deferredSearchTerm.toLowerCase()
    const matched = products.filter((product) => {
      const catOk =
        activeCategory === "All" ||
        (activeCategory === CANADIAN_SOURCED_CATEGORY ? isCanadianSourced(product) : product.category === activeCategory)

      let genderOk = activeGender === "All"
      if (activeGender === "Men's") genderOk = product.gender.includes("Mens")
      else if (activeGender === "Women's") genderOk = product.gender.includes("Womens")
      else if (activeGender === "Unisex") genderOk = product.gender.includes("Unisex")

      const brandOk = activeBrand === "All" || product.brands.includes(activeBrand)
      const tagOk = activeTag === "All" || (product.tags ?? []).includes(activeTag)

      const searchOk =
        !deferredSearchTerm ||
        product.name.toLowerCase().includes(searchLower) ||
        product.sku.toLowerCase().includes(searchLower) ||
        product.brands.join(" ").toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower) ||
        (product.tags ?? []).join(" ").includes(searchLower)

      const budgetOk = activeBudget === "All" || !pricing.enabled || matchesBudget(product.sku, sitePricing.tiersBySku, activeBudget)

      return catOk && genderOk && brandOk && tagOk && budgetOk && searchOk
    })

    if (sortOrder === "price-asc" && pricing.enabled) return sortProductsByPrice(matched, sitePricing.tiersBySku)

    // Recommended order: pullovers, hoodies, polos, t-shirts, then the rest
    // (lib/catalog-order.ts). Within a group, region-tagged products come
    // first when the catalog has region tags; otherwise the seeded
    // sort_order is kept (explicit index tiebreak, no reliance on stability).
    return matched
      .map((p, i) => ({
        p,
        i,
        group: catalogGroupRank(p),
        region: catalogHasRegionTags && !(p.tags ?? []).includes(regionTag) ? 1 : 0,
      }))
      .sort((a, b) => a.group - b.group || a.region - b.region || a.i - b.i)
      .map((x) => x.p)
  }, [products, activeCategory, activeGender, activeBrand, activeTag, deferredSearchTerm, activeBudget, regionTag, catalogHasRegionTags, sortOrder, pricing.enabled, sitePricing])

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeProductDetail = () => {
    // The modal unmounts instantly when isOpen flips (it renders null), so
    // there is no exit animation to wait for.
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <div className="min-h-screen bg-[#ededed] text-[#111111] font-montserrat">
      <Header />

      {/* Header Section */}
      <main id="main-content" className="contents">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-10 sm:pt-12 pb-8 flex flex-wrap justify-between items-end gap-6">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] text-[#6b6b6b] uppercase mb-2.5">
            {pageEyebrow}
          </p>
          <h1 className="flex items-center gap-3 text-4xl sm:text-[2.75rem] xl:text-5xl font-extrabold uppercase tracking-tight leading-[1.08] text-black">
            {canadianView && <MapleLeaf className="h-9 w-9 sm:h-11 sm:w-11" />}
            {pageHeading}
          </h1>
        </div>
        <div className="flex items-center gap-4 flex-wrap w-full sm:w-auto">
          {/* Full-width on phones — the fixed 280px box overflowed viewports
              narrower than ~330px. */}
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888]" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="min-h-11 bg-black text-white pl-10 pr-4 py-3 rounded-md text-xs font-bold tracking-wider uppercase w-full sm:w-[260px] outline-none focus-visible:ring-2 focus-visible:ring-[#ef473f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ededed] placeholder:text-[#aaa]"
            />
          </div>
          <Link
            href="/my-quote"
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#ef473f] bg-[linear-gradient(#0002,#0002)] text-white px-5 py-3 font-extrabold text-xs tracking-wider uppercase rounded-md hover:bg-[#d93e36] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ededed]"
          >
            Build a Quote
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Body: Sidebar + Grid */}
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row px-6 lg:px-8 pb-20 gap-6 lg:gap-8">
        {/* Sidebar */}
        {/* top-44 clears the sticky site header (~165px tall on desktop) —
            with the old top-5 the filters pinned underneath it and were
            unreadable while scrolling. self-start is required for sticky to
            work inside a stretched flex row. */}
        <aside className="w-full lg:w-[180px] flex-shrink-0 lg:sticky lg:top-44 lg:self-start">
          <button type="button" aria-expanded={filtersOpen} aria-controls="catalog-filters"
            onClick={() => setFiltersOpen((open) => !open)}
            className="lg:hidden w-full min-h-11 flex items-center justify-between rounded-md border border-[#aaa] bg-white px-4 py-3 text-sm font-bold text-[#373a36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef473f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ededed]">
            <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            <span aria-hidden="true">{filtersOpen ? "−" : "+"}</span>
          </button>
          <div id="catalog-filters" className={`${filtersOpen ? "block" : "hidden"} lg:block pt-4 lg:pt-0`}>
          {activeFilterCount > 0 && (
            <button type="button" className="min-h-11 mb-3 text-sm font-semibold underline text-[#373a36]"
              onClick={() => { setActiveCategory("All"); setActiveGender("All"); setActiveBrand("All"); setActiveTag("All"); setActiveBudget("All") }}>
              Clear filters
            </button>
          )}
          {/* Category Filter */}
          <div className="mb-7">
            <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#555] mb-2.5 pb-2 border-b border-[#ccc]">
              Category
            </h2>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {categories.map((cat) => (
                <FilterOption
                  key={cat}
                  label={cat}
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  icon={cat === CANADIAN_SOURCED_CATEGORY ? <MapleLeaf className="h-4 w-4" /> : undefined}
                />
              ))}
            </div>
          </div>

          {/* Budget Filter: starting unit price as the site shows it (landed
              CAD on the Canadian site). Hidden when pricing is off. */}
          {pricing.enabled && (
            <div className="mb-7">
              <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#555] mb-2.5 pb-2 border-b border-[#ccc]">
                Budget per item
              </h2>
              <div className="flex flex-wrap lg:flex-col gap-1">
                <FilterOption label="Any budget" active={activeBudget === "All"} onClick={() => setActiveBudget("All")} />
                {BUDGET_RANGES.map((range) => (
                  <FilterOption
                    key={range.id}
                    label={range.label}
                    active={activeBudget === range.id}
                    onClick={() => setActiveBudget(range.id)}
                  />
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-snug text-[#666]">
                Based on the starting price per item{locale === "CAN" ? " in CAD" : ""}.
              </p>
            </div>
          )}

          {/* Gender Filter */}
          <div className="mb-7">
            <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#555] mb-2.5 pb-2 border-b border-[#ccc]">
              Gender
            </h2>
            <div className="flex flex-wrap lg:flex-col gap-1">
              {genders.map((gender) => (
                <FilterOption
                  key={gender}
                  label={gender}
                  active={activeGender === gender}
                  onClick={() => setActiveGender(gender)}
                />
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          {brands.length > 1 && (
            <div className="mb-7">
              <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#555] mb-2.5 pb-2 border-b border-[#ccc]">
                Brand
              </h2>
              <div className="flex flex-wrap lg:flex-col gap-1">
                {brands.map((brand) => (
                  <FilterOption
                    key={brand}
                    label={brand}
                    active={activeBrand === brand}
                    onClick={() => setActiveBrand(brand)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Tag Filter — team-managed (US/Canada plus any custom tags). Hard
              filter; the region soft-sort above is separate. */}
          {tags.length > 0 && (
            <div className="mb-7">
              <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#555] mb-2.5 pb-2 border-b border-[#ccc]">
                Tags
              </h2>
              <div className="flex flex-wrap lg:flex-col gap-1">
                {["All", ...tags.filter((tag) => tag !== "sourced from canada")].map((tag) => (
                  <FilterOption
                    key={tag}
                    label={tag === "All" ? "All" : displayTag(tag)}
                    active={activeTag === tag}
                    onClick={() => setActiveTag(tag)}
                  />
                ))}
              </div>
            </div>
          )}
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <ProductSort value={sortOrder} onChange={setSortOrder} pricingEnabled={pricing.enabled} />
          <p aria-live="polite" className="text-xs text-[#6b6b6b] tracking-wider uppercase font-semibold mb-5 pb-4 border-b border-[#ccc]">
            <span className="text-[#111111] font-extrabold">{filteredProducts.length}</span> product{filteredProducts.length !== 1 ? "s" : ""}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.sku}
                  product={product}
                  presentation="catalog"
                  onClick={() => openProductDetail(product)}
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            // The catalog itself is empty (fresh database / outage) — telling
            // the visitor to "try different filters" would be misleading.
            <div className="text-center py-16 text-[#6b6b6b]">
              <p className="font-extrabold text-2xl tracking-wider uppercase text-black mb-2">{t("Catalog")} Coming Soon</p>
              <p className="text-sm">
                We&apos;re stocking the studio. In the meantime,{" "}
                <Link href="/#contact" className="underline hover:text-black">contact us</Link> for product availability.
              </p>
            </div>
          ) : (
            <div className="text-center py-16 text-[#6b6b6b]">
              <p className="font-extrabold text-2xl tracking-wider uppercase text-black mb-2">No Results</p>
              <p className="text-sm">Try different filters or a new search term.</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-10">
      <div className="bg-black rounded-lg p-6 sm:p-8 lg:p-10 flex flex-wrap items-center justify-between gap-5">
        <div>
          <h2 className="font-extrabold text-xl lg:text-2xl uppercase text-white mb-1">
            {bannerHeading}
          </h2>
          <p className="text-[#999] text-sm">
            {bannerBody}
          </p>
        </div>
        <Link
          href="/my-quote"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#ef473f] bg-[linear-gradient(#0002,#0002)] text-white px-7 py-3.5 font-extrabold text-sm tracking-wider uppercase rounded-md hover:bg-[#d93e36] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        >
          {bannerCta}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
      </div>
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeProductDetail}
        pricingEnabled={pricing.enabled}
        tiers={selectedProduct ? sitePricing.tiersBySku[selectedProduct.sku] ?? [] : []}
      />
    </div>
  )
}
