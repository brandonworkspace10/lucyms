import { LockKeyholeIcon } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { SectionGlow } from "@/components/section-glow";
import { isAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Admin sign in" };

export default async function AdminLoginPage() {
  if (await isAdmin()) {
    redirect("/admin");
  }
  return (
    <section className="relative isolate overflow-hidden bg-sun text-sun-foreground">
      <SectionGlow tone="sun" />
      <div className="relative mx-auto flex min-h-[70svh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
        <div className="rounded-4xl bg-card p-7 text-card-foreground shadow-xl ring-1 ring-border sm:p-9">
          <span className="flex size-12 items-center justify-center rounded-full bg-deep text-deep-accent">
            <LockKeyholeIcon aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-6 font-semibold text-primary text-sm uppercase tracking-[0.2em]">
            Admin
          </p>
          <h1 className="mt-1 font-display text-4xl leading-tight">
            Welcome back, Lucy
          </h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to add and edit your show dates.
          </p>
          <div className="mt-7">
            <LoginForm />
          </div>
        </div>
      </div>
    </section>
  );
}
