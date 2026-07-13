import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";

export default function Loading() {
  return (
    <main className="space-y-6 p-6">
      <LoadingSkeleton className="h-10 w-64" />
      <div className="grid gap-4 md:grid-cols-4">
        <LoadingSkeleton className="h-32" />
        <LoadingSkeleton className="h-32" />
        <LoadingSkeleton className="h-32" />
        <LoadingSkeleton className="h-32" />
      </div>
      <LoadingSkeleton className="h-80" />
    </main>
  );
}
