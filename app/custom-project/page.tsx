import type { Metadata } from "next"
import { LandingShell, FormWithAside } from "@/components/landing/landing-shell"
import { Placeholder } from "@/components/landing/placeholder"
import { ProjectRequestForm, type ProjectQuestion } from "@/components/landing/project-request-form"

// Linked from the Mopar case study. Questions and copy are placeholders until
// PromoShop sends the final versions; kept out of search results until then.
export const metadata: Metadata = {
  title: "Start Your Custom Creative Project",
  description: "From custom fridges to launch-day giveaways, tell us about your idea and we'll build it.",
  robots: { index: false, follow: true },
}

const QUESTIONS: ProjectQuestion[] = [
  { id: "goal", kind: "multi", label: "What do you want this project to do?",
    options: ["Drive traffic or sales", "Launch a product", "Reward employees", "Thank clients", "Support an event", "Something else"] },
  { id: "idea", kind: "textarea", label: "Tell us about your idea.", required: true, placeholder: "Even a rough idea is a great start..." },
  { id: "quantity", kind: "single", label: "Roughly how many pieces?", columns: 3,
    options: ["Under 50", "50 to 249", "250 to 999", "1,000 or more", "Not sure yet"] },
  { id: "budget", kind: "single", label: "What's your budget?", columns: 3,
    options: ["Under $5,000", "$5,000 to $15,000", "$15,000 to $50,000", "$50,000 or more", "Not sure yet"] },
  { id: "date", kind: "date", label: "When do you need it?" },
]

export default function CustomProjectPage() {
  return (
    <LandingShell eyebrow="Creative projects" title="Start your custom creative project." intro="Big idea or blank page, we'll help you build something people talk about. Answer a few questions and a PromoShop specialist will follow up.">
      <FormWithAside
        asideLabel="About creative projects"
        form={
          <>
            <Placeholder label="Placeholder questions" className="mb-10">
              <p className="text-sm text-[#ddd]">These questions are placeholders until PromoShop sends the final list.</p>
            </Placeholder>
            <ProjectRequestForm requestType="CUSTOM CREATIVE PROJECT REQUEST" questions={QUESTIONS} submitLabel="Send my project request" thanksHeading="Thanks! Your project request is in." />
          </>
        }
        aside={
          <>
            <h2 className="text-2xl font-black">What happens next</h2>
            <Placeholder>
              <p className="text-sm leading-relaxed text-[#ddd]">Copy goes here about the creative process: a discovery call, concepts and mockups, sampling, production and delivery.</p>
            </Placeholder>
          </>
        }
      />
    </LandingShell>
  )
}
