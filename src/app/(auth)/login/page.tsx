import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Building2, LockKeyhole, ShieldCheck, UsersRound } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#14393f] text-white">
      <Image
        alt="Engineering leadership team illustration"
        className="absolute inset-0 h-full w-full object-cover object-[28%_center] opacity-95 md:hidden"
        fill
        priority
        sizes="100vw"
        src="/engineering-leadership-team.png"
      />
      <Image
        alt="Engineering leadership team illustration"
        className="absolute inset-0 hidden h-full w-full object-cover object-center opacity-95 md:block"
        fill
        priority
        sizes="100vw"
        src="/engineering-leadership-team-wide.png"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,57,63,0.35)_0%,rgba(20,57,63,0.72)_52%,rgba(20,57,63,0.96)_100%)] md:bg-[linear-gradient(90deg,rgba(20,57,63,0.94)_0%,rgba(20,57,63,0.76)_38%,rgba(20,57,63,0.18)_100%)]" />

      <section className="relative grid min-h-screen content-start gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,0.55fr)] lg:content-stretch lg:gap-0 lg:px-10 lg:py-8">
        <div className="flex flex-col justify-between pb-1 lg:min-h-0 lg:py-2">
          <Image
            alt="Clamps Engineering Solutions Limited"
            className="h-auto w-60 rounded-md bg-white/95 px-3 py-2 shadow-xl shadow-black/15 sm:w-72"
            height={84}
            priority
            src="/clamps-logo-full.png"
            width={320}
          />

          <div className="max-w-2xl pb-2 lg:pb-12">
            <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/12 px-3 py-2 text-sm font-semibold backdrop-blur">
              <UsersRound className="h-4 w-4 text-[#ffb38f]" aria-hidden />
              Engineering operations workspace
            </div>
            <h1 className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-normal sm:text-5xl">
              Clamps Ops
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
              Sales, projects, procurement, employees, finance, and approvals in one private operating system.
            </p>
            <div className="mt-6 hidden max-w-xl grid-cols-2 gap-3 sm:grid">
              <div className="rounded-md border border-white/20 bg-white/12 p-4 backdrop-blur">
                <Building2 className="h-5 w-5 text-[#ffb38f]" aria-hidden />
                <p className="mt-3 text-sm font-semibold">Company records</p>
                <p className="mt-1 text-xs leading-5 text-white/70">
                  Customers, jobs, invoices
                </p>
              </div>
              <div className="rounded-md border border-white/20 bg-white/12 p-4 backdrop-blur">
                <LockKeyhole className="h-5 w-5 text-[#ffb38f]" aria-hidden />
                <p className="mt-3 text-sm font-semibold">Admin controlled</p>
                <p className="mt-1 text-xs leading-5 text-white/70">
                  Roles, permissions, approvals
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-center lg:items-center lg:justify-end">
          <div className="w-full max-w-md rounded-md border border-white/35 bg-card/96 p-5 text-foreground shadow-2xl shadow-black/20 backdrop-blur sm:p-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm font-semibold text-secondary-foreground">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden />
                Secure sign in
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-normal text-foreground">
                Welcome back
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Sign in with your authorised work account.
              </p>
            </div>

            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>

            <div className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <Link
                className="font-semibold text-primary hover:underline"
                href="/forgot-password"
              >
                Reset password
              </Link>
              <p className="text-muted-foreground">No public sign-up</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
