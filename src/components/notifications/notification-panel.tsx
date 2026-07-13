"use client";

import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const notifications: {
    title: string;
    description: string;
    href: string;
    time: string;
  }[] = [];

  return (
    <div className="relative">
      <Button
        aria-label="Open notifications"
        onClick={() => setOpen((current) => !current)}
        size="icon"
        type="button"
        variant="ghost"
      >
        <Bell className="h-5 w-5" aria-hidden />
        {notifications.length > 0 ? (
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-destructive" />
        ) : null}
      </Button>
      {open ? (
        <section className="absolute right-0 top-12 z-30 w-[min(92vw,390px)] rounded-md border bg-popover p-3 shadow-xl shadow-slate-300/40">
          <div className="flex items-center justify-between gap-4 border-b pb-3">
            <div>
              <h2 className="text-sm font-semibold">Notifications</h2>
              <p className="text-xs text-muted-foreground">
                {notifications.length} unread events
              </p>
            </div>
            <Button size="sm" type="button" variant="ghost">
              <CheckCheck className="h-4 w-4" aria-hidden />
              Mark read
            </Button>
          </div>
          <div className="max-h-96 overflow-y-auto py-2">
            {notifications.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                No notifications yet.
              </p>
            ) : (
              notifications.map((notification) => (
                <Link
                  className="block rounded-md p-3 hover:bg-muted"
                  href={notification.href}
                  key={notification.title}
                  onClick={() => setOpen(false)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold">
                      {notification.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {notification.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {notification.description}
                  </p>
                </Link>
              ))
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
