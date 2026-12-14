"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { signInCustomer, signUpCustomer } from "@/app/actions/customer-auth"
import { useAuth } from "@/lib/auth/AuthProvider"
import { useQuote } from "@/lib/quote-context"
import { toSafeRedirect } from "@/lib/auth/safe-redirect"
import { SiteImage } from "@/components/site-image"
import type { CLIENT_TYPES, MERCH_USES, PURCHASE_FREQUENCIES } from "@/lib/auth/customer-schema"

type ClientType = (typeof CLIENT_TYPES)[number]
type PurchaseFrequency = (typeof PURCHASE_FREQUENCIES)[number]
type MerchUse = (typeof MERCH_USES)[number]

const CLIENT_OPTIONS: ReadonlyArray<{ value: ClientType; title: string; body: string }> = [
  { value: "existing", title: "I'm an existing PromoShop client", body: "Welcome back! Set up your login below." },
  { value: "new", title: "I'm new to PromoShop", body: "Answer two quick questions so we can tailor ideas for you." },
]
const FREQUENCY_OPTIONS: ReadonlyArray<{ value: PurchaseFrequency; label: string }> = [
  { value: "first-order", label: "This will be my first order" },
  { value: "yearly", label: "About once a year" },
  { value: "few-times-a-year", label: "A few times a year" },
  { value: "monthly", label: "Monthly or more often" },
]
const USE_OPTIONS: ReadonlyArray<{ value: MerchUse; label: string }> = [
  { value: "events", label: "Events" },
  { value: "employee-uniforms", label: "Employee uniforms" },
  { value: "client-vip-gifts", label: "Client and VIP gifts" },
  { value: "employee-gifts", label: "Employee gifts" },
  { value: "other", label: "Something else" },
]

const inputClass = "w-full bg-white border border-[#767676] text-[#1a1a1a] px-4 py-3 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#b8322c]"
const optionClass = (checked: boolean) =>
  `flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-[#b8322c] ${
    checked ? "border-[#b8322c] bg-[#b8322c]/5" : "border-[#c8c8c8] bg-white hover:border-[#767676]"
  }`

export function CustomerAuthForm({ mode }: { mode: "signin" | "signup" }) {
  return <Suspense fallback={<p role="status">Loading the account form...</p>}><Form mode={mode} /></Suspense>
}
function Form({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter()
  const search = useSearchParams()
  const { refreshUser } = useAuth()
  const { setContactInfo } = useQuote()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [clientType, setClientType] = useState<ClientType | null>(null)
  const [frequency, setFrequency] = useState<PurchaseFrequency | null>(null)
  const [uses, setUses] = useState<MerchUse[]>([])
  const signup = mode === "signup"
  const toggleUse = (value: MerchUse) => setUses((current) => current.includes(value) ? current.filter((v) => v !== value) : [...current, value])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    if (signup) {
      if (!clientType) { setError("Let us know whether you're an existing or new PromoShop client."); return }
      if (clientType === "new" && !frequency) { setError("Tell us how often you buy promotional merchandise."); return }
      if (clientType === "new" && uses.length === 0) { setError("Choose at least one reason you buy merchandise."); return }
    }
    setBusy(true)
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? "")
    const profile = { username: field("username"), firstName: field("firstName"), lastName: field("lastName"), company: field("company"), phone: field("phone"), jobTitle: field("jobTitle") }
    const questionnaire = clientType === "new"
      ? { clientType, purchaseFrequency: frequency ?? undefined, merchUses: uses }
      : { clientType: clientType ?? undefined }
    try {
      const result = signup
        ? await signUpCustomer({ ...profile, ...questionnaire, email: field("email"), password: field("password") })
        : await signInCustomer({ identifier: field("identifier"), password: field("password") })
      if (!result.ok) { setError(result.error); return }
      if (signup) setContactInfo({ ...profile, email: field("email") })
      await refreshUser()
      router.push(toSafeRedirect(search.get("redirect"), "/account"))
      router.refresh()
    } catch { setError("The account service isn't available right now. Please try again.") } finally { setBusy(false) }
  }
  const fields = signup ? [
    ["email", "Email address", "email", "email", true], ["username", "Username", "text", "username", true],
    ["firstName", "First name", "text", "given-name", true], ["lastName", "Last name", "text", "family-name", true],
    ["company", "Company", "text", "organization", false], ["phone", "Phone", "tel", "tel", false], ["jobTitle", "Job title", "text", "organization-title", false],
  ] as const : [["identifier", "Email address or username", "text", "username", true]] as const
  const showAccountFields = !signup || clientType !== null

  return <main id="main-content" className="min-h-screen bg-[#f9f9f9] px-6 py-12 flex justify-center items-center">
    <div className="w-full max-w-md">
      <Link href="/" className="inline-block mb-8"><SiteImage imageId="site.logo" defaultSrc="/images/mainmemory/promoshop-logo.png" alt="PromoShop Inc" width={220} height={147} className="h-14 w-auto" /></Link>
      <h1 className="text-3xl font-bold text-[#1a1a1a] mb-3">{signup ? "Create your account" : "Sign in"}</h1>
      <p className="text-[#666] mb-6">{signup ? "Save your details, build quotes faster and keep track of every request you send." : "Enter your account details to see your profile and quote requests."}</p>
      {error && <p id="account-error" role="alert" className="p-4 mb-4 bg-red-50 text-[#b8322c] border border-[#b8322c] rounded">{error}</p>}
      <form onSubmit={submit} className="space-y-4" aria-describedby={error ? "account-error" : undefined}>
        {signup && (
          <fieldset className="space-y-2">
            <legend className="block font-semibold text-sm mb-2">Have you worked with PromoShop before? (required)</legend>
            {CLIENT_OPTIONS.map((option) => (
              <label key={option.value} className={optionClass(clientType === option.value)}>
                <input type="radio" name="clientType" value={option.value} checked={clientType === option.value} onChange={() => setClientType(option.value)} className="mt-1 accent-[#b8322c]" />
                <span><span className="block font-bold text-[#1a1a1a]">{option.title}</span><span className="block text-[#666]">{option.body}</span></span>
              </label>
            ))}
          </fieldset>
        )}

        {signup && clientType === "new" && (
          <section aria-labelledby="new-client-heading" className="animate-in fade-in slide-in-from-top-2 duration-300 rounded-lg border border-[#e2e2e2] bg-white p-5 space-y-5 shadow-sm">
            <div>
              <h2 id="new-client-heading" className="text-lg font-bold text-[#1a1a1a]">Welcome to PromoShop!</h2>
              <p className="text-sm text-[#666]">Two quick questions help our team suggest the right products for you.</p>
            </div>
            <fieldset className="space-y-2">
              <legend className="block font-semibold text-sm mb-2">How often do you buy promotional merchandise?</legend>
              {FREQUENCY_OPTIONS.map((option) => (
                <label key={option.value} className={optionClass(frequency === option.value)}>
                  <input type="radio" name="purchaseFrequency" value={option.value} checked={frequency === option.value} onChange={() => setFrequency(option.value)} className="mt-0.5 accent-[#b8322c]" />
                  <span>{option.label}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="space-y-2">
              <legend className="block font-semibold text-sm mb-2">What do you buy merchandise for? Select all that apply.</legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {USE_OPTIONS.map((option) => (
                  <label key={option.value} className={optionClass(uses.includes(option.value))}>
                    <input type="checkbox" name="merchUses" value={option.value} checked={uses.includes(option.value)} onChange={() => toggleUse(option.value)} className="mt-0.5 accent-[#b8322c]" />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>
        )}

        {showAccountFields && <>
          {signup && <h2 className="pt-2 text-lg font-bold text-[#1a1a1a]">Your account details</h2>}
          {fields.map(([name, label, type, autoComplete, required]) => <div key={name}><label htmlFor={`account-${name}`} className="block font-semibold text-sm mb-2">{label}{required ? " (required)" : ""}</label><input id={`account-${name}`} name={name} type={type} autoComplete={autoComplete} required={required} maxLength={name === "email" || name === "identifier" ? 254 : name === "username" ? 40 : name === "company" ? 200 : name === "phone" ? 50 : 100} pattern={name === "username" ? "[A-Za-z0-9_-]{3,40}" : undefined} aria-describedby={name === "username" ? "username-help" : undefined} className={inputClass} />{name === "username" && <p id="username-help" className="text-sm text-[#666] mt-1">Use 3 to 40 letters, numbers, underscores or hyphens.</p>}</div>)}
          <div><label htmlFor="account-password" className="block font-semibold text-sm mb-2">Password (required)</label><input id="account-password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 12 : undefined} maxLength={128} className={inputClass} aria-describedby={signup ? "password-help" : undefined} />{signup && <p id="password-help" className="text-sm text-[#666] mt-1">Use 12 to 128 characters. You can paste a password.</p>}</div>
          <button type="submit" disabled={busy} className="w-full rounded bg-[#b8322c] text-white py-3 font-bold disabled:opacity-60">{busy ? "Please wait..." : signup ? "Create account" : "Sign in"}</button>
        </>}
      </form>
      <p className="mt-6 text-center">{signup ? "Already have an account? " : "New here? "}<Link href={`${signup ? "/sign-in" : "/sign-up"}?redirect=${encodeURIComponent(toSafeRedirect(search.get("redirect"), "/account"))}`} className="text-[#b8322c] underline">{signup ? "Sign in" : "Create an account"}</Link></p>
      <p className="mt-4 text-center"><Link href="/" className="underline">Back to home</Link></p>
    </div>
  </main>
}
