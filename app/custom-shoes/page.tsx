import type { Metadata } from "next"
import { LandingShell, FormWithAside } from "@/components/landing/landing-shell"
import { Placeholder } from "@/components/landing/placeholder"
import { ProjectRequestForm, type ProjectQuestion } from "@/components/landing/project-request-form"

// Linked from the custom-sneakers case study. The questions are placeholders
// until PromoShop sends the final list; kept out of search results until then.
export const metadata: Metadata = {
  title: "Start Your Custom Shoe Project",
  description: "Custom sneakers from Nike, Adidas, New Balance, Converse, Vans, Jordan and more, built around your brand. Minimums as low as 1.",
  robots: { index: false, follow: true },
}

const QUESTIONS: ProjectQuestion[] = [
  { id: "brand", kind: "multi", label: "Which shoe brands are you interested in?",
    options: ["Nike", "Jordan", "Adidas", "New Balance", "Converse", "Vans", "Not sure yet, recommend one"] },
  { id: "quantity", kind: "single", label: "How many pairs do you need?", required: true, columns: 3,
    options: ["1 to 11", "12 to 49", "50 to 99", "100 or more", "Not sure yet"] },
  { id: "customization", kind: "multi", label: "What would you like to customize?",
    options: ["Colours", "Logos", "Custom artwork", "Laces", "Insoles", "Custom box and packaging"] },
  { id: "use", kind: "single", label: "What are they for?",
    options: ["Employee gifts", "Client or VIP gifts", "An event or launch", "Team or staff uniforms", "Something else"] },
  { id: "date", kind: "date", label: "When do you need them?" },
  { id: "notes", kind: "textarea", label: "Tell us about your idea.", placeholder: "The look you're going for, colours, where your logo should go..." },
]

export default function CustomShoesPage() {
  return (
    <LandingShell eyebrow="Custom shoes" title="Start your custom shoe project." intro="Retail favourites, made completely yours. Answer a few questions and a PromoShop specialist will follow up with design ideas and pricing. Minimums as low as 1!">
      <FormWithAside
        asideLabel="About custom shoes"
        form={
          <>
            <Placeholder label="Placeholder questions" className="mb-10">
              <p className="text-sm text-[#ddd]">These questions are placeholders until PromoShop sends the final list.</p>
            </Placeholder>
            <ProjectRequestForm requestType="CUSTOM SHOE PROJECT REQUEST" questions={QUESTIONS} submitLabel="Send my shoe request" thanksHeading="Thanks! Your shoe request is in." />
          </>
        }
        aside={
          <>
            <h2 className="text-2xl font-black">How it works</h2>
            <Placeholder>
              <ol className="list-decimal space-y-2 pl-5 text-sm text-[#ddd]">
                <li>Tell us your idea and quantities.</li>
                <li>We send design mockups and pricing.</li>
                <li>You approve, and we produce and ship.</li>
              </ol>
              <p className="mt-4 text-xs leading-relaxed text-white/60">Pricing, production time and sizing notes go here.</p>
            </Placeholder>
          </>
        }
      />
    </LandingShell>
  )
}
