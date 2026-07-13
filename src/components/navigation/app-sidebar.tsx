import Image from "next/image";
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
        "flex h-full w-72 shrink-0 flex-col border-r border-white/10 bg-sidebar text-sidebar-foreground shadow-xl shadow-[#14393f]/10",
        className,
      )}
    >
      <div className="flex min-h-24 items-center border-b border-white/10 px-4 py-4">
        <Link className="flex min-w-0 items-center gap-3" href="/dashboard">
          <Image
            className="h-11 w-11 shrink-0 rounded-md bg-white/95 p-1"
            src="/clamps-logo-mark.png"
            alt="Clamps Engineering logo mark"
            width={44}
            height={44}
            priority
          />
          <div className="min-w-0">
            <p className="text-base font-bold leading-5">Clamps Ops</p>
            <p className="mt-1 max-w-44 text-xs leading-5 text-sidebar-muted">
              Engineering Operations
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
                    className="flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground"
                    href={group.href}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">{group.title}</span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={group.title} className="pt-2">
                <button
                  className="flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold text-sidebar-foreground"
                  type="button"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#ffb38f]" aria-hidden />
                  <span className="min-w-0 flex-1 truncate">{group.title}</span>
                  <ChevronDown className="h-4 w-4 text-sidebar-muted" aria-hidden />
                </button>
                <ul className="ml-5 mt-1 space-y-1 border-l border-white/10 pl-3">
                  {group.items?.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="block truncate rounded-md px-3 py-2 text-sm text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground"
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
