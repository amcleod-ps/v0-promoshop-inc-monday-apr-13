import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { LandingShell } from "@/components/landing/landing-shell"
import { Placeholder, PlaceholderValue } from "@/components/landing/placeholder"
import { ProjectRequestForm, type ProjectQuestion } from "@/components/landing/project-request-form"

// Linked from the Maserati case study. Three tiers: basic, premium and a
// fully custom retail line. Prices, minimums and timelines are placeholders
// until PromoShop supplies them, so the page stays out of search results.
export const metadata: Metadata = {
  title: "Custom Apparel",
  description: "Custom apparel for every budget: everyday essentials, premium brands with your logo, or a fully custom retail-quality line.",
  robots: { index: false, follow: true },
}

const LINE_QUESTIONS: ProjectQuestion[] = [
  { id: "pieces", kind: "multi", label: "Which pieces would be in your line?",
    options: ["T-shirts", "Polos", "Quarter-zips", "Hoodies and crewnecks", "Jackets and vests", "Headwear", "Something else"] },
  { id: "quantity", kind: "single", label: "Roughly how many pieces in total?", required: true, columns: 3,
    options: ["Under 250", "250 to 499", "500 to 999", "1,000 or more", "Not sure yet"] },
  { id: "details", kind: "multi", label: "Which retail details matter most?",
    options: ["Custom fits", "Custom fabrics", "Custom colourways", "Woven neck labels", "Printed care tags", "Branded hang tags", "Retail-ready packaging"] },
  { id: "date", kind: "date", label: "When do you need it?" },
  { id: "notes", kind: "textarea", label: "Tell us about your line.", placeholder: "Who it's for, where it will be sold or given, brands you love the look of..." },
]

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">{label}</dt>
      <dd className="mt-1 text-base text-white">{children}</dd>
    </div>
  )
}

function TierCta({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wider transition-colors ${
        secondary ? "border border-white/30 text-white hover:border-white" : "bg-[#ef473f] text-white hover:bg-[#d93e36]"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  )
}

function ProductTile({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#f3f3f3]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain" />
    </div>
  )
}

export default function CustomApparelPage() {
  return (
    <LandingShell
      eyebrow="Custom apparel"
      title="Apparel for every brand and every budget."
      intro="From everyday team tees to a fully custom retail line, choose the level that fits your project. Every option is decorated with your logo and backed by our team from the first sample to the final delivery."
    >
      {/* Jump links to the three tiers */}
      <nav aria-label="Apparel options" className="border-t border-white/10">
        <ol className="mx-auto flex max-w-7xl flex-wrap gap-2 px-6 py-5 lg:px-8">
          {[["basic", "01 Basic"], ["premium", "02 Premium"], ["fully-custom", "03 Fully custom"]].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="inline-block rounded-full border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#ddd] hover:border-[#ef473f] hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* 01 Basic */}
      <section id="basic" aria-labelledby="basic-title" className="scroll-mt-40 border-t border-white/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <ProductTile src="/products/canada/swe-115/grey-mix.webp" alt="Grey fleece hoodie" />
            <ProductTile src="/products/canada/pul-021/oatmeal.webp" alt="Oatmeal microfleece pullover" />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef473f]">01 · Basic custom apparel</p>
            <h2 id="basic-title" className="mt-3 text-3xl font-black tracking-tight lg:text-5xl">Everyday essentials, done right.</h2>
            <div className="mt-6 space-y-4 font-visby text-base leading-relaxed text-[#ddd] lg:text-lg">
              <p>Dependable, comfortable staples your team will actually wear: tees, hoodies, polos and quarter-zips from trusted wholesale brands, decorated with your logo through screen printing, embroidery or heat transfer.</p>
              <p>Ideal for staff uniforms, events, giveaways and volunteer teams, when you need quality pieces at a price that scales.</p>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Fact label="Starting at"><PlaceholderValue>$XX</PlaceholderValue> per piece</Fact>
              <Fact label="Minimums"><PlaceholderValue>XX</PlaceholderValue> pieces</Fact>
            </dl>
            <div className="mt-8"><TierCta href="/studio">View a few options</TierCta></div>
          </div>
        </div>
      </section>

      {/* 02 Premium */}
      <section id="premium" aria-labelledby="premium-title" className="scroll-mt-40 border-t border-white/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:order-2 lg:col-span-6">
            <ProductTile src="/products/canada/jak-002/smoked-pearl-grey.webp" alt="The North Face full-zip fleece jacket" />
            <ProductTile src="/products/canada/top-127/navy.webp" alt="FootJoy speckle print polo" />
          </div>
          <div className="lg:order-1 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef473f]">02 · Premium custom apparel</p>
            <h2 id="premium-title" className="mt-3 text-3xl font-black tracking-tight lg:text-5xl">The brands people love, with your logo.</h2>
            <div className="mt-6 space-y-4 font-visby text-base leading-relaxed text-[#ddd] lg:text-lg">
              <p>Put your logo on the names people already seek out, including The North Face, Peter Millar, TravisMathew, FootJoy, adidas and Roots73.</p>
              <p>Premium fabrics, modern fits and refined, tone-on-tone decoration make these the pieces people keep in rotation. They&apos;re perfect for client gifts, leadership teams and employee rewards.</p>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Fact label="Starting at"><PlaceholderValue>$XX</PlaceholderValue> per piece</Fact>
              <Fact label="Minimums"><PlaceholderValue>XX</PlaceholderValue> pieces</Fact>
            </dl>
            <div className="mt-8"><TierCta href="/brands">View premium options</TierCta></div>
          </div>
        </div>
      </section>

      {/* 03 Fully custom */}
      <section id="fully-custom" aria-labelledby="custom-title" className="scroll-mt-40 border-t border-white/10 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
              <video
                className="aspect-video w-full object-contain"
                src="/case-studies/maserati-apparel.mp4"
                poster="/case-studies/maserati-apparel-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Video of the custom Maserati apparel line: tees, hoodies and quarter-zips with the trident logo"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef473f]">03 · Fully custom retail line</p>
            <h2 id="custom-title" className="mt-3 text-3xl font-black tracking-tight lg:text-5xl">Your own label, built from the ground up.</h2>
            <div className="mt-6 space-y-4 font-visby text-base leading-relaxed text-[#ddd] lg:text-lg">
              <p>When your apparel needs to feel premium, not promotional, we build it from scratch. Custom fits, fabrics and colourways are developed to your spec, then finished with the details that make a real label: custom woven neck labels, printed care tags, branded hang tags and retail-ready packaging.</p>
              <p>It&apos;s the same process behind the 12-piece retail line we created for Maserati&apos;s corporate dealer store. It&apos;s every detail you&apos;d expect from a retail brand, built for yours.</p>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Fact label="Minimums"><PlaceholderValue>XX</PlaceholderValue> pieces per style</Fact>
              <Fact label="Timeline"><PlaceholderValue>X to X</PlaceholderValue> weeks, including samples</Fact>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <TierCta href="#start-your-line">Start your custom line</TierCta>
              <TierCta href="/case-studies#maserati" secondary>See the Maserati project</TierCta>
            </div>
          </div>
        </div>
      </section>

      {/* Fully custom line questionnaire */}
      <section id="start-your-line" aria-labelledby="start-line-title" className="scroll-mt-40 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
          <h2 id="start-line-title" className="text-3xl font-black tracking-tight lg:text-4xl">Start your custom line.</h2>
          <p className="mt-3 font-visby text-lg text-[#cfcfcf]">Tell us about your line and a PromoShop specialist will follow up to plan samples, timing and pricing.</p>
          <Placeholder label="Placeholder questions" className="mt-8 mb-10">
            <p className="text-sm text-[#ddd]">These questions are placeholders until PromoShop sends the final list.</p>
          </Placeholder>
          <ProjectRequestForm requestType="FULLY CUSTOM APPAREL LINE REQUEST" questions={LINE_QUESTIONS} submitLabel="Send my line request" thanksHeading="Thanks! Your custom line request is in." />
        </div>
      </section>
    </LandingShell>
  )
}
