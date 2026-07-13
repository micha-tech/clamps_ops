"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AppSidebar } from "@/components/navigation/app-sidebar";
import { Button } from "@/components/ui/button";

export function MobileNav() {
  const [open, setOpen] = useState(false);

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
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-black/45"
            onClick={() => setOpen(false)}
            type="button"
          />
          <div className="absolute inset-y-0 left-0 w-[min(86vw,320px)] shadow-2xl">
            <AppSidebar className="w-full" />
            <Button
              aria-label="Close navigation"
              className="absolute right-3 top-3 bg-white/10 text-sidebar-foreground hover:bg-white/20"
              onClick={() => setOpen(false)}
              size="icon"
              type="button"
              variant="ghost"
            >
              <X className="h-5 w-5" aria-hidden />
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}
