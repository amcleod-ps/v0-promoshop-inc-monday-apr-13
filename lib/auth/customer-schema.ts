import { z } from "zod"

export const customerProfileSchema = z.object({
  username: z.string().trim().toLowerCase().min(3, "Use 3 or more characters for the username.").max(40, "Use no more than 40 characters for the username.").regex(/^[a-z0-9_-]+$/, "Use letters, numbers, underscores or hyphens for the username."),
  firstName: z.string().trim().min(1, "Enter the first name.").max(100, "Use no more than 100 characters for the first name."),
  lastName: z.string().trim().min(1, "Enter the last name.").max(100, "Use no more than 100 characters for the last name."),
  company: z.string().trim().max(200, "Use no more than 200 characters for the company."),
  phone: z.string().trim().max(50, "Use no more than 50 characters for the phone."),
  jobTitle: z.string().trim().max(100, "Use no more than 100 characters for the job title."),
})
// Sign-up questionnaire. Answers are stored in the account's user metadata
// (no table change); "new" clients answer the two short questions.
export const CLIENT_TYPES = ["existing", "new"] as const
export const PURCHASE_FREQUENCIES = ["first-order", "yearly", "few-times-a-year", "monthly"] as const
export const MERCH_USES = ["events", "employee-uniforms", "client-vip-gifts", "employee-gifts", "other"] as const
export const customerSignUpSchema = customerProfileSchema.extend({
  email: z.string().trim().email("Enter the email address in the correct format.").max(254).transform(value => value.toLowerCase()),
  password: z.string().min(12, "Use 12 or more characters for the password.").max(128, "Use no more than 128 characters for the password."),
  clientType: z.enum(CLIENT_TYPES).optional(),
  purchaseFrequency: z.enum(PURCHASE_FREQUENCIES).optional(),
  merchUses: z.array(z.enum(MERCH_USES)).max(MERCH_USES.length).optional(),
}).superRefine((value, ctx) => {
  if (value.clientType !== "new") return
  if (!value.purchaseFrequency) ctx.addIssue({ code: "custom", path: ["purchaseFrequency"], message: "Tell us how often you buy promotional merchandise." })
  if (!value.merchUses?.length) ctx.addIssue({ code: "custom", path: ["merchUses"], message: "Choose at least one reason you buy merchandise." })
})
export const customerSignInSchema = z.object({
  identifier: z.string().trim().min(1, "Enter the email address or username.").max(254).transform(value => value.toLowerCase()),
  password: z.string().min(1, "Enter the password.").max(128),
})
export type CustomerProfileInput = z.infer<typeof customerProfileSchema>
export type CustomerSignUpInput = z.infer<typeof customerSignUpSchema>
export type CustomerSignInInput = z.infer<typeof customerSignInSchema>
