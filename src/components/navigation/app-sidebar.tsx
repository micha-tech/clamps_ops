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
        "flex h-full w-80 shrink-0 flex-col bg-sidebar text-sidebar-foreground",
        className,
      )}
    >
      <div className="flex min-h-24 items-center border-b border-white/10 px-5 py-4">
        <Link className="flex min-w-0 items-center gap-3" href="/dashboard">
          <Image
            className="h-11 w-11 shrink-0"
            src="/clamps-logo-mark.png"
            alt="Clamps Engineering logo mark"
            width={44}
            height={44}
            priority
          />
          <div className="min-w-0">
            <p className="text-base font-bold leading-5">Clamps Ops</p>
            <p className="mt-1 max-w-52 text-xs leading-5 text-sidebar-muted">
              Internal Business Operations Platform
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
                    className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-foreground hover:bg-white/10"
                    href={group.href}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                    <span>{group.title}</span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={group.title} className="pt-2">
                <button
                  className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold text-sidebar-foreground"
                  type="button"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  <span className="flex-1">{group.title}</span>
                  <ChevronDown className="h-4 w-4 text-sidebar-muted" aria-hidden />
                </button>
                <ul className="ml-7 mt-1 space-y-1 border-l border-white/10 pl-3">
                  {group.items?.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="block rounded-md px-3 py-2 text-sm text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground"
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
