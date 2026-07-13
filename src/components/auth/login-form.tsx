"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast.error("Unable to sign in", {
          description: "The email or password is incorrect.",
        });
        return;
      }

      toast.success("Signed in", {
        description: "Welcome back to Clamps Ops.",
      });
      router.replace(searchParams.get("next") || "/app/dashboard");
      router.refresh();
    } catch {
      toast.error("Authentication is not configured", {
        description: "Supabase environment variables are missing.",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={onSubmit}>
      <label className="block">
        <span className="text-sm font-bold text-foreground">Work email</span>
        <span className="mt-2.5 flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition-all focus-within:border-primary/60 focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/[0.07]">
          <Mail className="h-4 w-4 text-primary/70" aria-hidden />
          <input
            autoComplete="email"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/75"
            name="email"
            placeholder="name@clampsengineering.com"
            required
            type="email"
          />
        </span>
      </label>
      <label className="block">
        <span className="text-sm font-bold text-foreground">Password</span>
        <span className="mt-2.5 flex h-13 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition-all focus-within:border-primary/60 focus-within:bg-white focus-within:ring-4 focus-within:ring-primary/[0.07]">
          <LockKeyhole className="h-4 w-4 text-primary/70" aria-hidden />
          <input
            autoComplete="current-password"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            name="password"
            required
            type="password"
          />
        </span>
      </label>
      <Button
        className="h-13 w-full rounded-xl text-sm font-bold shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20"
        disabled={pending}
        type="submit"
      >
        {pending ? (
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <LockKeyhole className="h-4 w-4" aria-hidden />
        )}
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
