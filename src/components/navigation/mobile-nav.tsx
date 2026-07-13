"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { mainNavigation } from "@/modules/navigation/main-navigation";
import { cn } from "@/lib/utils";

function findInitialGroup(pathname: string) {
  const group = mainNavigation.find((item) =>
    item.items?.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`)),
  );

  return group?.title;
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [expandedGroup, setExpandedGroup] = useState<string | undefined>(() =>
    findInitialGroup(pathname),
  );

  function closeNav() {
    setOpen(false);
  }

  return (
    <>
      <Button
        aria-label="Open navigation"
        className="lg:hidden"
        onClick={() => setOpen(true)}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </Button>
      {open ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
        >
          <button
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-black/45"
            onClick={closeNav}
            type="button"
          />
          <div className="absolute inset-y-0 left-0 flex h-dvh w-[min(88vw,340px)] flex-col overflow-hidden bg-sidebar text-sidebar-foreground shadow-2xl">
            <div className="flex min-h-16 items-center gap-3 border-b border-white/10 px-4 pr-14">
              <Link className="flex min-w-0 items-center gap-3" href="/dashboard" onClick={closeNav}>
                <Image
                  alt="Clamps Engineering logo mark"
                  className="h-10 w-10 shrink-0 rounded-md bg-white/95 p-1"
                  height={40}
                  priority
                  src="/clamps-logo-mark.png"
                  width={40}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold leading-5">Clamps Ops</p>
                  <p className="truncate text-xs leading-5 text-sidebar-muted">
                    Engineering Operations
                  </p>
                </div>
              </Link>
            </div>
            <Button
              aria-label="Close navigation"
              className="absolute right-3 top-3 bg-white/10 text-sidebar-foreground hover:bg-white/20"
              onClick={closeNav}
              size="icon"
              type="button"
              variant="ghost"
            >
              <X className="h-5 w-5" aria-hidden />
            </Button>

            <nav aria-label="Mobile main navigation" className="flex-1 overflow-y-auto px-3 py-3">
              <ul className="space-y-1">
                {mainNavigation.map((group) => {
                  const Icon = group.icon;
                  const isGroupActive =
                    group.href === pathname ||
                    group.items?.some(
                      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
                    );

                  if (group.href) {
                    return (
                      <li key={group.title}>
                        <Link
                          className={cn(
                            "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground",
                            isGroupActive && "bg-white/10 text-sidebar-foreground",
                          )}
                          href={group.href}
                          onClick={closeNav}
                        >
                          <Icon className="h-4 w-4 shrink-0" aria-hidden />
                          <span className="min-w-0 flex-1 truncate">{group.title}</span>
                        </Link>
                      </li>
                    );
                  }

                  const isExpanded = expandedGroup === group.title;

                  return (
                    <li key={group.title}>
                      <button
                        aria-expanded={isExpanded}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground",
                          isGroupActive && "bg-white/10 text-sidebar-foreground",
                        )}
                        onClick={() =>
                          setExpandedGroup(isExpanded ? undefined : group.title)
                        }
                        type="button"
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden />
                        <span className="min-w-0 flex-1 truncate">{group.title}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-sidebar-muted transition-transform",
                            isExpanded && "rotate-180",
                          )}
                          aria-hidden
                        />
                      </button>
                      {isExpanded ? (
                        <ul className="ml-5 mt-1 space-y-1 border-l border-white/10 pl-3">
                          {group.items?.map((item) => {
                            const isActive =
                              pathname === item.href ||
                              pathname.startsWith(`${item.href}/`);

                            return (
                              <li key={item.href}>
                                <Link
                                  className={cn(
                                    "block rounded-md px-3 py-2 text-sm leading-5 text-sidebar-muted hover:bg-white/10 hover:text-sidebar-foreground",
                                    isActive && "bg-white/10 text-sidebar-foreground",
                                  )}
                                  href={item.href}
                                  onClick={closeNav}
                                >
                                  {item.title}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-white/10 px-4 py-3">
              <div className="rounded-md bg-white/10 px-3 py-2">
                <p className="truncate text-sm font-semibold">System Administrator</p>
                <p className="mt-0.5 truncate text-xs text-sidebar-muted">
                  Management
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
