import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
};

const toneClassName = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-[#e4f4ec] text-success",
  warning: "bg-[#fff2dd] text-warning",
  danger: "bg-[#ffeceb] text-destructive",
  info: "bg-[#fce8df] text-accent",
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
