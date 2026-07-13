import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-md border bg-card p-7 shadow-sm">
        <Image
          alt="Clamps Engineering Solutions Limited"
          className="h-auto w-64"
          height={84}
          priority
          src="/clamps-logo-full.png"
          width={320}
        />
        <div className="mt-8">
          <h1 className="text-3xl font-bold tracking-normal">Sign in to Clamps Ops</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Internal Business Operations Platform
          </p>
        </div>
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
        <div className="mt-5 flex items-center justify-between text-sm">
          <Link className="font-medium text-primary hover:underline" href="/forgot-password">
            Reset password
          </Link>
          <p className="text-muted-foreground">No public registration</p>
        </div>
      </section>
    </main>
  );
}
