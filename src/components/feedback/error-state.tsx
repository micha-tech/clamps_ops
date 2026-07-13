import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  description: string;
};

export function ErrorState({
  title = "Unable to load this view",
  description,
}: ErrorStateProps) {
  return (
    <div className="rounded-md border border-[#f1c6c2] bg-[#fff7f6] p-5 text-destructive">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="mt-1 text-sm leading-6">{description}</p>
        </div>
      </div>
    </div>
  );
}
