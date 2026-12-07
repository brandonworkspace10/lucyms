"use server";

import { z } from "zod";
import { site } from "@/content/site";
import { addSubscriber, sendInquiry } from "@/lib/email";

export interface FormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Echoed back on error so fields keep what the visitor typed. */
  values?: Record<string, string>;
}

const textValues = (formData: FormData) =>
  Object.fromEntries(
    [...formData.entries()].filter(
      (entry): entry is [string, string] => typeof entry[1] === "string"
    )
  );

const fieldErrorsFrom = (error: z.ZodError) =>
  Object.fromEntries(
    error.issues.map((issue) => [String(issue.path[0]), issue.message])
  );

const signupSchema = z.object({
  email: z.email("Please enter a valid email address."),
  list: z.enum(["newsletter", "film"]),
  // Honeypot: real people never see or fill this field.
  company: z.string().max(0).optional(),
});

export async function subscribe(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    list: formData.get("list"),
    company: formData.get("company") ?? undefined,
  });
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: fieldErrorsFrom(parsed.error),
      values: textValues(formData),
    };
  }
  const ok = await addSubscriber(parsed.data.email, parsed.data.list);
  if (!ok) {
    return {
      status: "error",
      values: textValues(formData),
      message:
        "Signups are taking a quick break. Please try again soon, or follow along on Instagram.",
    };
  }
  return {
    status: "success",
    message:
      parsed.data.list === "film"
        ? "You're on the list — you'll hear about the film first."
        : "You're in! Watch your inbox for tour dates and new music.",
  };
}

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name."),
  email: z.email("Please enter a valid email address."),
  type: z.enum(["Live show / booking", "Production work", "Press", "Other"], {
    error: "Please choose what this is about.",
  }),
  date: z.string().trim().optional(),
  location: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "A few more details would help (10+ characters)."),
  company: z.string().max(0).optional(),
});

export async function sendBookingInquiry(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
      values: textValues(formData),
    };
  }
  const { name, email, type, date, location, message } = parsed.data;
  const ok = await sendInquiry({
    subject: `[${type}] ${name}`,
    replyTo: email,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Type: ${type}`,
      `Date(s): ${date || "—"}`,
      `Location: ${location || "—"}`,
      "",
      message,
    ].join("\n"),
  });
  if (!ok) {
    return {
      status: "error",
      message: `We couldn't send that right now. Please email ${site.bookingEmail} directly.`,
      values: textValues(formData),
    };
  }
  return {
    status: "success",
    message: "Thank you! Lucy's team will get back to you within a few days.",
  };
}
