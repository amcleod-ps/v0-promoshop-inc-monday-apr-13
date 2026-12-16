"use client"

import { useState } from "react"
import Link from "next/link"
import { submitQuoteRequest } from "@/app/actions/quotes"
import { HoneypotField } from "@/components/honeypot-field"
import { useLocale } from "@/lib/locale-context"
import { useQuote } from "@/lib/quote-context"

const STYLES = ["Structured baseball cap", "Unstructured dad hat", "Trucker hat", "Flat-brim snapback", "Rope hat", "Not sure yet, recommend one"]
const QUANTITIES = ["24 to 47", "48 to 143", "144 to 287", "288 or more", "Not sure yet"]
const DETAILS = ["Custom front patch", "Side-panel embroidery", "Back embroidery", "Custom hang tag", "Custom inner seam tape", "Printed under-visor", "Custom packaging"]

const input = "w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#ef473f]"
const label = "mb-2 block text-sm font-semibold text-white"
const choice = (on: boolean) =>
  `flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-[#ef473f] ${
    on ? "border-[#ef473f] bg-[#ef473f]/10 text-white" : "border-white/15 bg-white/[0.03] text-[#ddd] hover:border-white/40"
  }`

export function HatOrderForm() {
  const { locale } = useLocale()
  const { contactInfo, setContactInfo } = useQuote()
  const [style, setStyle] = useState("")
  const [quantity, setQuantity] = useState("")
  const [details, setDetails] = useState<string[]>([])
  const [colours, setColours] = useState("")
  const [needBy, setNeedBy] = useState("")
  const [notes, setNotes] = useState("")
  const [hpCheck, setHpCheck] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  const toggle = (d: string) => setDetails((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const missing = [
      !style && "a hat style",
      !quantity && "a quantity",
      !contactInfo.firstName.trim() && "your first name",
      !contactInfo.lastName.trim() && "your last name",
      !contactInfo.email.trim() && "your email",
    ].filter(Boolean)
    if (missing.length) { setError(`Please add ${missing.join(", ")}.`); return }
    const message = [
      "CUSTOM HAT ORDER REQUEST",
      `Hat style: ${style}`,
      `Quantity: ${quantity}`,
      `Customization: ${details.length ? details.join(", ") : "Not specified"}`,
      colours.trim() && `Hat colours: ${colours.trim()}`,
      needBy && `Needed by: ${needBy}`,
      notes.trim() && `\nNotes:\n${notes.trim()}`,
    ].filter(Boolean).join("\n")
    setBusy(true)
    try {
      const result = await submitQuoteRequest({
        first_name: contactInfo.firstName,
        last_name: contactInfo.lastName,
        email: contactInfo.email,
        phone: contactInfo.phone || undefined,
        company: contactInfo.company || undefined,
        quantity_range: quantity,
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
        <h2 className="text-2xl font-black">Thanks! Your hat request is in.</h2>
        <p className="mt-3 font-visby text-[#ddd]">A PromoShop specialist will be in touch with design ideas and pricing.</p>
        <Link href="/case-studies" className="mt-6 inline-block text-sm font-bold uppercase tracking-wider text-[#ef473f] underline underline-offset-4">Back to case studies</Link>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-10" aria-describedby={error ? "hat-error" : undefined}>
      <fieldset>
        <legend className="mb-1 text-lg font-black">1. Which style are you thinking?</legend>
        <p className="mb-4 text-sm text-white/60">Pick the closest match. We can recommend one if you&apos;re unsure.</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {STYLES.map((s) => (
            <label key={s} className={choice(style === s)}>
              <input type="radio" name="style" value={s} checked={style === s} onChange={() => setStyle(s)} className="accent-[#ef473f]" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-4 text-lg font-black">2. How many hats do you need?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {QUANTITIES.map((q) => (
            <label key={q} className={choice(quantity === q)}>
              <input type="radio" name="quantity" value={q} checked={quantity === q} onChange={() => setQuantity(q)} className="accent-[#ef473f]" />
              {q}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1 text-lg font-black">3. Which custom details would you like?</legend>
        <p className="mb-4 text-sm text-white/60">Select all that apply.</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {DETAILS.map((d) => (
            <label key={d} className={choice(details.includes(d))}>
              <input type="checkbox" checked={details.includes(d)} onChange={() => toggle(d)} className="accent-[#ef473f]" />
              {d}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-black">4. A few more details</legend>
        <div>
          <label htmlFor="hat-colours" className={label}>Hat colours</label>
          <input id="hat-colours" value={colours} onChange={(e) => setColours(e.target.value)} maxLength={200} placeholder="For example: white with a navy brim" className={input} />
        </div>
        <div>
          <label htmlFor="hat-date" className={label}>When do you need them?</label>
          <input id="hat-date" type="date" value={needBy} onChange={(e) => setNeedBy(e.target.value)} className={input} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="hat-notes" className={label}>Anything else we should know?</label>
          <textarea id="hat-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={4000} placeholder="Logo details, the inside phrasing you have in mind, an event or deadline..." className={`${input} resize-none`} />
          <p className="mt-1 text-xs text-white/50">You can send artwork once a specialist reaches out.</p>
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-black">5. Your contact details</legend>
        {([
          ["firstName", "First name (required)", "given-name", "text"],
          ["lastName", "Last name (required)", "family-name", "text"],
          ["email", "Email address (required)", "email", "email"],
          ["phone", "Phone", "tel", "tel"],
          ["company", "Company", "organization", "text"],
        ] as const).map(([key, text, auto, type]) => (
          <div key={key} className={key === "company" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`hat-${key}`} className={label}>{text}</label>
            <input id={`hat-${key}`} type={type} autoComplete={auto} value={contactInfo[key]} onChange={(e) => setContactInfo({ [key]: e.target.value })} maxLength={key === "email" ? 254 : key === "company" ? 200 : 100} className={input} />
          </div>
        ))}
        <HoneypotField id="hat-hp-check" value={hpCheck} onChange={setHpCheck} />
      </fieldset>

      {error && <p id="hat-error" role="alert" className="rounded-lg border border-[#ef473f] bg-[#ef473f]/10 p-4 text-sm text-white">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-full bg-[#ef473f] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d93e36] disabled:opacity-60 sm:w-auto">
        {busy ? "Sending..." : "Send my hat request"}
      </button>
    </form>
  )
}
