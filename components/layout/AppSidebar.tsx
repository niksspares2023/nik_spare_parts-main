"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
} from "@/components/ui/sidebar";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { LogoutButton } from "./Logout";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  Users,
  Logs,
  Handshake,
  FileText,
  Settings,
} from "lucide-react";
import { RiGalleryFill } from "react-icons/ri";
import { MdOutlineContactMail } from "react-icons/md";
import { TbCategoryPlus } from "react-icons/tb";

const DASHBOARD_SIDEBAR_ITEMS: Array<{
  label: string;
  href: string;
  icon: React.ReactNode;
  group: string;
}> = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: <LayoutDashboard />,
    group: "overview",
  },
  {
    label: "Product Management",
    href: "/dashboard/product",
    icon: <Package />,
    group: "catalog",
  },
  {
    label: "Category Management",
    href: "/dashboard/category",
    icon: <TbCategoryPlus />,
    group: "catalog",
  },
  {
    label: "Media Manager",
    href: "/dashboard/media-management",
    icon: <RiGalleryFill />,
    group: "catalog",
  },
  {
    label: "Product Inquiries",
    href: "/dashboard/product-inquiry",
    icon: <MessageSquare />,
    group: "inbox",
  },
  {
    label: "Dealer Inquiries",
    href: "/dashboard/dealer-inquiries",
    icon: <Handshake />,
    group: "inbox",
  },
  {
    label: "Contacts",
    href: "/dashboard/contacts",
    icon: <MdOutlineContactMail />,
    group: "inbox",
  },
  {
    label: "Blog",
    href: "/dashboard/blog",
    icon: <FileText />,
    group: "content",
  },
  {
    label: "User Management",
    href: "/dashboard/user-management",
    icon: <Users />,
    group: "system",
  },
  {
    label: "Login Logs",
    href: "/dashboard/login-logs",
    icon: <Logs />,
    group: "system",
  },
  {
    label: "System Settings",
    href: "/dashboard/settings",
    icon: <Settings />,
    group: "system",
  },
];

const GROUP_ORDER = [
  { key: "overview", label: "Overview" },
  { key: "catalog", label: "Catalog" },
  { key: "inbox", label: "Inbox" },
  { key: "content", label: "Content" },
  { key: "system", label: "Access & System" },
];

export function AppSidebar({
  user,
  ...props
}: React.ComponentProps<typeof Sidebar> & { user?: any }) {
  const pathname = usePathname();

  return (
    <Sidebar variant="floating" collapsible="icon" {...props} className="bg-white">
      {/* ---------- Header ---------- */}
      <SidebarHeader className="border-b border-sidebar-border/60 px-4 py-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo.jpeg"
            alt="Niks Spares"
            width={140}
            height={40}
            loading="eager"
            priority
            className="h-9 w-auto object-contain group-data-[collapsible=icon]:h-7"
          />
        </Link>
        <div className="mt-2 space-y-0.5 group-data-[collapsible=icon]:hidden">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sidebar-foreground/70">
            Admin Console
          </p>
          <p className="text-[11px] text-sidebar-foreground/50">
            Niks Spares Operations
          </p>
        </div>
      </SidebarHeader>

      {/* ---------- Content ---------- */}
      <SidebarContent className="px-2 py-3 group-data-[collapsible=icon]:px-0">
        {GROUP_ORDER.map(({ key, label }, idx) => {
          const items = DASHBOARD_SIDEBAR_ITEMS.filter((i) => i.group === key);
          if (items.length === 0) return null;
          return (
            <React.Fragment key={key}>
              {idx > 0 && (
                <SidebarSeparator className="my-2 mx-2 opacity-50 group-data-[collapsible=icon]:mx-1" />
              )}
              <SidebarGroup className="py-1">
                <SidebarGroupLabel className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45 group-data-[collapsible=icon]:hidden">
                  {label}
                </SidebarGroupLabel>
                <SidebarMenu className="gap-1 group-data-[collapsible=icon]:items-center">
                  {items.map((item) => {
                    const isActive =
                      item.href === "/dashboard"
                        ? pathname === "/dashboard"
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive}
                          tooltip={item.label}
                          className={cn(
                            "group/item relative h-10 rounded-lg px-2.5 transition-all duration-200",
                            "hover:bg-sidebar-accent/70",
                            "data-[active=true]:bg-sidebar-primary/10",
                            "data-[active=true]:hover:bg-sidebar-primary/15",
                            // collapsed: center content, remove side padding
                            "group-data-[collapsible=icon]:!px-0 group-data-[collapsible=icon]:justify-center",
                          )}
                        >
                          <Link
                            href={item.href}
                            className={cn(
                              "flex items-center gap-3",
                              // collapsed: fill button, center icon
                              "group-data-[collapsible=icon]:!w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0",
                            )}
                          >
                            {/* Active indicator — hidden when collapsed */}
                            <span
                              className={cn(
                                "absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-sidebar-primary transition-all duration-200",
                                "group-data-[collapsible=icon]:hidden",
                                isActive ? "opacity-100" : "opacity-0",
                              )}
                            />

                            {/* Icon wrapper — smaller + centered when collapsed */}
                            <span
                              className={cn(
                                "flex shrink-0 items-center justify-center rounded-md transition-all duration-200 [&>svg]:size-[18px]",
                                "size-8",
                                "group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!rounded-lg",
                                isActive
                                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                                  : "text-sidebar-foreground/70 group-hover/item:text-sidebar-foreground",
                              )}
                            >
                              {item.icon}
                            </span>

                            {/* Label — hidden when collapsed (already correct) */}
                            <span
                              className={cn(
                                "truncate text-[13px] font-medium transition-colors duration-200 group-data-[collapsible=icon]:hidden",
                                isActive
                                  ? "text-sidebar-primary font-semibold"
                                  : "text-sidebar-foreground/80 group-hover/item:text-sidebar-foreground",
                              )}
                            >
                              {item.label}
                            </span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            </React.Fragment>
          );
        })}
      </SidebarContent>

      {/* ---------- Footer ---------- */}
      <SidebarFooter className="border-t border-sidebar-border/60 p-3 space-y-2.5 group-data-[collapsible=icon]:p-2">
        {user ? (
          <div className="flex items-center gap-2.5 rounded-lg border border-sidebar-border/60 bg-sidebar-accent/30 p-2 transition-colors hover:bg-sidebar-accent/50 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-1.5">
            {/* Avatar with proper fallback */}
            <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-sidebar-border/60 bg-sidebar-primary/10">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name ?? "User"}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-sidebar-primary">
                  {(user.name ?? "U").charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-[13px] font-semibold leading-tight text-sidebar-foreground">
                {user.name ?? "Admin User"}
              </p>
              <p className="truncate text-[11px] leading-tight text-sidebar-foreground/55">
                {user.email ?? "—"}
              </p>
            </div>

            <span className="hidden shrink-0 rounded-md border border-sidebar-primary/25 bg-sidebar-primary/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-sidebar-primary group-data-[collapsible=icon]:hidden sm:inline-block">
              {user.role ?? "USER"}
            </span>
          </div>
        ) : null}

        <div className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
          <LogoutButton />
        </div>

        <Badge
          variant="outline"
          className="w-full justify-center rounded-md border-sidebar-border/50 bg-transparent py-1 text-[9px] font-medium uppercase tracking-[0.16em] text-sidebar-foreground/40 group-data-[collapsible=icon]:hidden"
        >
          v1.0.0
        </Badge>
      </SidebarFooter>
    </Sidebar>
  );
}
