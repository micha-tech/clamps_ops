import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
};

const toneClassName = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-[#e6f4ed] text-success",
  warning: "bg-[#fff4df] text-warning",
  danger: "bg-[#ffeceb] text-destructive",
  info: "bg-[#e6f3fb] text-accent",
};

export function StatusBadge({ children, tone = "neutral" }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-full px-2.5 text-xs font-semibold",
        toneClassName[tone],
      )}
    >
      {children}
    </span>
  );
}
