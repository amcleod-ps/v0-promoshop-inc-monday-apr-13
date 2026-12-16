"use client"

import { useState } from "react"
import Link from "next/link"
import { submitQuoteRequest } from "@/app/actions/quotes"
import { HoneypotField } from "@/components/honeypot-field"
import { useLocale } from "@/lib/locale-context"
import { useQuote } from "@/lib/quote-context"

/**
 * Questionnaire used by the case-study landing pages (custom hats, custom
 * shoes, creative projects). Answers are written into the message of a
 * normal quote request, so they reach the team like any other quote.
 */
type ChoiceQuestion = { id: string; kind: "single" | "multi"; label: string; hint?: string; options: string[]; required?: boolean; columns?: 2 | 3 }
type TextQuestion = { id: string; kind: "text" | "textarea" | "date"; label: string; hint?: string; placeholder?: string; required?: boolean }
export type ProjectQuestion = ChoiceQuestion | TextQuestion
const isChoice = (q: ProjectQuestion): q is ChoiceQuestion => q.kind === "single" || q.kind === "multi"

const input = "w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#ef473f]"
const fieldLabel = "mb-2 block text-sm font-semibold text-white"
const choice = (on: boolean) =>
  `flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-[#ef473f] ${
    on ? "border-[#ef473f] bg-[#ef473f]/10 text-white" : "border-white/15 bg-white/[0.03] text-[#ddd] hover:border-white/40"
  }`

export function ProjectRequestForm({
  requestType,
  questions,
  submitLabel,
  thanksHeading,
}: {
  /** First line of the message the team receives, e.g. "CUSTOM HAT ORDER REQUEST". */
  requestType: string
  questions: ProjectQuestion[]
  submitLabel: string
  thanksHeading: string
}) {
  const { locale } = useLocale()
  const { contactInfo, setContactInfo } = useQuote()
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [hpCheck, setHpCheck] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  const value = (id: string) => answers[id]
  const set = (id: string, v: string | string[]) => setAnswers((a) => ({ ...a, [id]: v }))
  const toggle = (id: string, option: string) => {
    const cur = (answers[id] as string[] | undefined) ?? []
    set(id, cur.includes(option) ? cur.filter((x) => x !== option) : [...cur, option])
  }
  const answered = (id: string) => {
    const v = answers[id]
    return Array.isArray(v) ? v.length > 0 : typeof v === "string" && v.trim() !== ""
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const missing = [
      ...questions.filter((q) => q.required && !answered(q.id)).map((q) => q.label.replace(/\?$/, "").toLowerCase()),
      !contactInfo.firstName.trim() && "your first name",
      !contactInfo.lastName.trim() && "your last name",
      !contactInfo.email.trim() && "your email",
    ].filter(Boolean)
    if (missing.length) { setError(`Please answer: ${missing.join("; ")}.`); return }
    const message = [
      requestType,
      ...questions.map((q) => {
        const v = answers[q.id]
        const text = Array.isArray(v) ? v.join(", ") : (v ?? "").trim()
        return text ? `${q.label} ${text}` : null
      }),
    ].filter(Boolean).join("\n")
    const quantity = answers.quantity
    setBusy(true)
    try {
      const result = await submitQuoteRequest({
        first_name: contactInfo.firstName,
        last_name: contactInfo.lastName,
        email: contactInfo.email,
        phone: contactInfo.phone || undefined,
        company: contactInfo.company || undefined,
        quantity_range: typeof quantity === "string" && quantity ? quantity : undefined,
        message,
        hp_check: hpCheck || undefined,
        site: locale,
      })
      if (result.success) setSent(true)
      else setError(result.error || "Something went wrong sending your request. Please try again.")
    } catch {
      setError("Something went wrong sending your request. Check your connection and try again.")
    } finally {
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-white/15 bg-white/[0.04] p-8 text-center">
        <h2 className="text-2xl font-black">{thanksHeading}</h2>
        <p className="mt-3 font-visby text-[#ddd]">A PromoShop specialist will be in touch with ideas and pricing.</p>
        <Link href="/case-studies" className="mt-6 inline-block text-sm font-bold uppercase tracking-wider text-[#ef473f] underline underline-offset-4">Back to case studies</Link>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-10" aria-describedby={error ? "project-error" : undefined}>
      {questions.map((q, i) => {
        const n = `${i + 1}.`
        if (isChoice(q)) {
          const cols = q.columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
          return (
            <fieldset key={q.id}>
              <legend className="mb-1 text-lg font-black">{n} {q.label}</legend>
              <p className="mb-4 text-sm text-white/60">{q.hint ?? (q.kind === "multi" ? "Select all that apply." : "")}</p>
              <div className={`grid gap-2 ${cols}`}>
                {q.options.map((o) => {
                  const on = q.kind === "multi" ? ((value(q.id) as string[] | undefined) ?? []).includes(o) : value(q.id) === o
                  return (
                    <label key={o} className={choice(on)}>
                      <input
                        type={q.kind === "multi" ? "checkbox" : "radio"}
                        name={q.id}
                        value={o}
                        checked={on}
                        onChange={() => (q.kind === "multi" ? toggle(q.id, o) : set(q.id, o))}
                        className="accent-[#ef473f]"
                      />
                      {o}
                    </label>
                  )
                })}
              </div>
            </fieldset>
          )
        }
        const tq = q as TextQuestion
        const id = `project-${q.id}`
        return (
          <div key={q.id}>
            <label htmlFor={id} className="mb-1 block text-lg font-black">{n} {q.label}</label>
            {q.hint && <p className="mb-3 text-sm text-white/60">{q.hint}</p>}
            {q.kind === "textarea" ? (
              <textarea id={id} rows={4} maxLength={4000} value={(value(q.id) as string) ?? ""} onChange={(e) => set(q.id, e.target.value)} placeholder={tq.placeholder} className={`${input} resize-none`} />
            ) : (
              <input id={id} type={q.kind === "date" ? "date" : "text"} maxLength={300} value={(value(q.id) as string) ?? ""} onChange={(e) => set(q.id, e.target.value)} placeholder={tq.placeholder} className={`${input} ${tq.kind === "date" ? "sm:max-w-xs" : ""}`} />
            )}
          </div>
        )
      })}

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-black">{questions.length + 1}. Your contact details</legend>
        {([
          ["firstName", "First name (required)", "given-name", "text"],
          ["lastName", "Last name (required)", "family-name", "text"],
          ["email", "Email address (required)", "email", "email"],
          ["phone", "Phone", "tel", "tel"],
          ["company", "Company", "organization", "text"],
        ] as const).map(([key, text, auto, type]) => (
          <div key={key} className={key === "company" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`project-contact-${key}`} className={fieldLabel}>{text}</label>
            <input id={`project-contact-${key}`} type={type} autoComplete={auto} value={contactInfo[key]} onChange={(e) => setContactInfo({ [key]: e.target.value })} maxLength={key === "email" ? 254 : key === "company" ? 200 : 100} className={input} />
          </div>
        ))}
        <HoneypotField id="project-hp-check" value={hpCheck} onChange={setHpCheck} />
      </fieldset>

      {error && <p id="project-error" role="alert" className="rounded-lg border border-[#ef473f] bg-[#ef473f]/10 p-4 text-sm text-white">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-full bg-[#ef473f] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d93e36] disabled:opacity-60 sm:w-auto">
        {busy ? "Sending..." : submitLabel}
      </button>
    </form>
  )
}
