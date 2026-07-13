import Image from "next/image";

export default function ForgotPasswordPage() {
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
        <h1 className="mt-8 text-3xl font-bold tracking-normal">Reset password</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Password reset will use Supabase Auth with Clamps Ops email templates.
        </p>
      </section>
    </main>
  );
}
