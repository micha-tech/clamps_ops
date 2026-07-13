import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchInputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <label
      className={cn(
        "flex h-10 items-center gap-2 rounded-md border bg-card/90 px-3 text-muted-foreground shadow-sm shadow-slate-200/40",
        className,
      )}
    >
      <Search className="h-4 w-4" aria-hidden />
      <span className="sr-only">Search</span>
      <input
        className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        {...props}
      />
    </label>
  );
}
