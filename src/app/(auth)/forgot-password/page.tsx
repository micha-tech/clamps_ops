import Image from "next/image";

export default function ForgotPasswordPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-sidebar px-4 py-10">
      <Image
        alt="Engineering leadership team illustration"
        className="absolute inset-0 h-full w-full object-cover object-[30%_center] opacity-70"
        fill
        priority
        sizes="100vw"
        src="/engineering-leadership-team-wide.png"
      />
      <div className="absolute inset-0 bg-sidebar/80" />
      <section className="relative w-full max-w-md rounded-md border border-white/30 bg-card/95 p-7 shadow-2xl shadow-black/20 backdrop-blur">
        <Image
          alt="Clamps Engineering Solutions Limited"
          className="h-auto w-64 rounded-md bg-white px-3 py-2"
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
