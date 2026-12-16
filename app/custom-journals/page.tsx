import type { Metadata } from "next"
import { LandingShell, FormWithAside } from "@/components/landing/landing-shell"
import { Placeholder } from "@/components/landing/placeholder"
import { ProjectRequestForm, type ProjectQuestion } from "@/components/landing/project-request-form"

// Linked from the custom-journal case study. Questions and pricing are
// placeholders until PromoShop supplies them; kept out of search results.
export const metadata: Metadata = {
  title: "Start Your Custom Journal",
  description: "Custom journals designed from cover to last page: embossed covers, custom photo pages and your brand on every page.",
  robots: { index: false, follow: true },
}

const QUESTIONS: ProjectQuestion[] = [
  { id: "size", kind: "single", label: "Which size are you thinking?", required: true,
    options: ["Pocket (about 3.5 x 5.5 in)", "Medium (about 5 x 8.25 in)", "Large (about 7.5 x 10 in)", "Not sure yet, recommend one"] },
  { id: "quantity", kind: "single", label: "How many journals do you need?", required: true, columns: 3,
    options: ["25 to 99", "100 to 249", "250 to 499", "500 or more", "Not sure yet"] },
  { id: "details", kind: "multi", label: "Which custom details would you like?",
    options: ["Blind-embossed cover logo", "Foil-stamped cover logo", "Custom photo pages", "Logo on every page", "Custom elastic band colour", "Custom gift box or sleeve"] },
  { id: "cover", kind: "text", label: "What cover colour do you have in mind?", placeholder: "For example: black soft-touch" },
  { id: "date", kind: "date", label: "When do you need them?" },
  { id: "notes", kind: "textarea", label: "Anything else we should know?", hint: "You can send logos and photography once a specialist reaches out.", placeholder: "Your event or occasion, the story you want the photo pages to tell..." },
]

const PRICE_POINTS = [
  { qty: "25 to 99 journals", price: "From $XX.XX each" },
  { qty: "100 to 249 journals", price: "From $XX.XX each" },
  { qty: "250 journals or more", price: "From $XX.XX each" },
]

export default function CustomJournalsPage() {
  return (
    <LandingShell
      eyebrow="Custom journals"
      title="Start your custom journal."
      intro="Designed from cover to last page. Answer a few quick questions and a PromoShop specialist will follow up with design ideas and a quote."
    >
      <FormWithAside
        asideLabel="Journal pricing guide"
        form={
          <>
            <Placeholder label="Placeholder questions" className="mb-10">
              <p className="text-sm text-[#ddd]">These questions are placeholders until PromoShop sends the final list.</p>
            </Placeholder>
            <ProjectRequestForm requestType="CUSTOM JOURNAL REQUEST" questions={QUESTIONS} submitLabel="Send my journal request" thanksHeading="Thanks! Your journal request is in." />
          </>
        }
        aside={
          <>
            <h2 className="text-2xl font-black">Pricing guide</h2>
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
                Pricing notes go here: the minimum order, what&apos;s included (for example one cover deboss and a logo on every page), what custom photo pages add, and typical production time.
              </p>
            </Placeholder>
            <p className="text-sm leading-relaxed text-white/60">
              Final pricing depends on size, decoration and quantity. Your specialist will confirm everything before production starts.
            </p>
          </>
        }
      />
    </LandingShell>
  )
}
