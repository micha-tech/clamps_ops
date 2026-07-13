"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { LockKeyhole } from "lucide-react";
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
    <form className="mt-7 space-y-4" onSubmit={onSubmit}>
      <label className="block">
        <span className="text-sm font-medium">Work email</span>
        <input
          autoComplete="email"
          className="mt-2 h-11 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-ring"
          name="email"
          placeholder="name@clampsengineering.com"
          required
          type="email"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Password</span>
        <input
          autoComplete="current-password"
          className="mt-2 h-11 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-ring"
          name="password"
          required
          type="password"
        />
      </label>
      <Button className="w-full" disabled={pending} type="submit">
        <LockKeyhole className="h-4 w-4" aria-hidden />
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
