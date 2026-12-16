import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Placeholder } from "@/components/landing/placeholder"
import { ProjectRequestForm, type ProjectQuestion } from "@/components/landing/project-request-form"

// Linked from the custom-hat case study. Pricing figures are placeholders
// until PromoShop supplies them, so the page stays out of search results.
export const metadata: Metadata = {
  title: "Start Your Custom Hat Order",
  description: "Tell us about your custom hats: style, quantity and the custom details you want. A PromoShop specialist will follow up with ideas and pricing.",
  robots: { index: false, follow: true },
}

const QUESTIONS: ProjectQuestion[] = [
  { id: "style", kind: "single", label: "Which style are you thinking?", hint: "Pick the closest match. We can recommend one if you're unsure.", required: true,
    options: ["Structured baseball cap", "Unstructured dad hat", "Trucker hat", "Flat-brim snapback", "Rope hat", "Not sure yet, recommend one"] },
  { id: "quantity", kind: "single", label: "How many hats do you need?", required: true, columns: 3,
    options: ["24 to 47", "48 to 143", "144 to 287", "288 or more", "Not sure yet"] },
  { id: "details", kind: "multi", label: "Which custom details would you like?",
    options: ["Custom front patch", "Side-panel embroidery", "Back embroidery", "Custom hang tag", "Custom inner seam tape", "Printed under-visor", "Custom packaging"] },
  { id: "colours", kind: "text", label: "What hat colours do you have in mind?", placeholder: "For example: white with a navy brim" },
  { id: "date", kind: "date", label: "When do you need them?" },
  { id: "notes", kind: "textarea", label: "Anything else we should know?", hint: "You can send artwork once a specialist reaches out.", placeholder: "Logo details, the inside phrasing you have in mind, an event or deadline..." },
]

const PRICE_POINTS = [
  { qty: "24 to 47 hats", price: "From $XX.XX per hat" },
  { qty: "48 to 143 hats", price: "From $XX.XX per hat" },
  { qty: "144 hats or more", price: "From $XX.XX per hat" },
]

export default function CustomHatsPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ef473f]" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-10 pb-10 lg:pt-16 lg:pb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-[#ef473f] uppercase mb-4">Custom hats</p>
            <h1 className="font-montserrat font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-4xl">
              Start your custom hat order.
            </h1>
            <p className="mt-5 font-visby text-lg lg:text-xl text-[#cfcfcf] max-w-2xl">
              Answer a few quick questions and a PromoShop specialist will follow up with design ideas and a quote. It takes about two minutes.
            </p>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
            <div className="lg:col-span-7">
              <ProjectRequestForm requestType="CUSTOM HAT ORDER REQUEST" questions={QUESTIONS} submitLabel="Send my hat request" thanksHeading="Thanks! Your hat request is in." />
            </div>

            <aside aria-labelledby="hat-pricing" className="lg:col-span-5">
              <div className="lg:sticky lg:top-48 space-y-6">
                <h2 id="hat-pricing" className="text-2xl font-black">Pricing guide</h2>
                <Placeholder label="Placeholder pricing">
                  <ul className="divide-y divide-white/10">
                    {PRICE_POINTS.map((p) => (
                      <li key={p.qty} className="flex items-center justify-between gap-4 py-3 text-sm">
                        <span className="text-[#ddd]">{p.qty}</span>
                        <span className="font-bold text-white">{p.price}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-white/60">
                    Pricing notes go here: the minimum order quantity, what&apos;s included (for example one front patch and one embroidery location), what each extra detail adds, and typical production time.
                  </p>
                </Placeholder>
                <p className="text-sm leading-relaxed text-white/60">
                  Final pricing depends on the hat style, decoration and quantity. Your specialist will confirm everything before production starts.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
