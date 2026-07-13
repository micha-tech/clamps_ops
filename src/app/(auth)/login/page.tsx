import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Building2, LockKeyhole, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#eef3f8] px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-72 bg-[linear-gradient(135deg,#17213a_0%,#253b80_52%,#0b8fbd_100%)]" />
      <section className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-lg border border-white/60 bg-card shadow-2xl shadow-[#17213a]/15 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-[680px] overflow-hidden bg-sidebar text-sidebar-foreground lg:block">
          <Image
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-45"
            fill
            priority
            sizes="50vw"
            src="/engineering-systems-blueprint.png"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,33,58,0.38)_0%,rgba(23,33,58,0.92)_78%)]" />
          <div className="relative flex h-full flex-col justify-between p-10">
            <Image
              alt="Clamps Engineering Solutions Limited"
              className="h-auto w-72 rounded-md bg-white px-4 py-3"
              height={84}
              priority
              src="/clamps-logo-full.png"
              width={320}
            />

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-[#8bd7ef]" aria-hidden />
                Private employee access
              </div>
              <h1 className="max-w-lg text-4xl font-bold leading-tight tracking-normal">
                Clamps Ops
              </h1>
              <p className="mt-4 max-w-md text-base leading-7 text-sidebar-muted">
                Internal Business Operations Platform
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <Building2 className="h-5 w-5 text-[#8bd7ef]" aria-hidden />
                <p className="mt-3 text-sm font-semibold">Clamps Engineering</p>
                <p className="mt-1 text-xs leading-5 text-sidebar-muted">
                  Solutions Limited
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <LockKeyhole className="h-5 w-5 text-[#8bd7ef]" aria-hidden />
                <p className="mt-3 text-sm font-semibold">Authorised users</p>
                <p className="mt-1 text-xs leading-5 text-sidebar-muted">
                  Administrator-created accounts
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-h-[calc(100vh-3rem)] items-center justify-center px-5 py-8 sm:px-8 lg:min-h-[680px] lg:px-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden">
              <Image
                alt="Clamps Engineering Solutions Limited"
                className="h-auto w-64"
                height={84}
                priority
                src="/clamps-logo-full.png"
                width={320}
              />
            </div>

            <div className="mt-8 lg:mt-0">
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
              <p className="text-muted-foreground">No public registration</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
