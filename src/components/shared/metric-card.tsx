import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

const toneClassName = {
  neutral: "border-border",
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
        "rounded-md border border-l-4 bg-card p-5 shadow-sm",
        toneClassName[tone],
      )}
    >
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-3 text-3xl font-bold tracking-normal">{value}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
    </article>
  );
}
