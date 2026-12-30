"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { Menu, X, ShoppingBag, Phone, User, LogOut } from "lucide-react"
import { useLocale } from "@/lib/locale-context"
import { HOME_CONTENT } from "@/lib/cms/home"
import { SiteImage } from "@/components/site-image"
import { useAuth } from "@/lib/auth/AuthProvider"
import { useSiteText, useSiteContentMap } from "@/components/site-content-provider"
import { textFallback } from "@/lib/cms/text-slots"
import { imageSizeKey, normalizeImageSize, pickBySize } from "@/lib/image-size"

const CANADIAN_SOURCED_NAV = { name: "Canadian Sourced", href: "/canadian-sourced" }

const navigation = [
  { name: "Home", href: "/" },
  { name: "Studio", href: "/studio" },
  { name: "Brands", href: "/brands" },
  { name: "About", href: "/about" },
  { name: "Collections", href: "/collections" },
  { name: "Go Custom", href: "/case-studies" },
]

// Module-level (not defined inside Header's render) so React keeps a stable
// component identity instead of remounting the toggle on every re-render.
function LocaleToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLocale()
  return (
    <div className={`inline-flex items-center rounded-full border border-[#e5e5e5] p-0.5 ${className}`} role="group" aria-label="Select region">
      <button
        type="button"
        onClick={() => setLocale("CAN")}
        aria-label="Canada"
        title="Canada"
        aria-pressed={locale === "CAN"}
        className={`flex min-h-11 min-w-11 items-center justify-center px-2 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8322c] focus-visible:ring-offset-2 ${
          locale === "CAN"
            ? "bg-[#b8322c] text-white"
            : "text-[#373a36] hover:text-[#b8322c]"
        }`}
      >
        <Image src="/images/flags/ca.svg" alt="" width={28} height={21} className="rounded-sm" />
      </button>
      <button
        type="button"
        onClick={() => setLocale("USA")}
        aria-label="United States"
        title="United States"
        aria-pressed={locale === "USA"}
        className={`flex min-h-11 min-w-11 items-center justify-center px-2 py-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8322c] focus-visible:ring-offset-2 ${
          locale === "USA"
            ? "bg-[#b8322c] text-white"
            : "text-[#373a36] hover:text-[#b8322c]"
        }`}
      >
        <Image src="/images/flags/us.svg" alt="" width={28} height={21} className="rounded-sm" />
      </button>
    </div>
  )
}

export function Header() {
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [accountError, setAccountError] = useState("")
  const pathname = usePathname()
  const { config, locale } = useLocale()
  // The Canadian site adds "Canadian Sourced" between Studio and Brands.
  const navItems =
    locale === "CAN"
      ? [...navigation.slice(0, 2), CANADIAN_SOURCED_NAV, ...navigation.slice(2)]
      : navigation
  const { isAuthenticated, user, signOut } = useAuth()
  const handleSignOut = async () => {
    setAccountError("")
    try { await signOut() } catch { setAccountError("The account service cannot close the session. Try again.") }
  }
  const quoteCta = useSiteText("header.cta", textFallback("header.cta"))
  // Admin-chosen logo size (Images tab → Site logo → Display size). w-auto
  // keeps the 3:2 ratio; the nav row grows to the taller logo, so scaling up
  // reflows rather than overlapping. Sizes are kept compact so the sticky
  // header leaves most of the screen to the page; once the visitor scrolls
  // the logo steps down one more notch.
  const logoSize = normalizeImageSize(useSiteContentMap()[imageSizeKey("site.logo")]?.value)
  const logoClass = pickBySize(logoSize, scrolled
    ? { sm: "h-11 lg:h-12 w-auto", md: "h-12 lg:h-14 w-auto", lg: "h-14 lg:h-16 w-auto" }
    : { sm: "h-12 lg:h-16 w-auto", md: "h-14 lg:h-20 w-auto", lg: "h-16 lg:h-24 w-auto" },
  )

  useEffect(() => {
    // Hysteresis: shrinking the logo shortens the page a little, so a
    // single threshold could flip back and forth right at the boundary.
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled((prev) => (prev ? y > 40 : y > 120))
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close the mobile menu on any navigation — including back/forward, which
  // changes pathname without firing the per-link onClick that otherwise
  // closes it (the menu would stay open over the new page).
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  // Escape closes the open mobile menu (expected for a disclosure control).
  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [mobileMenuOpen])

  return (
    // -top-8 (the utility bar's fixed h-8): the dark phone/sign-in strip
    // scrolls away with the page and only the nav row stays pinned.
    // The header itself is transparent and click-through; only the utility
    // strip and the floating glass pill paint and take clicks, so page
    // content shows (blurred) through and around the pill as it scrolls by.
    <header className="pointer-events-none sticky -top-8 z-50">
      {/* Top utility bar */}
      <div className="pointer-events-auto bg-[#373a36] text-white">
        <div className="mx-auto max-w-[1600px] h-8 px-6 lg:px-8 xl:px-10 flex items-center justify-between">
          <a
            href={config.primaryContact.phoneHref}
            className="flex items-center gap-1.5 text-xs font-visby"
          >
            <Phone className="w-3 h-3" />
            {config.supportLineLabel}
          </a>
          <div className="hidden sm:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/account" className="flex items-center gap-1.5 text-xs font-visby hover:text-[#ffb4af]">
                  <User className="w-3 h-3" aria-hidden="true" />
                  {user?.firstName || user?.email}
                </Link>
                <Link href="/my-requests" className="text-xs font-visby underline">My quote requests</Link>
                <button
                  type="button"
                  onClick={() => { void handleSignOut() }}
                  className="flex items-center gap-1.5 text-xs font-visby hover:text-[#ffb4af] transition-colors"
                >
                  <LogOut className="w-3 h-3" aria-hidden="true" />
                  Sign out
                </button>
              </>
            ) : (
              <Link href="/sign-in" className="flex items-center gap-1.5 text-xs font-visby hover:text-[#ffb4af] transition-colors">
                <User className="w-3 h-3" aria-hidden="true" />
                Sign in
              </Link>
            )}
            <Link href="/my-quote" className="flex items-center gap-1.5 text-xs font-visby hover:text-[#ffb4af] transition-colors">
              <ShoppingBag className="w-3 h-3" aria-hidden="true" />
              My Quote
            </Link>
          </div>
        </div>
      </div>
      {accountError && <p role="alert" className="pointer-events-auto px-6 py-3 bg-red-50 text-[#b8322c]">{accountError}</p>}

      {/* Main nav */}
      {/* Logo hard left, quote CTA + region toggle hard right, menu spread
          across the middle. Below xl (1024-1279px) the menu drops to its own
          centred row so it never has to squeeze; from xl it sits in line.
          "Start my quote" is not repeated in the menu: the red CTA is it. */}
      {/* Floating glass pill: translucent white with a backdrop blur, a
          hairline highlight border and a soft shadow that deepens once the
          page scrolls. Below xl the menu wraps to a second row, so the pill
          relaxes to a rounded card there and becomes a full pill from xl. */}
      <div className="px-3 pt-2 sm:px-4 lg:pt-3">
      <nav className={`pointer-events-auto mx-auto max-w-[1560px] flex flex-wrap items-center justify-between gap-x-6 rounded-[1.75rem] xl:rounded-full border border-white/70 bg-white/80 backdrop-blur-xl backdrop-saturate-150 pl-4 pr-3 py-0.5 lg:pl-6 lg:pr-3 lg:py-1 ring-1 ring-black/5 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)]" : "shadow-[0_4px_20px_-8px_rgba(0,0,0,0.15)]"
      }`}>
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 order-1">
          {/* Declared dimensions must match the real 3:2 file ratio or the
              nav reflows when the image decodes (layout shift). */}
          <SiteImage
            imageId="site.logo"
            defaultSrc={HOME_CONTENT.hero.logo}
            alt={HOME_CONTENT.hero.logoAlt}
            width={165}
            height={110}
            className={`${logoClass} transition-[height] duration-300`}
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex order-3 xl:order-2 w-full xl:w-auto xl:flex-1 items-center justify-center gap-x-8 xl:gap-x-6 2xl:gap-x-10 mt-0.5 border-t border-black/5 xl:mt-0 xl:border-0">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap text-xs 2xl:text-[13px] font-bold uppercase tracking-wider px-1 py-1.5 xl:py-2 transition-colors ${
                  isActive
                    ? "text-[#b8322c] underline decoration-2 underline-offset-8"
                    : "text-[#373a36] hover:text-[#b8322c]"
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex order-2 xl:order-3 items-center gap-4">
          <LocaleToggle />
          <Link
            href="/my-quote"
            className="shimmer-cta relative flex items-center gap-2 whitespace-nowrap bg-[#b8322c] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#a62d27] transition-colors"
          >
            <ShoppingBag className="w-4 h-4 shrink-0 relative z-10" aria-hidden="true" />
            <span className="relative z-10">{quoteCta}</span>
          </Link>
        </div>

        {/* Mobile menu button — padded so the tap target clears 44px. */}
        <button
          type="button"
          className="lg:hidden order-2 text-[#373a36] p-2.5 -mr-2.5 rounded-full hover:bg-[#f5f5f5] transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          ref={menuButtonRef}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">{mobileMenuOpen ? "Close menu" : "Open menu"}</span>
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="pointer-events-auto mx-3 mt-2 sm:mx-4 max-h-[calc(100dvh-110px)] overflow-y-auto lg:hidden rounded-3xl border border-white/60 bg-white/85 backdrop-blur-xl ring-1 ring-black/5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)]">
          <div className="space-y-1 px-6 py-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`block py-3 text-base font-bold uppercase tracking-wider transition-colors ${
                    isActive ? "text-[#b8322c] underline underline-offset-4" : "text-[#373a36] hover:text-[#b8322c]"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              )
            })}
            <div className="pt-4 border-t border-[#e5e5e5] flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider uppercase text-[#6b6b6b]">Region</span>
                <LocaleToggle />
              </div>
              <a
                href={config.primaryContact.phoneHref}
                className="flex items-center gap-2 py-2 text-sm font-semibold text-[#666]"
              >
                <Phone className="w-4 h-4" />
                {config.primaryContact.phone}
              </a>
              <Link
                href="/my-quote"
                className="flex items-center justify-center gap-2 bg-[#b8322c] text-white py-3 font-bold uppercase tracking-wider text-sm rounded-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ShoppingBag className="w-4 h-4" />
                {quoteCta}
              </Link>
              {isAuthenticated ? (
                <>
                <Link href="/account" className="block py-2 text-sm font-bold text-center">My account</Link>
                <Link href="/my-requests" className="block py-2 text-sm font-bold text-center">My quote requests</Link>
                <button
                  type="button"
                  onClick={() => {
                    void handleSignOut()
                    setMobileMenuOpen(false)
                  }}
                  className="block w-full py-2 text-sm font-bold uppercase tracking-wider text-[#373a36] text-center"
                >
                  Sign out{user?.firstName ? ` (${user.firstName})` : ""}
                </button>
                </>
              ) : (
                <Link
                  href="/sign-in"
                  className="block py-2 text-sm font-bold uppercase tracking-wider text-[#373a36] text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
