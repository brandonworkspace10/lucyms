import Link from "next/link";
import { buttonVariants } from "@/components/ui/button-variants";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <p className="font-semibold text-brand text-sm uppercase tracking-[0.2em]">
        404
      </p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">
        Took a wrong turn
      </h1>
      <p className="mt-5 text-lg text-muted-foreground">
        This page must have fallen out of the van somewhere. Let’s get you back
        on the road.
      </p>
      <Link className={`${buttonVariants({ size: "xl" })} mt-8`} href="/">
        Back home
      </Link>
    </section>
  );
}
