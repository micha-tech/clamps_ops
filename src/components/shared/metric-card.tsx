import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

const toneClassName = {
  neutral: "before:bg-border",
  success: "before:bg-success",
  warning: "before:bg-warning",
  danger: "before:bg-destructive",
};

export function MetricCard({
  label,
  value,
  detail,
  tone = "neutral",
}: MetricCardProps) {
  return (
    <article
      className={cn(
        "relative flex min-h-36 flex-col overflow-hidden rounded-md border bg-card p-5 shadow-sm shadow-slate-200/50 transition-colors before:absolute before:inset-x-0 before:top-0 before:h-1",
        toneClassName[tone],
      )}
    >
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-3 break-words text-3xl font-bold leading-tight tracking-normal text-foreground">
        {value}
      </p>
      <p className="mt-auto pt-4 text-sm leading-6 text-muted-foreground">
        {detail}
      </p>
    </article>
  );
}
