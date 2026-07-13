import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Building2, LockKeyhole, ShieldCheck, UsersRound } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-white text-foreground">
      <Image
        alt="Project team collaborating around a planning board"
        className="object-cover object-[42%_center] lg:object-center"
        fill
        priority
        sizes="100vw"
        src="/login-project-management.jpg"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-white/20 lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.16)_50%,rgba(255,255,255,0.4)_100%)]"
      />

      <div className="absolute right-0 top-0 z-20 flex min-h-20 w-64 items-center justify-center rounded-bl-2xl border-b border-l border-slate-200/80 bg-white px-5 py-3 shadow-lg shadow-slate-900/10 sm:w-72">
        <Image
          alt="Clamps Engineering Solutions Limited"
          className="h-auto w-full object-contain"
          height={482}
          priority
          src="/clamps-logo-full.png"
          width={1401}
        />
      </div>

      <section className="relative mx-auto grid min-h-screen w-full max-w-7xl content-center gap-10 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(400px,0.68fr)] lg:gap-20 lg:px-12 lg:py-28">
        <div className="hidden items-end lg:flex">
          <div className="max-w-lg rounded-[1.75rem] border border-white/20 bg-[#173b49]/95 p-7 text-white shadow-[0_24px_80px_-28px_rgba(15,39,48,0.72)] backdrop-blur-md xl:p-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white">
              <UsersRound className="h-4 w-4 text-[#ff8a62]" aria-hidden />
              Controlled operations workspace
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.04em] xl:text-5xl">
              One workspace for your entire operation.
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/75 xl:text-base">
              Sales, projects, procurement, employees, finance, and approvals in one private operating system.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#ff9b78]">
                  <Building2 className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <p className="mt-4 text-sm font-bold">Company records</p>
                <p className="mt-1.5 text-xs leading-5 text-white/65">
                  Customers, jobs, invoices
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#ff9b78]">
                  <LockKeyhole className="h-[18px] w-[18px]" aria-hidden />
                </span>
                <p className="mt-4 text-sm font-bold">Admin controlled</p>
                <p className="mt-1.5 text-xs leading-5 text-white/65">
                  Roles, permissions, approvals
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-md overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/95 p-6 text-foreground shadow-[0_24px_80px_-24px_rgba(23,59,73,0.35)] ring-1 ring-slate-200/60 backdrop-blur-xl sm:p-9">
            <div
              aria-hidden
              className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            />
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-secondary-foreground">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden />
                Secure sign in
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-[-0.03em] text-foreground">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Sign in with your authorised work account.
              </p>
            </div>

            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>

            <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
              <Link
                className="font-bold text-primary transition-colors hover:text-accent"
                href="/forgot-password"
              >
                Reset password
              </Link>
              <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden />
                Private workspace
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
