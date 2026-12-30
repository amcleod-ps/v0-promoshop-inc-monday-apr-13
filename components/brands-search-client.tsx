"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { SiteImage } from "@/components/site-image"
import { brandLifestyleId } from "@/lib/image-registry"
import { useImageSrc } from "@/hooks/use-image-src"
import { useSiteText } from "@/components/site-content-provider"
import { imageFitClass, imageFitKey, normalizeImageFit } from "@/lib/image-fit"
import { MapleLeaf } from "@/components/maple-leaf"
import { STAGED_BRAND_LIFESTYLE } from "@/lib/seed-data/canadian-additions"
import { useLocale } from "@/lib/locale-context"

interface Brand {
  id: string
  slug: string
  name: string
  description: string
  logoUrl: string | null
  website?: string | null
  categories: string[]
  featured?: boolean
  /** Has CAD-priced (Canadian-sourced) products; listed under that heading. */
  canadianSourced?: boolean
}

interface BrandsSearchClientProps {
  brands: Brand[]
}

/**
 * The image area at the top of a brand card. Prefers the brand's header
 * image — the same `brand.<slug>.lifestyle` slot the detail-page hero
 * (BrandHero) renders, managed in the dashboard's Images tab — and falls
 * back to today's logo-on-grey box (then to the name as text) when no
 * header image is configured, so cards without one look exactly as before.
 * The photo frame is aspect-[8/3], matching the slot's recommended
 * 1600×600 landscape source, so a well-sized upload shows uncropped; the
 * admin's cover/contain choice for the slot is respected like BrandHero.
 */
function BrandCardMedia({ brand }: { brand: Brand }) {
  const headerId = brandLifestyleId(brand.slug)
  const defaultHeader = STAGED_BRAND_LIFESTYLE[brand.slug] ?? ""
  const headerSrc = useImageSrc(headerId, defaultHeader)
  const headerFit = normalizeImageFit(useSiteText(imageFitKey(headerId), "cover"))

  if (headerSrc) {
    return (
      <div className="relative w-full aspect-[8/3] bg-[#f5f5f5] rounded overflow-hidden mb-6">
        <SiteImage
          imageId={headerId}
          defaultSrc={defaultHeader}
          // Decorative here — the card heading right below carries the brand
          // name; an admin-entered alt_text still wins inside SiteImage.
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          // Cards render ~330-660 CSS px wide; 1000w keeps a Squarespace-hosted
          // source sharp on 2x screens instead of upscaling a low format= hint.
          minSrcWidth={1000}
          className={`${imageFitClass(headerFit)} ${
            headerFit === "cover"
              ? "transition-transform duration-500 group-hover:scale-105"
              : ""
          }`}
        />
      </div>
    )
  }

  return (
    <div className="w-full h-20 bg-[#f5f5f5] rounded flex items-center justify-center mb-6 group-hover:bg-[#fef2f2] transition-colors overflow-hidden px-4">
      <BrandLogo
        brand={brand}
        fallbackClassName="font-montserrat font-bold text-xl tracking-wider text-[#373a36]/60 group-hover:text-[#b8322c] transition-colors uppercase"
      />
    </div>
  )
}

export function BrandsSearchClient({ brands }: BrandsSearchClientProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const { locale } = useLocale()

  const filteredBrands = useMemo(() => {
    if (!searchTerm.trim()) return brands
    const term = searchTerm.toLowerCase()
    return brands.filter(
      (brand) =>
        brand.name.toLowerCase().includes(term) ||
        brand.description.toLowerCase().includes(term) ||
        brand.categories.some((cat) => cat.toLowerCase().includes(term))
    )
  }, [brands, searchTerm])

  // Two titled groups. The Canadian site lists Canadian-sourced brands first,
  // the US site lists US-sourced brands first. Within each, featured brands
  // keep their place at the front.
  const byFeatured = (list: Brand[]) => [...list.filter((b) => b.featured), ...list.filter((b) => !b.featured)]
  const canadianBrands = useMemo(
    () => byFeatured(filteredBrands.filter((b) => b.canadianSourced)),
    [filteredBrands],
  )
  const usBrands = useMemo(
    () => byFeatured(filteredBrands.filter((b) => !b.canadianSourced)),
    [filteredBrands],
  )
  const canadianGroup = { id: "canadian-sourced-brands", title: "Canadian Sourced Brands", leaf: true, brands: canadianBrands }
  const usGroup = { id: "us-sourced-brands", title: "US Sourced Brands", leaf: false, brands: usBrands }
  const groups = (locale === "USA" ? [usGroup, canadianGroup] : [canadianGroup, usGroup])
    .filter((group) => group.brands.length > 0)

  return (
    <>
      {/* Search Bar */}
      <section className="pb-6 px-6 lg:px-8 bg-[#f9f9f9]">
        <div className="mx-auto max-w-7xl">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#767676]" aria-hidden="true" />
            <input
              type="text"
              aria-label="Search brands"
              placeholder="Search brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#767676] text-[#1a1a1a] pl-12 pr-4 py-3.5 rounded-lg text-sm font-visby tracking-wide outline-none placeholder:text-[#767676] focus:border-[#ef473f] focus-visible:ring-2 focus-visible:ring-[#ef473f] transition-colors shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Screen-reader result count (parity with the studio filter count). */}
      <p aria-live="polite" className="sr-only">
        {filteredBrands.length} {filteredBrands.length === 1 ? "brand" : "brands"} found
      </p>

      {groups.map((group, index) => (
        <section
          key={group.id}
          aria-labelledby={group.id}
          className={`px-6 lg:px-8 ${index === 0 ? "pt-6 pb-12" : "py-12 border-t border-[#eee]"}`}
        >
          <div className="mx-auto max-w-7xl">
            <h2
              id={group.id}
              className="mb-6 flex items-center gap-2.5 font-montserrat font-bold text-lg uppercase tracking-wider text-[#1a1a1a]"
            >
              {group.leaf && <MapleLeaf className="h-6 w-6" />}
              {group.title}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.brands.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/brands/${brand.slug}`}
                  className="group bg-white border border-[#e5e5e5] rounded-lg p-8 hover:border-[#ef473f] hover:shadow-md transition-all duration-300"
                >
                  <BrandCardMedia brand={brand} />

                  <h3 className="font-montserrat font-bold text-lg text-[#1a1a1a] mb-2 group-hover:text-[#b8322c] transition-colors">
                    {brand.name}
                  </h3>

                  {brand.categories[0] && (
                    <p className="text-xs font-bold tracking-wider uppercase text-[#b8322c] mb-2">
                      {brand.categories[0]}
                    </p>
                  )}

                  {brand.description && (
                    <p className="text-sm text-[#666] leading-relaxed mb-4 font-visby">
                      {brand.description}
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-[#b8322c] text-sm font-semibold uppercase tracking-wider">
                    View Products
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* No Results — "try a different search" only makes sense when the
          visitor actually searched; an empty catalog gets honest copy. */}
      {filteredBrands.length === 0 && (
        <section className="py-16 px-6 lg:px-8" aria-live="polite">
          <div className="mx-auto max-w-7xl text-center">
            {brands.length === 0 ? (
              <>
                <p className="text-xl font-montserrat font-bold text-[#1a1a1a] mb-2">Brand Lineup Coming Soon</p>
                <p className="text-[#666] font-visby">
                  We&apos;re curating our brand partners. <Link href="/#contact" className="underline hover:text-[#1a1a1a]">Contact us</Link> for availability.
                </p>
              </>
            ) : (
              <>
                <p className="text-xl font-montserrat font-bold text-[#1a1a1a] mb-2">No Brands Found</p>
                <p className="text-[#666] font-visby">Try a different search term.</p>
              </>
            )}
          </div>
        </section>
      )}
    </>
  )
}
