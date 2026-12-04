"use server";

import { headers } from "next/headers";
import type Stripe from "stripe";
import { z } from "zod";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { addSubscriber, sendInquiry } from "@/lib/email";
import { getStripe } from "@/lib/stripe";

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

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        size: z.string(),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .max(20),
  tipCents: z.number().int().min(0).max(100_000),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

const MIN_TIP_CENTS = 100;

export async function createCheckoutSession(
  input: CheckoutInput
): Promise<{ url: string } | { error: string }> {
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return {
      error:
        "Something looks off with your cart. Please refresh and try again.",
    };
  }
  const { items, tipCents } = parsed.data;
  if (tipCents > 0 && tipCents < MIN_TIP_CENTS) {
    return { error: "Tips start at $1." };
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const item of items) {
    const product = getProduct(item.productId);
    if (!product?.sizes.includes(item.size)) {
      return { error: "One of the items in your cart is no longer available." };
    }
    lineItems.push({
      quantity: item.quantity,
      price_data: {
        currency: "usd",
        unit_amount: product.price,
        product_data: {
          name: `${product.name} — ${item.size}`,
          metadata: { productId: product.id, size: item.size },
        },
      },
    });
  }
  if (tipCents > 0) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: tipCents,
        product_data: { name: "Support the Music (tip)" },
      },
    });
  }
  if (lineItems.length === 0) {
    return { error: "Your cart is empty." };
  }

  const stripe = getStripe();
  if (!stripe) {
    return {
      error:
        "Checkout isn't connected yet. (Set STRIPE_SECRET_KEY to enable payments.)",
    };
  }

  const origin =
    (await headers()).get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    site.url;
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      // TODO: Add shipping_options (flat rate / free over $X) once shipping prices are decided.
      ...(items.length > 0 && {
        shipping_address_collection: { allowed_countries: ["US", "CA"] },
      }),
    });
    return session.url
      ? { url: session.url }
      : { error: "Couldn't start checkout." };
  } catch (error) {
    console.error("[checkout]", error);
    return { error: "Couldn't start checkout. Please try again in a moment." };
  }
}
