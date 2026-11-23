import { AppSidebar } from "@/components/layout/AppSidebar";
import AutoBreadcrumb from "@/components/layout/AutoBreadcrumb";
import { UserAvatar } from "@/components/layout/UserAvatar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Store } from "lucide-react";
import Link from "next/link";
import { Session } from "@/lib/auth";
import { redirect, unauthorized } from "next/navigation";
import React from "react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await Session();

  if (!session) {
    redirect("/auth/login");
  }

  if (!session?.user?.hasAccess) {
    unauthorized();
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "18rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar user={session.user} />

      <SidebarInset className="relative min-h-svh">
        <header className="sticky top-2 z-20 mx-2 mt-2 flex h-16 items-center justify-between gap-2 rounded-xl border border-border bg-background/80 px-4 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/60 ">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <AutoBreadcrumb />
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring"
              aria-label="View live store"
            >
              <Store className="size-4" />
              <span className="sr-only">View live store</span>
            </Link>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex flex-col items-end leading-tight">
                <span className="text-sm font-medium text-foreground">
                  {session.user?.name ?? "User"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {session.user?.role ?? "Member"}
                </span>
              </div>
              <button
                type="button"
                className="relative h-9 w-9 rounded-full border border-border bg-sidebar-accent overflow-hidden ring-0 transition hover:ring-2 hover:ring-sidebar-ring focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                aria-label="User menu"
              >
                <UserAvatar
                  src={session.user?.image ?? "/fallback.jpg"}
                  alt={session.user?.name ?? "User"}
                  initial={(session.user?.name ?? "U").charAt(0).toUpperCase()}
                />
              </button>
            </div>
          </div>
        </header>

        <main className="mt-2 mx-auto px-4 w-full py-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
