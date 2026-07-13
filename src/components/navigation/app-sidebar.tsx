import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { mainNavigation } from "@/modules/navigation/main-navigation";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  className?: string;
};

export function AppSidebar({ className }: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full w-72 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex min-h-20 items-center border-b px-4 py-4">
        <Link className="flex min-w-0 items-center gap-3" href="/dashboard">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-card text-sm font-semibold text-primary"
          >
            CO
          </span>
          <div className="min-w-0">
            <p className="text-base font-bold leading-5">Clamps Ops</p>
            <p className="mt-1 max-w-44 text-xs leading-5 text-muted-foreground">
              Management Console
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main">
        <ul className="space-y-1">
          {mainNavigation.map((group) => {
            const Icon = group.icon;
            if (group.href) {
              return (
                <li key={group.title}>
                  <Link
                    className="flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-muted hover:bg-secondary hover:text-sidebar-foreground"
                    href={group.href}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">{group.title}</span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={group.title} className="pt-2">
                <button
                  className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold text-sidebar-foreground hover:bg-secondary"
                  type="button"
                >
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1 truncate">{group.title}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
                </button>
                <ul className="ml-5 mt-1 space-y-1 border-l pl-3">
                  {group.items?.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="block truncate rounded-md px-3 py-2 text-sm text-sidebar-muted hover:bg-secondary hover:text-sidebar-foreground"
                        href={item.href}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
