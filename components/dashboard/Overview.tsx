"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  FolderTree,
  Mail,
  MessageSquare,
  Users,
  AlertTriangle,
  ArrowRight,
  Store,
  Clock,
  Settings as SettingsIcon,
  BarChart3,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getDashboardStats } from "@/actions/dashboard-stats";

type Stats = {
  productCount: number;
  categoryCount: number;
  contactCount: number;
  inquiryCount: number;
  userCount: number;
  inStockCount: number;
  outOfStockCount: number;
  recentContacts: Array<{
    id: string;
    name: string;
    email: string;
    message: string;
    createdAt: Date;
  }>;
  recentInquiries: Array<{
    id: string;
    name: string;
    stock: number;
    createdAt: Date;
    product: { name: string; partNumber: string } | null;
  }>;
  recentProducts: Array<{
    id: string;
    name: string;
    partNumber: string;
    inStock: boolean;
    createdAt: Date;
  }>;
};

const statCards = [
  {
    label: "Total Products",
    key: "productCount" as const,
    icon: Package,
    href: "/dashboard/product",
    color: "text-blue-600 bg-blue-100 dark:bg-blue-950/40",
  },
  {
    label: "Categories",
    key: "categoryCount" as const,
    icon: FolderTree,
    href: "/dashboard/category",
    color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-950/40",
  },
  {
    label: "Contact Messages",
    key: "contactCount" as const,
    icon: Mail,
    href: "/dashboard/contacts",
    color: "text-purple-600 bg-purple-100 dark:bg-purple-950/40",
  },
  {
    label: "Product Inquiries",
    key: "inquiryCount" as const,
    icon: MessageSquare,
    href: "/dashboard/product-inquiry",
    color: "text-orange-600 bg-orange-100 dark:bg-orange-950/40",
  },
  {
    label: "Users",
    key: "userCount" as const,
    icon: Users,
    href: "/dashboard/user-management",
    color: "text-rose-600 bg-rose-100 dark:bg-rose-950/40",
  },
  {
    label: "Out of Stock",
    key: "outOfStockCount" as const,
    icon: AlertTriangle,
    href: "/dashboard/product",
    color: "text-red-600 bg-red-100 dark:bg-red-950/40",
  },
];

const quickActions = [
  { label: "Manage Products", href: "/dashboard/product", icon: Package },
  { label: "Categories", href: "/dashboard/category", icon: FolderTree },
  { label: "Media Manager", href: "/dashboard/media-management", icon: Store },
  { label: "System Settings", href: "/dashboard/settings", icon: SettingsIcon },
];

export default function Overview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getDashboardStats()
      .then((res) => {
        if (res.success) setStats(res.data);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const totalStocked =
    stats?.inStockCount != null && stats?.outOfStockCount != null
      ? stats.inStockCount + stats.outOfStockCount
      : 0;
  const inStockPct =
    totalStocked > 0
      ? Math.round(((stats?.inStockCount ?? 0) / totalStocked) * 100)
      : 0;

  return (
    <div className="space-y-8 ">
      {/* Hero header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="h-px w-6 shrink-0 bg-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary">
            Operations Overview
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here is what is happening across your Niks Spares catalog today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="size-8 rounded" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))
          : error
            ? statCards.map((card) => (
                <Card key={card.key} className="shadow-sm">
                  <CardContent className="py-6 text-center text-muted-foreground text-sm">
                    Failed to load
                  </CardContent>
                </Card>
              ))
            : stats &&
              statCards.map((card) => {
                const Icon = card.icon;
                const value = stats[card.key];
                return (
                  <Link key={card.key} href={card.href}>
                    <Card className="shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                      <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium">
                          {card.label}
                        </CardTitle>
                        <div className={`p-2 rounded-lg ${card.color}`}>
                          <Icon className="size-4" />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold tabular-nums">
                          {value}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Catalog health + quick actions (2 cols on lg+) */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Catalog Health</CardTitle>
                <CardDescription>
                  Stocked vs out-of-stock parts across your catalog
                </CardDescription>
              </div>
              <BarChart3 className="size-5 text-primary" aria-hidden />
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    In Stock
                  </span>
                  <span className="text-sm font-mono tabular-nums text-foreground">
                    {stats?.inStockCount ?? 0}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${inStockPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Out of Stock
                  </span>
                  <span className="text-sm font-mono tabular-nums text-foreground">
                    {stats?.outOfStockCount ?? 0}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all duration-500"
                    style={{ width: `${100 - inStockPct}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Quick Actions</CardTitle>
                <CardDescription>Common admin tasks</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid gap-3">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-white p-3 text-left hover:bg-muted/50 hover:border-primary/40 transition-colors group"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="size-4 text-muted-foreground group-hover:text-primary" />
                        <span className="text-sm font-medium text-foreground">
                          {action.label}
                        </span>
                      </div>
                      <ArrowRight className="size-3 text-muted-foreground group-hover:text-primary transition-colors" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent cards column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Products */}
          <Card className="shadow-sm lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Recent Products</CardTitle>
                <CardDescription>Latest added products</CardDescription>
              </div>
              <Link
                href="/dashboard/product"
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                View all <ArrowRight className="size-3" />
              </Link>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : error ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Failed to load
                </p>
              ) : stats?.recentProducts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No products yet
                </p>
              ) : (
                <div className="space-y-2">
                  {stats?.recentProducts.map((p) => (
                    <Link
                      key={p.id}
                      href={`/dashboard/product`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground font-mono truncate">
                          {p.partNumber}
                        </p>
                      </div>
                      <Badge
                        variant={p.inStock ? "default" : "destructive"}
                        className="shrink-0 text-[10px] px-1.5 py-0 ml-2"
                      >
                        {p.inStock ? "In Stock" : "OOS"}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Contacts */}
          <Card className="shadow-sm lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Recent Messages</CardTitle>
                <CardDescription>Latest contact messages</CardDescription>
              </div>
              <Link
                href="/dashboard/contacts"
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                View all <ArrowRight className="size-3" />
              </Link>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : error ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Failed to load
                </p>
              ) : stats?.recentContacts.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No messages yet
                </p>
              ) : (
                <div className="space-y-2">
                  {stats?.recentContacts.map((c) => (
                    <Link
                      key={c.id}
                      href="/dashboard/contacts"
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {c.message.slice(0, 50)}...
                        </p>
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0 ml-2 whitespace-nowrap">
                        {relativeDate(new Date(c.createdAt))}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Inquiries */}
          <Card className="shadow-sm lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Recent Inquiries</CardTitle>
                <CardDescription>Latest product inquiries</CardDescription>
              </div>
              <Link
                href="/dashboard/product-inquiry"
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                View all <ArrowRight className="size-3" />
              </Link>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : error ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Failed to load
                </p>
              ) : stats?.recentInquiries.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No inquiries yet
                </p>
              ) : (
                <div className="space-y-2">
                  {stats?.recentInquiries.map((inq) => (
                    <Link
                      key={inq.id}
                      href="/dashboard/product-inquiry"
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">
                          {inq.name}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {inq.product?.name ?? "Unknown"} &middot; Qty:{" "}
                          {inq.stock}
                        </p>
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0 ml-2 whitespace-nowrap">
                        {relativeDate(new Date(inq.createdAt))}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function relativeDate(date: Date) {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMs / 3600000);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}
