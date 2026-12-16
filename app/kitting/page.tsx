import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Placeholder } from "@/components/landing/placeholder"

// Linked from the GrowCo case study. Kept out of search results until the
// placeholder sections are filled in.
export const metadata: Metadata = {
  title: "Kitting",
  description: "Holiday kits, new-employee packages and gift kits, personalized, packed and delivered ready to hand out.",
  robots: { index: false, follow: true },
}

export default function KittingPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ef473f]" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-10 pb-10 lg:pt-16 lg:pb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-[#ef473f] uppercase mb-4">Kitting</p>
            <h1 className="font-montserrat font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-4xl">
              Kits that arrive ready to impress.
            </h1>
            <p className="mt-5 font-visby text-lg lg:text-xl text-[#cfcfcf] max-w-2xl">
              We source, personalize, pack and ship every piece, so your team can hand out something memorable without lifting a finger.
            </p>
          </div>
        </section>

        {/* 1. Holiday kitting (the GrowCo project) */}
        <section aria-labelledby="holiday-title" className="border-t border-white/10 py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
                <video
                  className="aspect-video w-full object-contain"
                  src="/case-studies/holiday-kitting.mp4"
                  poster="/case-studies/holiday-kitting-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Video of the GrowCo holiday kit: a tumbler personalized with an employee's name, branded gloves and a gift bag with a name tag"
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef473f]">01 · Holiday kitting</p>
              <h2 id="holiday-title" className="mt-3 text-3xl font-black tracking-tight lg:text-4xl">Personal, down to the name.</h2>
              <div className="mt-6 space-y-4 font-visby text-base leading-relaxed text-[#ddd] lg:text-lg">
                <p>A great gift says &ldquo;we thought of you.&rdquo; A great gift with your name on it says it louder. For GrowCo, every employee received a tumbler personalized with their first name and last initial, paired with branded gloves for the season.</p>
                <p>Each set was packed into a holiday gift bag with a personalized name tag on the front, so every kit arrived ready to hand out: no sorting, no guesswork.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. New employee packages */}
        <section aria-labelledby="onboarding-title" className="border-t border-white/10 py-16 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-7 lg:order-2">
              <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
                <video
                  className="aspect-video w-full object-contain"
                  src="/case-studies/new-employee-kit.mp4"
                  poster="/case-studies/new-employee-kit-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Video of a new employee kit: branded quarter-zip and polos, a YETI tumbler, a notebook and a backpack"
                />
              </div>
            </div>
            <div className="lg:col-span-5 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef473f]">02 · New employee packages</p>
              <h2 id="onboarding-title" className="mt-3 text-3xl font-black tracking-tight lg:text-4xl">Day One, Done Right.</h2>
              <div className="mt-6 space-y-4 font-visby text-base leading-relaxed text-[#ddd] lg:text-lg">
                <p>First impressions go both ways. The way you welcome a new hire tells them a lot about where they&apos;ve landed, and a thoughtful kit on day one says &ldquo;we&apos;re glad you&apos;re here&rdquo; before anyone says a word.</p>
                <p>Our new employee kits start with products people actually want: premium apparel, everyday drinkware, quality notebooks and more. Each piece is branded with your logo, with embroidery on apparel, laser engraving on drinkware and debossing on journals, so everything looks retail, not promotional.</p>
                <p>Then we bring it all together. Every kit is packed into a custom branded bag and finished with a personalized welcome tag, so each new team member gets something that feels like it was made just for them.</p>
              </div>
              <p className="mt-6 text-xl font-black tracking-tight text-white lg:text-2xl">Personalized welcome kits, ready for every new hire. Let&apos;s build yours.</p>
            </div>
          </div>
        </section>

        {/* Closing note */}
        <section aria-labelledby="kitting-close" className="border-t border-white/10">
          <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-28">
            <h2 id="kitting-close" className="text-3xl font-black tracking-tight lg:text-5xl">
              Elevate any gift or giveaway with a kitted package.
            </h2>
            <Placeholder className="mx-auto mt-8 max-w-2xl text-left">
              <p className="font-visby text-base leading-relaxed text-[#ddd]">
                Supporting copy goes here, for example the other occasions you kit for (client appreciation, events, milestones and awards), packaging options and turnaround times.
              </p>
            </Placeholder>
            <Link
              href="/my-quote"
              className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ef473f] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d93e36]"
            >
              Start a kitting quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
