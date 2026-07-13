import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/navigation/app-sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <AppSidebar />
      </div>
      <div className="min-w-0 lg:pl-72">
        <AppHeader />
        <main className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-5 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
