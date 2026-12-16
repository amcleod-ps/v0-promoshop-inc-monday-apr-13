import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

/** Dark page frame shared by the case-study landing pages (kitting, mailers,
 *  custom hats/shoes/apparel, creative projects). */
export function LandingShell({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />
      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ef473f]" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-10 pb-10 lg:pt-16 lg:pb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-[#ef473f] uppercase mb-4">{eyebrow}</p>
            <h1 className="font-montserrat font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-4xl">{title}</h1>
            <p className="mt-5 font-visby text-lg lg:text-xl text-[#cfcfcf] max-w-2xl">{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  )
}

/** Two-column body: questionnaire on the left, info panel on the right. */
export function FormWithAside({ form, aside, asideLabel }: { form: ReactNode; aside: ReactNode; asideLabel: string }) {
  return (
    <section className="border-t border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-20">
        <div className="lg:col-span-7">{form}</div>
        <aside aria-label={asideLabel} className="lg:col-span-5">
          <div className="lg:sticky lg:top-48 space-y-6">{aside}</div>
        </aside>
      </div>
    </section>
  )
}
