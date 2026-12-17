import { ArrowRightIcon, PartyPopperIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { buttonVariants } from "@/components/ui/button-variants";
import { site } from "@/content/site";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

async function getPaidSession(sessionId: string | undefined) {
  const stripe = getStripe();
  if (!(stripe && sessionId?.startsWith("cs_"))) {
    return null;
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" ? session : null;
  } catch {
    return null;
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const session = await getPaidSession(sessionId);
  const firstName = session?.customer_details?.name?.split(" ")[0];

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="tie-dye pointer-events-none absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 animate-drift rounded-full opacity-30 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:py-28">
        <span className="flex size-16 items-center justify-center rounded-full bg-status-success text-status-success-foreground">
          <PartyPopperIcon aria-hidden="true" className="size-8" />
        </span>
        {session ? (
          <>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl">
              Thank you{firstName ? `, ${firstName}` : ""}!
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              You just helped keep the van rolling and the songs coming. Your
              support goes directly toward independent music. A receipt is on
              its way to{" "}
              <strong className="text-foreground">
                {session.customer_details?.email ?? "your inbox"}
              </strong>
              .
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-6 font-display text-5xl">
              Thanks for stopping by
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              We couldn’t find a completed payment for this page. If you were
              charged, check your email for a Stripe receipt or contact{" "}
              <a
                className="font-semibold text-link underline underline-offset-4"
                href={`mailto:${site.bookingEmail}`}
              >
                {site.bookingEmail}
              </a>
              .
            </p>
          </>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link className={buttonVariants({ size: "xl" })} href="/on-the-road">
            Find a show near you
            <ArrowRightIcon aria-hidden="true" />
          </Link>
          <Link
            className={buttonVariants({ size: "xl", variant: "outline" })}
            href="/"
          >
            Back home
          </Link>
        </div>
        <p className="mt-10 font-semibold">Stay close to the music:</p>
        <SocialLinks className="mt-2 justify-center" />
      </div>
    </section>
  );
}
