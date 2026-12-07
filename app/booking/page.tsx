import { MailIcon, MicIcon, Music4Icon, NewspaperIcon } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { PageIntro } from "@/components/page-intro";
import { SunAccentSurface } from "@/components/sun-accent-surface";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Booking & Contact",
  description:
    "Book Lucy Morningstar for live shows, festivals and private events, or reach out about production work and press.",
  alternates: { canonical: "/booking" },
};

const offerings = [
  {
    icon: MicIcon,
    title: "Live shows",
    text: "Full band, duo or solo acoustic — venues, festivals, weddings and beach parties.",
  },
  {
    icon: Music4Icon,
    title: "Production work",
    text: "Tell us about the music, timeline and kind of collaboration you have in mind.",
  },
  {
    icon: NewspaperIcon,
    title: "Press",
    text: "Interviews, features and press photos.",
  },
];

export default function BookingPage() {
  return (
    <>
      <PageIntro
        description="Tell us a little about what you have in mind and Lucy’s team will get back to you within a few days."
        eyebrow="Booking & Contact"
        title="Let’s make something happen"
        tone="sun"
        waves
      />
      <SunAccentSurface>
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:pb-24">
          <div className="flex min-w-0 flex-col gap-6">
            <ul className="flex flex-col gap-4">
              {offerings.map((offering) => (
                <li
                  className="flex gap-4 rounded-3xl bg-card p-5 ring-1 ring-border"
                  key={offering.title}
                >
                  <span
                    className="flex size-11 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "rgba(240, 160, 96, 0.22)",
                      color: "#e07a30",
                    }}
                  >
                    <offering.icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-lg">{offering.title}</h2>
                    <p className="text-muted-foreground">{offering.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2 text-muted-foreground">
              <MailIcon aria-hidden="true" className="size-5" />
              Prefer email?{" "}
              <a
                className="break-all font-semibold text-link underline underline-offset-4"
                href={`mailto:${site.bookingEmail}`}
              >
                {site.bookingEmail}
              </a>
            </p>
          </div>
          <div
            className="relative min-w-0 overflow-hidden rounded-3xl p-5 ring-1 ring-border sm:p-8"
            style={{
              background: [
                "radial-gradient(120% 90% at 0% 0%, #ffc9cc 0%, transparent 55%)",
                "radial-gradient(110% 85% at 100% 100%, #4f888e 0%, transparent 52%)",
                "linear-gradient(165deg, #fff5f6 0%, #f7fbfb 48%, #e8f2f3 100%)",
              ].join(", "),
            }}
          >
            <ContactForm />
          </div>
        </div>
      </SunAccentSurface>
    </>
  );
}
