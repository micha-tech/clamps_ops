export default function ChangeTemporaryPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <section className="w-full max-w-md rounded-md border bg-card p-7 shadow-lg shadow-slate-200/60">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-md border bg-background text-sm font-semibold text-primary"
          >
            CO
          </span>
          <div>
            <p className="text-base font-semibold leading-5">Clamps Ops</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Management Console
            </p>
          </div>
        </div>
        <h1 className="mt-8 text-3xl font-semibold tracking-normal">
          Change temporary password
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Employees created by an administrator must set a permanent password before accessing Clamps Ops.
        </p>
      </section>
    </main>
  );
}
