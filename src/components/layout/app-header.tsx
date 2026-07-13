import { MobileNav } from "@/components/navigation/mobile-nav";
import { NotificationPanel } from "@/components/notifications/notification-panel";
import { SearchInput } from "@/components/shared/search-input";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex min-h-16 items-center gap-3 border-b bg-card/90 px-4 shadow-sm shadow-slate-200/40 backdrop-blur lg:px-6">
      <MobileNav />
      <div className="hidden min-w-0 flex-1 md:block">
        <SearchInput placeholder="Search customers, quotations, projects, invoices..." />
      </div>
      <div className="ml-auto flex items-center gap-2">
        <NotificationPanel />
        <div className="flex items-center gap-3 rounded-md border bg-background/80 px-2 py-1.5 shadow-sm shadow-slate-200/30">
          <span
            aria-hidden
            className="flex h-[30px] w-[30px] items-center justify-center rounded-md border bg-card text-[11px] font-semibold text-primary"
          >
            SA
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold">System Administrator</p>
            <p className="text-xs text-muted-foreground">Management</p>
          </div>
        </div>
      </div>
    </header>
  );
}
