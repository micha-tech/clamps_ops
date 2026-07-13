"use client";

import { ErrorState } from "@/components/feedback/error-state";
import { Button } from "@/components/ui/button";

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <ErrorState description="Refresh this view and try again. If the issue persists, contact the system administrator." />
        <Button className="mt-5" onClick={reset} type="button">
          Try again
        </Button>
      </div>
    </main>
  );
}
