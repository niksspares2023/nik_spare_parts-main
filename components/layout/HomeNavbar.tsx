"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { IoIosArrowDown, IoIosInformationCircle } from "react-icons/io";
import { GiNewspaper } from "react-icons/gi";
import { BiSolidCategory } from "react-icons/bi";
import { GrContact } from "react-icons/gr";
import { ArrowRight, FileText, Home } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

import { useCategory } from "@/hooks/use-category";

const Links = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "About",
    href: "/about",
    icon: GiNewspaper,
  },
  {
    label: "Products",
    href: "/products",
    icon: BiSolidCategory,
  },
  {
    label: "Categories",
    href: "/products/category",
    icon: BiSolidCategory,
  },
  {
    label: "Blogs",
    href: "/blogs",
    icon: GiNewspaper,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: GrContact,
  },
];

export default function HomeNavbar({ isSheet }: { isSheet?: boolean }) {
  const pathname = usePathname();

  const { categories, isLoading } = useCategory();

  /**
   * Longest matching href wins, so "/products/category" highlights
   * Categories rather than Products.
   */
  const activeHref = Links.reduce((best, link) => {
    if (link.href === "/") return pathname === "/" ? link.href : best;
    const matches =
      pathname === link.href || pathname.startsWith(`${link.href}/`);
    if (!matches) return best;
    return link.href.length > best.length ? link.href : best;
  }, "");

  if (isSheet) {
    return (
      <div className="flex flex-col gap-4 px-4">
        {/* CATEGORY BUTTON */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="h-11 w-full justify-between rounded-md bg-[var(--navy)] text-sm font-semibold text-white hover:bg-[var(--navy)]/90">
              <span className="flex items-center gap-2">
                <BiSolidCategory className="size-4 text-primary" />
                All Categories
              </span>

              <IoIosArrowDown className="size-4 text-white/60" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="start"
            className="w-[var(--radix-dropdown-menu-trigger-width)] rounded-md"
          >
            {isLoading ? (
              <DropdownMenuItem disabled>Loading...</DropdownMenuItem>
            ) : (
              categories?.map(
                (c: { id: string; name: string; slug: string }) => (
                  <DropdownMenuItem key={c.id} asChild>
                    <Link href={`/products?category=${c.slug}`}>{c.name}</Link>
                  </DropdownMenuItem>
                ),
              )
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* MOBILE LINKS */}
        <nav aria-label="Mobile" className="flex flex-col gap-1 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-primary">
          {Links.map((l) => {
            const isActive = activeHref === l.href;

            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group flex items-center justify-between rounded-md border-l-2 px-3 py-2.5 transition-colors",
                  isActive
                    ? "border-primary bg-secondary font-semibold text-foreground"
                    : "border-transparent text-muted-foreground hover:border-primary/40 hover:bg-muted hover:text-foreground",
                )}
              >
                <span className="flex items-center gap-3">
                  <l.icon
                    className={cn(
                      "size-[18px]",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <span className="text-sm font-medium">{l.label}</span>
                </span>

                <ArrowRight
                  className={cn(
                    "size-4 transition-all",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground/40 group-hover:text-primary",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* QUOTE CTA */}
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <FileText className="size-4" />
          Request a Quote
        </Link>

        {/* HELP CENTER */}
        <Link
          href="/contact"
          className="flex items-center gap-3 rounded-md border border-border bg-muted/60 px-3 py-3 transition-colors hover:border-primary/40"
        >
          <IoIosInformationCircle className="size-5 shrink-0 text-primary" />

          <div className="flex flex-col">
            <span className="text-sm font-semibold text-foreground">
              Help Center
            </span>

            <span className="text-xs text-muted-foreground">
              Need support? Contact us
            </span>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-6 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-primary lg:flex xl:gap-8"
    >
      {Links.map((l) => {
        const isActive = activeHref === l.href;

        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "group relative py-2 text-sm font-medium transition-colors",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l.label}
            <span
              aria-hidden
              className={cn(
                "absolute -bottom-px left-0 h-0.5 bg-primary transition-all duration-300",
                isActive ? "w-full" : "w-0 group-hover:w-full",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
