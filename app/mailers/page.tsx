import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { LandingShell } from "@/components/landing/landing-shell"
import { Placeholder } from "@/components/landing/placeholder"

// Linked from the Versailles and Sharkfest case studies. Content to come;
// kept out of search results until then.
export const metadata: Metadata = {
  title: "Mailers",
  description: "Dimensional mailers and press kits that get opened, shared and remembered.",
  robots: { index: false, follow: true },
}

export default function MailersPage() {
  return (
    <LandingShell eyebrow="Mailers" title="Mailers that get opened." intro="Dimensional mailers, press kits and launch boxes designed to make an entrance, from the first touch to the last reveal.">
      <section className="border-t border-white/10">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:px-8 lg:py-24">
          <Placeholder label="Content coming soon">
            <p className="font-visby text-base leading-relaxed text-[#ddd]">
              The mailer options page goes here once PromoShop supplies the content, for example mailer types, past projects and videos.
            </p>
          </Placeholder>
          <div className="mt-12 text-center">
            <Link href="/my-quote" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ef473f] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d93e36]">
              Start a mailer quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </LandingShell>
  )
}
