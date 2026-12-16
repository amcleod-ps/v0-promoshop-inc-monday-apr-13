import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Placeholder } from "@/components/landing/placeholder"

// Linked from the Maserati case study. Content to come from PromoShop; kept
// out of search results until then.
export const metadata: Metadata = {
  title: "Custom Apparel",
  description: "Fully custom apparel built to your brand: custom fits, fabrics, colours, labels and packaging.",
  robots: { index: false, follow: true },
}

export default function CustomApparelPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ef473f]" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-10 pb-10 lg:pt-16 lg:pb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-[#ef473f] uppercase mb-4">Custom apparel</p>
            <h1 className="font-montserrat font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-4xl">
              Apparel that looks like it came off a retail rack.
            </h1>
            <p className="mt-5 font-visby text-lg lg:text-xl text-[#cfcfcf] max-w-2xl">
              Custom fits, fabrics and colourways, finished with your own labels, tags and packaging.
            </p>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
            <Placeholder label="Content coming soon">
              <p className="font-visby text-base leading-relaxed text-[#ddd]">
                The full custom apparel page goes here once PromoShop supplies the content.
              </p>
            </Placeholder>
            <div className="mt-12 text-center">
              <Link
                href="/my-quote"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ef473f] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d93e36]"
              >
                Start a custom apparel quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
