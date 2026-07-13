import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

const toneClassName = {
  neutral: "border-l-border",
  success: "border-l-success",
  warning: "border-l-warning",
  danger: "border-l-destructive",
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
        "flex min-h-40 flex-col rounded-lg border border-l-4 bg-card p-5 shadow-sm shadow-slate-200/60 transition-colors",
        toneClassName[tone],
      )}
    >
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-4 break-words text-3xl font-bold leading-tight tracking-normal text-foreground">
        {value}
      </p>
      <p className="mt-auto pt-4 text-sm leading-6 text-muted-foreground">
        {detail}
      </p>
    </article>
  );
}
